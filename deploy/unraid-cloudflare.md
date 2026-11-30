# Deploy on Unraid + Cloudflare Tunnel

**Redeploying after a content change?** Use the copy-paste checklist: [unraid-redeploy.md](./unraid-redeploy.md).

This site is a static Astro build served by nginx on port **8080**. Cloudflare Tunnel runs as Docker container **`gibspeakerscloudflare`** (autostart via `restart: unless-stopped`).

**Canonical URL:** `https://www.gibraltarspeakers.com` (used in sitemap, OG, and `<link rel="canonical">`).

## 1. Tunnel token (required)

In Cloudflare Zero Trust → Networks → Tunnels:

1. Create (or reuse) a tunnel for this Unraid host.
2. Copy the connector **token** (Docker install command shows `--token …`).
3. On the Unraid host:

```bash
cd /mnt/user/appdata/gibraltarspeakers.com
cp -n .env.example .env
# Edit .env and set:
# TUNNEL_TOKEN=eyJ…   # paste your token; never commit .env
```

Compose refuses to start `gibspeakerscloudflare` until `TUNNEL_TOKEN` is set.

## 2. Build and run (site + tunnel)

```bash
cd /mnt/user/appdata/gibraltarspeakers.com
docker compose up -d --build
```

This starts:

| Container               | Role                                      | Autostart          |
| ----------------------- | ----------------------------------------- | ------------------ |
| `gibraltar-speakers`    | nginx static site on host port 1212→8080  | `unless-stopped`   |
| `gibspeakerscloudflare` | `cloudflare/cloudflared` tunnel connector | `unless-stopped`   |

Check locally:

```bash
curl -sS http://127.0.0.1:1212/healthz   # → ok
curl -sSI http://127.0.0.1:1212/ | head  # → 200, text/html
docker ps --filter name=gibspeakerscloudflare --format '{{.Names}} {{.Status}}'
docker logs gibspeakerscloudflare --tail 30
```

### Equivalent `docker run` (if not using compose for the tunnel)

Prefer compose. If you must run the connector alone on the same Docker network:

```bash
docker run -d \
  --name gibspeakerscloudflare \
  --restart unless-stopped \
  --network gibraltar-speakers-web \
  -e TUNNEL_TOKEN='PASTE_TOKEN_HERE' \
  cloudflare/cloudflared:latest \
  tunnel --no-autoupdate run
```

## 3. Public hostname in Cloudflare

In the tunnel’s Public Hostname settings:

1. **Hostname:** `www.gibraltarspeakers.com`
2. **Service:** `http://gibraltar-speakers:8080` (same `gibraltar-speakers-web` network as `gibspeakerscloudflare`)
3. TLS terminates at Cloudflare. The site container speaks plain HTTP on 8080.

## 4. DNS — www vs apex

DNS is on Cloudflare. Prefer **www as canonical** (already baked into the build).

**Option A — www primary (recommended)**

- Tunnel public hostname: `www.gibraltarspeakers.com` → `http://gibraltar-speakers:8080`
- Cloudflare DNS: `www` proxied to the tunnel
- Apex `gibraltarspeakers.com`: either a second tunnel hostname to the same service **plus** a Redirect Rule apex → `https://www.gibraltarspeakers.com`, or Cloudflare “Redirect traffic from root to www”

**Option B — apex primary**

- Tunnel hostname: `gibraltarspeakers.com` → same service
- Redirect `www` → apex
- Rebuild with `PUBLIC_SITE_URL=https://gibraltarspeakers.com` and update `siteUrl` in `src/data/site.ts` so canonical/OG match

Until that choice is locked, keep Option A and the current `www` canonical.

## 5. Rebuild after content edits

Pull latest `main`, then force a clean image rebuild (Docker layer cache can otherwise keep an old Astro `dist/`):

```bash
cd /mnt/user/appdata/gibraltarspeakers.com
git fetch origin && git checkout main && git pull --ff-only origin main
git rev-parse --short HEAD
docker compose build --no-cache
docker compose up -d --force-recreate
```

**Verify the container itself** (bypass Cloudflare) before checking the public URL:

```bash
curl -sS http://127.0.0.1:1212/ | grep -o 'name="site-version" content="[^"]*"'
# expect: name="site-version" content="1.0.7" (or newer)

curl -sS http://127.0.0.1:1212/ | grep -E 'Marbella|Room 2|90 minutes' || echo 'old strings gone'
curl -sS http://127.0.0.1:1212/ | grep -o 'About an hour' | head -1
docker ps --filter name=gibspeakerscloudflare --format '{{.Names}} {{.Status}}'
```

If localhost looks correct but `www.gibraltarspeakers.com` does not, check `docker logs gibspeakerscloudflare`, confirm the public hostname targets `http://gibraltar-speakers:8080`, or purge Cloudflare cache for `/`.

## 6. Why this works with Cloudflare Tunnel

- Relative asset URLs — no hardcoded Pages origins in HTML
- Canonical / OG / sitemap use `www.gibraltarspeakers.com`
- nginx on **8080** with `/healthz` for Unraid / cloudflared health checks
- `gibspeakerscloudflare` shares the `gibraltar-speakers-web` network and restarts automatically after host reboot
