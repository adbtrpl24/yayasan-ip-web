# Supabase CA certificate

Supabase's pooler presents a certificate signed by Supabase's own CA, which Node
does not trust by default. Without the CA the connection fails with:

```
Error: cannot connect to Postgres: self-signed certificate in certificate chain
```

## Download it

Supabase Dashboard → **Project Settings → Database → SSL Configuration →
Download certificate** (`prod-ca-2021.crt`). There is no unauthenticated URL for
this file.

## Use it (pick one)

1. **File (repo, recommended for Vercel):** save it as `certs/supabase-ca.crt`.
   `src/payload.config.ts` reads it automatically and verifies against it.
2. **Env var:** paste the whole PEM (including the `BEGIN/END CERTIFICATE`
   lines) into `DATABASE_CA_CERT` in Vercel and in local `.env`. Newlines may be
   sent as `\n`.

## Not recommended

`DATABASE_SSL_NO_VERIFY=true` encrypts the connection without verifying the
server. It exists only as a temporary escape hatch for local machines with TLS
interception; it turns the database connection into a man-in-the-middle
opportunity, so do not use it in production.
