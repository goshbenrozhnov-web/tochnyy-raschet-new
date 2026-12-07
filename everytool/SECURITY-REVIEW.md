# EVERYTOOL — security review

Review date: 2026-12-07
Scope: static PWA source under `everytool/` on branch `main`.
This is a source review and hardening pass, not a penetration test or a certification.

## Findings and changes applied

- Added a restrictive browser Content Security Policy: same-origin by default; no plugins, embedded frames, form submissions, or remote connections; image and media blobs/data are allowed for local processing. Inline JS and CSS remain allowed because the current app is a single-file prototype. This is a documented residual risk and should be removed by splitting scripts/styles into separate files and using hashes/nonces.
- Added a no-referrer policy and a Permissions Policy that allows camera access only to this origin and disables microphone and geolocation.
- Restricted accepted image formats to JPEG, PNG, and WebP; reject files above 25 MB and images above 12,000 px per side or 40 megapixels to reduce memory-exhaustion risk.
- Stop the camera stream when the scanner is closed and when the page is left.
- Open QR-derived web links in a separate context with `noopener,noreferrer`. QR destinations remain untrusted; users must verify the destination before visiting.
- Replaced broad service-worker caching with an explicit same-origin allowlist of the app shell. The worker no longer caches arbitrary same-origin GET requests or query-string URLs.

## Existing positive properties

- No application backend, user account database, or file-upload endpoint is present in the reviewed PWA source.
- Image processing uses browser APIs locally.
- QR output is inserted with `textContent`, not interpreted as HTML.
- The current app does not include advertising or analytics SDKs in the reviewed source.

## Remaining risks / release blockers

1. Inline script and style require CSP allowances. Move them into versioned same-origin files and tighten CSP to remove `unsafe-inline`.
2. Static hosting does not let this repository set all HTTP response headers. Configure host-level headers where supported: HSTS, X-Content-Type-Options, frame protections, and a complete Permissions-Policy. A meta CSP cannot replace every response header.
3. Privacy policy has no real owner contact. Add the operator's real contact and required legal disclosures before public commercial release.
4. No automated dependency scanner, dynamic DAST, independent penetration test, or real-device security test was available in this pass.
5. QR codes can point to phishing or malicious sites. The app cannot guarantee that an external destination is safe.
6. A browser/PWA cannot prevent a compromised device, malicious keyboard, OS-level malware, or screenshots/copies made by the user.

## Verification status

- Source transformations were checked for expected unique match counts before committing.
- GitHub accepted the file updates.
- No claim is made that a full five-pass penetration test, external security scan, or production certification has been completed.
- Recheck service-worker update behavior and camera permission behavior on real Android devices after deployment.

## Security position

The app is a client-side utility prototype with reduced exposure after this hardening pass. It is not "unhackable" and must not be marketed as such. Do not collect sensitive documents or promise absolute data protection.
