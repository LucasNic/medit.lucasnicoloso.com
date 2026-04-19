# medit.lucasnicoloso.com

Marketing website for the **MediT** meditation app (React Native / Expo).

- **Live**: https://medit.lucasnicoloso.com
- **App repo**: [medit_react](https://github.com/LucasNic/medit_react)

## Stack

- React 19 + TypeScript
- Vite 8
- React Router 7 (SPA)
- Deployed to **Cloudflare Pages** via GitHub Actions

## Routes

| Path       | Purpose                         |
| ---------- | ------------------------------- |
| `/`        | Landing page (features, CTA)    |
| `/privacy` | Privacy Policy (LGPD compliant) |
| `/terms`   | Terms of Use                    |

## Development

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build -> dist/
npm run preview      # preview the build locally
```

## Deployment

Pushes to `main` trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which builds the site and publishes to Cloudflare Pages (`medit-lucasnicoloso-com` project).

Required repo secrets:

- `CLOUDFLARE_API_TOKEN` — token with `Pages:Edit` permission
- `CLOUDFLARE_ACCOUNT_ID`

The custom domain `medit.lucasnicoloso.com` is managed via Terraform in the
[multi-cloud-iac](https://github.com/LucasNic/multi-cloud-iac) repo
(CNAME → `medit-lucasnicoloso-com.pages.dev`).

## License

MIT
