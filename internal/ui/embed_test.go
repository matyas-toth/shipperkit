package ui

import (
	"net/http"
	"net/http/httptest"
	"testing"
	"testing/fstest"
)

func TestHandlerETagAndCacheControl(t *testing.T) {
	root := fstest.MapFS{
		"index.html":              {Data: []byte("<!doctype html><div id=app></div>")},
		"assets/app-abc123.js":    {Data: []byte("console.log('ok')")},
		"service-logos/redis.svg": {Data: []byte("<svg></svg>")},
	}
	handler := handlerForFS(root)

	req := httptest.NewRequest(http.MethodGet, "/applications/123", nil)
	rec := httptest.NewRecorder()
	handler.ServeHTTP(rec, req)
	if rec.Code != http.StatusOK {
		t.Fatalf("expected 200 for SPA fallback, got %d", rec.Code)
	}
	etag := rec.Header().Get("ETag")
	if etag == "" {
		t.Fatal("expected ETag on index.html response")
	}
	if got := rec.Header().Get("Cache-Control"); got != "no-cache" {
		t.Fatalf("expected no-cache on index.html, got %q", got)
	}

	reval := httptest.NewRequest(http.MethodGet, "/applications/123", nil)
	reval.Header.Set("If-None-Match", etag)
	revalRec := httptest.NewRecorder()
	handler.ServeHTTP(revalRec, reval)
	if revalRec.Code != http.StatusNotModified {
		t.Fatalf("expected 304 Not Modified on matching ETag, got %d", revalRec.Code)
	}

	logoReq := httptest.NewRequest(http.MethodGet, "/service-logos/redis.svg", nil)
	logoRec := httptest.NewRecorder()
	handler.ServeHTTP(logoRec, logoReq)
	if logoRec.Code != http.StatusOK {
		t.Fatalf("expected 200 for service logo, got %d", logoRec.Code)
	}
	if got := logoRec.Header().Get("Cache-Control"); got != "public, max-age=86400" {
		t.Fatalf("expected 1d cache control on service logo, got %q", got)
	}
	if logoRec.Header().Get("ETag") == "" {
		t.Fatal("expected ETag on service logo")
	}

	assetReq := httptest.NewRequest(http.MethodGet, "/assets/app-abc123.js", nil)
	assetRec := httptest.NewRecorder()
	handler.ServeHTTP(assetRec, assetReq)
	if got := assetRec.Header().Get("Cache-Control"); got != "public, max-age=31536000, immutable" {
		t.Fatalf("expected immutable cache control on hashed asset, got %q", got)
	}
}
