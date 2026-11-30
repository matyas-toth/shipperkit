package httpapi

import (
	"bufio"
	"bytes"
	"compress/gzip"
	"context"
	"encoding/json"
	"io"
	"net/http"
	"net/http/cookiejar"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"shipper/internal/auth"
	"shipper/internal/deploy"
	"shipper/internal/events"
	"shipper/internal/inventory"
	"shipper/internal/store"
)

func TestGzipCompressionAndImmediateSSEFlush(t *testing.T) {
	db, err := store.Open(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	hub := events.New()
	monitor := inventory.New(testEngine{}, db, hub)
	token := auth.Token()
	worker := deploy.NewWorker(db, nil, hub, t.TempDir())
	handler := New(db, monitor, hub, Config{SetupToken: token, Version: "test-perf", Assets: http.NotFoundHandler(), Worker: worker})
	server := httptest.NewServer(handler)
	defer server.Close()

	// Disable automatic decompression to verify the server actually sends gzip.
	rawClient := &http.Client{
		Timeout:   30 * time.Second,
		Transport: &http.Transport{DisableCompression: true},
	}
	req, err := http.NewRequest(http.MethodGet, server.URL+"/api/health", nil)
	if err != nil {
		t.Fatal(err)
	}
	req.Header.Set("Accept-Encoding", "gzip")
	resp, err := rawClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	if got := resp.Header.Get("Content-Encoding"); got != "gzip" {
		t.Fatalf("expected Content-Encoding: gzip, got %q", got)
	}
	reader, err := gzip.NewReader(resp.Body)
	if err != nil {
		t.Fatal(err)
	}
	defer reader.Close()
	body, err := io.ReadAll(reader)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(body), "test-perf") {
		t.Fatalf("unexpected decompressed body: %s", body)
	}

	// Sign in and verify /api/events flushes ": connected" immediately without waiting 15s.
	jar, _ := cookiejar.New(nil)
	authed := &http.Client{Jar: jar, Timeout: 30 * time.Second}
	setupBody, _ := json.Marshal(map[string]string{
		"email":      "owner@example.test",
		"password":   "very-secure-test-password",
		"setupToken": token,
	})
	setupReq, _ := http.NewRequest(http.MethodPost, server.URL+"/api/auth/setup", bytes.NewReader(setupBody))
	setupReq.Header.Set("Content-Type", "application/json")
	setupReq.Header.Set("Origin", server.URL)
	setupResp, err := authed.Do(setupReq)
	if err != nil {
		t.Fatal(err)
	}
	setupResp.Body.Close()
	if setupResp.StatusCode != http.StatusCreated {
		t.Fatalf("setup failed with %d", setupResp.StatusCode)
	}

	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	sseReq, _ := http.NewRequestWithContext(ctx, http.MethodGet, server.URL+"/api/events", nil)
	sseReq.Header.Set("Accept-Encoding", "gzip")
	sseResp, err := authed.Do(sseReq)
	if err != nil {
		t.Fatal(err)
	}
	defer sseResp.Body.Close()
	if got := sseResp.Header.Get("Content-Encoding"); got != "" {
		t.Fatalf("expected SSE stream not to be compressed, got %q", got)
	}
	if got := sseResp.Header.Get("Cache-Control"); got != "no-store, no-transform" {
		t.Fatalf("expected Cache-Control: no-store, no-transform, got %q", got)
	}
	line, err := bufio.NewReader(sseResp.Body).ReadString('\n')
	if err != nil {
		t.Fatalf("expected immediate SSE frame, got error: %v", err)
	}
	if !strings.HasPrefix(line, "id: ") && strings.TrimSpace(line) != ": connected" {
		t.Fatalf("unexpected initial SSE line: %q", line)
	}
}
