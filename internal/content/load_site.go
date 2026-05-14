package content

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
)

// LoadSite reads JSON fragments from dir (non-recursive, *.json only).
func LoadSite(dir string) (*Site, error) {
	entries, err := os.ReadDir(dir)
	if err != nil {
		return nil, fmt.Errorf("read content dir: %w", err)
	}
	site := &Site{}
	for _, e := range entries {
		if e.IsDir() || filepath.Ext(e.Name()) != ".json" {
			continue
		}
		name := e.Name()
		raw, err := os.ReadFile(filepath.Join(dir, name))
		if err != nil {
			return nil, fmt.Errorf("read %s: %w", name, err)
		}
		switch name {
		case "meta.json":
			if err := json.Unmarshal(raw, &site.Meta); err != nil {
				return nil, fmt.Errorf("meta.json: %w", err)
			}
		case "hero.json":
			if err := json.Unmarshal(raw, &site.Hero); err != nil {
				return nil, fmt.Errorf("hero.json: %w", err)
			}
		case "contact.json":
			if err := json.Unmarshal(raw, &site.Contact); err != nil {
				return nil, fmt.Errorf("contact.json: %w", err)
			}
		case "roles.json":
			if err := json.Unmarshal(raw, &site.Roles); err != nil {
				return nil, fmt.Errorf("roles.json: %w", err)
			}
		case "projects.json":
			if err := json.Unmarshal(raw, &site.Projects); err != nil {
				return nil, fmt.Errorf("projects.json: %w", err)
			}
		case "reading.json":
			if err := json.Unmarshal(raw, &site.Reading); err != nil {
				return nil, fmt.Errorf("reading.json: %w", err)
			}
		case "publications.json":
			if err := json.Unmarshal(raw, &site.Publications); err != nil {
				return nil, fmt.Errorf("publications.json: %w", err)
			}
		case "notes.json":
			if err := json.Unmarshal(raw, &site.Notes); err != nil {
				return nil, fmt.Errorf("notes.json: %w", err)
			}
		case "musings.json":
			if err := json.Unmarshal(raw, &site.Musings); err != nil {
				return nil, fmt.Errorf("musings.json: %w", err)
			}
		case "links.json":
			if err := json.Unmarshal(raw, &site.Links); err != nil {
				return nil, fmt.Errorf("links.json: %w", err)
			}
		default:
			// ignore unknown json (lets you add drafts locally)
		}
	}
	return site, nil
}
