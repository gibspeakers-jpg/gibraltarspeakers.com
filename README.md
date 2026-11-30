# Gibraltar Speakers Toastmasters

Static marketing site for **Gibraltar Speakers Toastmasters Club** (club #7961326), hosted at [www.gibraltarspeakers.com](https://www.gibraltarspeakers.com).

Built with [Astro](https://astro.build/) + Tailwind.

**Repo:** https://github.com/gibspeakers-jpg/gibraltarspeakers.com  
**Production target:** Unraid Docker container + Cloudflare Tunnel (not GitHub Pages).

## Develop

```bash
npm install
npm run dev          # http://localhost:4321 (LAN-reachable via --host)
```

## Build

```bash
npm run build
npm run preview
```

## Unraid + Cloudflare Tunnel

```bash
cp -n .env.example .env
# Set TUNNEL_TOKEN in .env (Cloudflare Zero Trust tunnel token)
docker compose up -d --build
# Site: http://HOST:1212
# Health: http://HOST:1212/healthz
# Tunnel container: gibspeakerscloudflare (autostart)
```

Point the Cloudflare Tunnel public hostname `www.gibraltarspeakers.com` at `http://gibraltar-speakers:8080` on network `gibraltar-speakers-web`.

- **Redo / update deploy (copy-paste):** [deploy/unraid-redeploy.md](./deploy/unraid-redeploy.md)
- Tunnel / DNS notes: [deploy/unraid-cloudflare.md](./deploy/unraid-cloudflare.md)

## Project structure

- `src/data/site.ts` — single source of truth for links, meeting details, pricing, FAQ, nav
- `src/components/` — one Astro component per section
- `src/layouts/Base.astro` — shared `<head>`, JSON-LD, nav, footer
- `docker/` + `Dockerfile` + `docker-compose.yml` — nginx static serve on port 8080
- [AGENTS.md](./AGENTS.md) — design and content brief
- [NOTICE](./NOTICE) — Apache-2.0 attribution (licence compliance)

## Licence

Apache-2.0. See `LICENSE` and `NOTICE`.
