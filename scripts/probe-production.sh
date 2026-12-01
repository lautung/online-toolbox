#!/usr/bin/env sh
set -eu

raw_url="${1:-${NEXT_PUBLIC_SITE_URL:-https://online-toolbox-bpc.pages.dev}}"
base_url="${raw_url%/}"
case "$base_url" in
  http://*|https://*) ;;
  *) base_url="https://$base_url" ;;
esac

tmp_dir="$(mktemp -d)"
trap 'rm -rf "$tmp_dir"' EXIT

check_endpoint() {
  method="$1"
  path="$2"
  expected_status="$3"
  expected_pattern="$4"
  shift 4

  out_file="$tmp_dir/response.body"
  status="$(curl -sS --retry 3 --retry-delay 2 --retry-all-errors --max-time 20 -X "$method" "$@" -o "$out_file" -w '%{http_code}' "${base_url}${path}")"

  if [ "$status" != "$expected_status" ]; then
    echo "FAIL ${method} ${path} -> ${status} (expected ${expected_status})" >&2
    head -c 500 "$out_file" >&2 || true
    echo "" >&2
    exit 1
  fi

  if ! grep -q "$expected_pattern" "$out_file"; then
    echo "FAIL ${method} ${path} -> ${status} missing expected pattern: ${expected_pattern}" >&2
    head -c 500 "$out_file" >&2 || true
    echo "" >&2
    exit 1
  fi

  echo "PASS ${method} ${path} -> ${status}"
}

check_endpoint GET "/" "200" "<html"
check_endpoint GET "/en" "200" "<html"
check_endpoint GET "/api/stats/top" "200" '"top"'
check_endpoint POST "/api/stats/events" "403" '"origin_not_allowed"' -H 'Content-Type: application/json' -d '{"slug":"base64"}'
