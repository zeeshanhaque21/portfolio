package main

import (
	"encoding/json"
	"flag"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	"personal-website/internal/content"
)

// listenAddrFromEnv returns ":8080" unless PORT is set (e.g. "8080" or ":8080") for containers.
func listenAddrFromEnv() string {
	p := strings.TrimSpace(os.Getenv("PORT"))
	if p == "" {
		return ":8080"
	}
	if strings.HasPrefix(p, ":") {
		return p
	}
	return ":" + p
}

func main() {
	addr := flag.String("addr", listenAddrFromEnv(), "listen address")
	contentDir := flag.String("content", "content", "directory with site JSON + articles/")
	staticDir := flag.String("static", "", "if set, serve static files (e.g. web/dist) and SPA fallback index.html")
	publicDrafts := flag.Bool("public-drafts", false, "include draft articles in API (default false)")
	flag.Parse()

	root, err := filepath.Abs(*contentDir)
	if err != nil {
		log.Fatal(err)
	}
	if st, err := os.Stat(root); err != nil || !st.IsDir() {
		log.Fatalf("content directory not found or not a directory: %s", root)
	}

	mux := http.NewServeMux()

	mux.HandleFunc("GET /", func(w http.ResponseWriter, r *http.Request) {
		// API-only mode: there is no static index; help humans and tools that open /.
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		_ = json.NewEncoder(w).Encode(map[string]any{
			"service": "personal-website",
			"endpoints": []string{
				"/health",
				"/api/v1/site",
				"/api/v1/articles",
				"/api/v1/articles/{slug}",
			},
			"hint": "Use -static ./web/dist to serve a frontend from the same port.",
		})
	})

	mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]any{"ok": true, "ts": time.Now().UTC().Format(time.RFC3339)})
	})

	mux.HandleFunc("GET /api/v1/site", func(w http.ResponseWriter, r *http.Request) {
		site, err := content.LoadSite(root)
		if err != nil {
			httpError(w, http.StatusInternalServerError, err.Error())
			return
		}
		writeJSON(w, site)
	})

	mux.HandleFunc("GET /api/v1/articles", func(w http.ResponseWriter, r *http.Request) {
		list, err := content.ListArticles(root, *publicDrafts)
		if err != nil {
			httpError(w, http.StatusInternalServerError, err.Error())
			return
		}
		writeJSON(w, map[string]any{"articles": list})
	})

	mux.HandleFunc("GET /api/v1/articles/{slug}", func(w http.ResponseWriter, r *http.Request) {
		slug := r.PathValue("slug")
		art, err := content.GetArticle(root, slug, *publicDrafts)
		if err != nil {
			if os.IsNotExist(err) {
				httpError(w, http.StatusNotFound, "article not found")
				return
			}
			httpError(w, http.StatusInternalServerError, err.Error())
			return
		}
		writeJSON(w, art)
	})

	api := withLogging(withCORS(stripTrailingSlash(mux)))

	var handler http.Handler = api
	if *staticDir != "" {
		abs, err := filepath.Abs(*staticDir)
		if err != nil {
			log.Fatal(err)
		}
		idx := filepath.Join(abs, "index.html")
		if _, err := os.Stat(idx); err != nil {
			log.Printf("warning: %s missing — / and SPA routes will 404 until you build the frontend (e.g. npm run build → web/dist/index.html)", idx)
		}
		handler = withStatic(api, abs)
	}

	srv := &http.Server{
		Addr:              *addr,
		Handler:           handler,
		ReadHeaderTimeout: 5 * time.Second,
	}
	log.Printf("listening on %s (content=%s)", *addr, root)
	if *staticDir != "" {
		log.Printf("also serving static from %s", *staticDir)
	}
	if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		log.Fatal(err)
	}
}

func writeJSON(w http.ResponseWriter, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	enc := json.NewEncoder(w)
	enc.SetEscapeHTML(true)
	if err := enc.Encode(v); err != nil {
		log.Printf("encode json: %v", err)
	}
}

func httpError(w http.ResponseWriter, code int, msg string) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(code)
	_ = json.NewEncoder(w).Encode(map[string]string{"error": msg})
}

func withLogging(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		start := time.Now()
		next.ServeHTTP(w, r)
		log.Printf("%s %s %s", r.Method, r.URL.Path, time.Since(start).Round(time.Millisecond))
	})
}

// stripTrailingSlash makes /api/v1/site/ match the registered /api/v1/site route.
func stripTrailingSlash(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		p := r.URL.Path
		if len(p) > 1 && strings.HasSuffix(p, "/") {
			r2 := r.Clone(r.Context())
			u := *r.URL
			u.Path = strings.TrimSuffix(p, "/")
			r2.URL = &u
			next.ServeHTTP(w, r2)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func withCORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

// withStatic: GET /api/* and /health go to API; other GETs try files under dir, else index.html for HTML navigations.
func withStatic(api http.Handler, dir string) http.Handler {
	fs := http.FileServer(http.Dir(dir))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			api.ServeHTTP(w, r)
			return
		}
		path := r.URL.Path
		if path == "/health" || strings.HasPrefix(path, "/api/") {
			api.ServeHTTP(w, r)
			return
		}
		clean := filepath.Clean(strings.TrimPrefix(path, "/"))
		if clean == "." {
			http.ServeFile(w, r, filepath.Join(dir, "index.html"))
			return
		}
		target := filepath.Join(dir, clean)
		if info, err := os.Stat(target); err == nil && !info.IsDir() {
			fs.ServeHTTP(w, r)
			return
		}
		if strings.Contains(filepath.Base(path), ".") {
			http.NotFound(w, r)
			return
		}
		http.ServeFile(w, r, filepath.Join(dir, "index.html"))
	})
}
