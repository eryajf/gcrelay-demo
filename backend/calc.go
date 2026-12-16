package backend

import (
	"errors"
	"fmt"
	"strings"
)

// ErrDivideByZero is returned when Divide is called with a zero divisor.
var ErrDivideByZero = errors.New("backend: cannot divide by zero")

// DefaultBannerTitle can be edited directly on GitHub Web to trigger the Go Backend CI route.
// 提示：在 GitHub 网页修改下方这行文案（不要留空）并提交 PR，即可仅触发 Go 后端 CI！cnb new
const DefaultBannerTitle = "gcrelay Sandbox Backend Ready"

// Add returns the sum of a and b.
func Add(a, b int) int {
	return a + b
}

// Multiply returns the product of a and b.
func Multiply(a, b int) int {
	return a * b
}

// Divide safely divides a by b and returns ErrDivideByZero when b is zero.
func Divide(a, b float64) (float64, error) {
	if b == 0 {
		return 0, ErrDivideByZero
	}
	return a / b, nil
}

// FormatBanner builds a concise greeting banner for the given username.
func FormatBanner(name string) string {
	clean := strings.TrimSpace(name)
	if clean == "" {
		clean = "Developer"
	}
	return fmt.Sprintf("[%s] Hello, %s!", DefaultBannerTitle, clean)
}
