package content

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

const articlesSubdir = "articles"

// ListArticles scans content/articles for *.md and parses frontmatter.
func ListArticles(contentRoot string, includeDrafts bool) ([]ArticleSummary, error) {
	dir := filepath.Join(contentRoot, articlesSubdir)
	entries, err := os.ReadDir(dir)
	if err != nil {
		if os.IsNotExist(err) {
			return nil, nil
		}
		return nil, fmt.Errorf("read articles: %w", err)
	}
	var out []ArticleSummary
	for _, e := range entries {
		if e.IsDir() || !strings.HasSuffix(strings.ToLower(e.Name()), ".md") {
			continue
		}
		path := filepath.Join(dir, e.Name())
		fm, _, err := parseArticleFile(path)
		if err != nil {
			return nil, fmt.Errorf("%s: %w", e.Name(), err)
		}
		if fm.Slug == "" {
			fm.Slug = strings.TrimSuffix(e.Name(), filepath.Ext(e.Name()))
		}
		if fm.Draft && !includeDrafts {
			continue
		}
		out = append(out, ArticleSummary{
			Title:   fm.Title,
			Slug:    fm.Slug,
			Date:    fm.Date,
			Excerpt: fm.Excerpt,
			Draft:   fm.Draft,
		})
	}
	return out, nil
}

// GetArticle returns markdown body and metadata for slug.
func GetArticle(contentRoot, slug string, includeDrafts bool) (*ArticleDetail, error) {
	dir := filepath.Join(contentRoot, articlesSubdir)
	entries, err := os.ReadDir(dir)
	if err != nil {
		return nil, fmt.Errorf("read articles: %w", err)
	}
	for _, e := range entries {
		if e.IsDir() || !strings.HasSuffix(strings.ToLower(e.Name()), ".md") {
			continue
		}
		path := filepath.Join(dir, e.Name())
		fm, body, err := parseArticleFile(path)
		if err != nil {
			return nil, err
		}
		if fm.Slug == "" {
			fm.Slug = strings.TrimSuffix(e.Name(), filepath.Ext(e.Name()))
		}
		if fm.Slug != slug {
			continue
		}
		if fm.Draft && !includeDrafts {
			return nil, os.ErrNotExist
		}
		return &ArticleDetail{
			ArticleSummary: ArticleSummary{
				Title:   fm.Title,
				Slug:    fm.Slug,
				Date:    fm.Date,
				Excerpt: fm.Excerpt,
				Draft:   fm.Draft,
			},
			Format: "md",
			Body:   body,
		}, nil
	}
	return nil, os.ErrNotExist
}

func parseArticleFile(path string) (ArticleFrontmatter, string, error) {
	var fm ArticleFrontmatter
	raw, err := os.ReadFile(path)
	if err != nil {
		return fm, "", err
	}
	s := string(raw)
	if !strings.HasPrefix(s, "---") {
		return fm, strings.TrimSpace(s), nil
	}
	rest := strings.TrimPrefix(s, "---")
	rest = strings.TrimPrefix(rest, "\n")
	idx := strings.Index(rest, "\n---")
	if idx < 0 {
		return fm, "", fmt.Errorf("missing closing --- frontmatter delimiter")
	}
	fmRaw := strings.TrimSpace(rest[:idx])
	body := strings.TrimSpace(rest[idx+len("\n---"):])
	if fmRaw != "" {
		if err := json.Unmarshal([]byte(fmRaw), &fm); err != nil {
			return fm, "", fmt.Errorf("frontmatter json: %w", err)
		}
	}
	return fm, body, nil
}
