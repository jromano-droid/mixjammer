# Security Checklist

- Use environment variables for all secrets (AWS keys, DB URIs, etc.).
- Restrict CORS origins in production.
- Use HTTPS - enable TLS at reverse proxy or hosting provider.
- Validate and sanitize all input, especially file uploads.
- Limit upload size and restrict allowed file types.
- Use signed S3 URLs instead of public-read where possible.
- Configure logging and monitoring (Sentry / LogDNA / CloudWatch).
- Rotate keys and maintain an incident response plan.
