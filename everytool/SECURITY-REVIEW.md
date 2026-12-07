# EVERYTOOL — security review

Review date: 2026-12-07
Scope: static PWA source under `everytool/` on branch `main`.
This is a source review and hardening pass, not a penetration test or a certification.

## Changes applied

- Moved application JavaScript and CSS into same-origin external files. The main page CSP now uses `script-src 'self'` and `style-src 'self'`, with no `unsafe-inline`.
- Added a restrictive browser CSP: same-origin by default; no plugins, embedded frames, form submissions, or remote connections; image and media blobs/data are allowed for local processing.
- Added a no-referrer policy. The attempted Permissions-Policy meta element was removed because that policy must be delivered as an HTTP response header, not a meta tag.
- Restricted image processing inputs to JPEG, PNG, and WebP; reject files above 25 MB and images above 12,000 px per side or 40 megapixels in the common image loader.
- Stop the camera stream when the scanner is closed and when the page is left.
- QR output is inserted with `textContent`. External QR links are only offered for HTTP(S) URLs and are opened with the opener relationship severed. QR destinations remain untrusted; users must verify the destination before visiting.
- Replaced broad service-worker caching with an explicit same-origin allowlist of app assets. The worker no longer caches arbitrary same-origin GET requests or query-string URLs.
- Updated the offline cache allowlist to include the new external JavaScript and CSS files.
- Added a dependency-free GitHub Actions workflow that checks JavaScript syntax, CSP invariants, dangerous DOM/eval sinks, service-worker allowlisting, and PWA manifest validity.
- Added scheduled GitHub CodeQL analysis for JavaScript/TypeScript.

## Existing positive properties

- No application backend, user account database, or file-upload endpoint is present in the reviewed PWA source.
- Image processing uses browser APIs locally.
- The current app does not include advertising or analytics SDKs in the reviewed source.
- The static security workflow completed successfully on its first run after introduction.

## Remaining risks / release blockers

1. GitHub Pages does not provide repository-controlled arbitrary HTTP response headers. A meta CSP cannot replace response headers such as `Permissions-Policy`, `X-Content-Type-Options`, `frame-ancestors`, or HSTS. A host/CDN that supports custom security headers is needed for full header hardening.
2. Privacy policy has no real owner contact. Add the operator's real contact and required legal disclosures before public commercial release.
3. CodeQL has been configured, but its first analysis must complete before its findings can be assessed. No dependency scanner is needed for the current no-dependency app, but this must be revisited if libraries are added.
4. No dynamic DAST, independent penetration test, or real-device security test has been completed.
5. QR codes can point to phishing or malicious sites. The app cannot guarantee that an external destination is safe.
6. A browser/PWA cannot prevent a compromised device, malicious keyboard, OS-level malware, or screenshots/copies made by the user.
7. The PDF print flow creates a temporary document from locally selected image data. It does not upload the selected files, but should receive manual browser testing.

## Verification status

- GitHub Actions static security checks passed: JavaScript syntax, security invariants, and manifest validation.
- A repository code search returned no matches for three common secret indicators (AWS access key prefix, GitHub personal access token prefix, and PEM private-key header). This is not a full secret scan and does not prove that no secret exists.
- The service worker, offline cache, camera behavior, and PDF print flow still require testing on physical Android devices and current browsers.
- No claim is made that a full penetration test, external security certification, or guarantee against compromise has been completed.

## Security position

The app is a client-side utility prototype with reduced exposure after this hardening pass. It is not "unhackable" and must not be marketed as such. Do not collect sensitive documents or promise absolute data protection.
