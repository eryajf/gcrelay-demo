package backend

import (
	"errors"
	"strings"
	"testing"
)

func TestAddAndMultiply(t *testing.T) {
	if got := Add(2, 3); got != 5 {
		t.Fatalf("Add(2, 3) = %d, want 5", got)
	}
	if got := Add(-4, 10); got != 6 {
		t.Fatalf("Add(-4, 10) = %d, want 6", got)
	}
	if got := Multiply(4, 6); got != 24 {
		t.Fatalf("Multiply(4, 6) = %d, want 24", got)
	}
}

func TestDivide(t *testing.T) {
	got, err := Divide(10, 2)
	if err != nil {
		t.Fatalf("Divide(10, 2) unexpected error: %v", err)
	}
	if got != 5 {
		t.Fatalf("Divide(10, 2) = %v, want 5", got)
	}

	if _, err := Divide(10, 0); !errors.Is(err, ErrDivideByZero) {
		t.Fatalf("Divide(10, 0) error = %v, want ErrDivideByZero", err)
	}
}

func TestFormatBanner(t *testing.T) {
	if strings.TrimSpace(DefaultBannerTitle) == "" {
		t.Fatal("DefaultBannerTitle must not be empty")
	}
	if got := FormatBanner("  Alice  "); !strings.Contains(got, "Hello, Alice!") {
		t.Fatalf("FormatBanner(\"  Alice  \") = %q, expected greeting for Alice", got)
	}
	if got := FormatBanner(""); !strings.Contains(got, "Hello, Developer!") {
		t.Fatalf("FormatBanner(\"\") = %q, expected fallback greeting for Developer", got)
	}
}
