# kopilot-site

Product website and documentation for [Kopilot](https://github.com/kopilot-ai/kubedevaiops) — the autonomous AI-powered Kubernetes DevOps agent.

## Structure

```
kopilot-site/
├── index.html                  # Landing page
├── docs/
│   ├── index.html              # Documentation hub
│   ├── getting-started.html    # Quick start guide
│   ├── architecture.html       # Architecture deep-dive
│   ├── skills.html             # Skills reference
│   ├── api-reference.html      # API endpoints
│   ├── configuration.html      # Environment variables
│   ├── deployment.html         # Helm, Docker, CRDs
│   └── security.html           # Safety mechanisms
├── assets/
│   ├── css/main.css            # Design system
│   └── js/main.js              # Interactions
└── README.md
```

## Local Development

Serve the site locally with any static file server:

```bash
# Python
python -m http.server 3000

# Node.js (npx)
npx serve .

# VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

## Deploying to GitHub Pages

1. Push this repo to GitHub (e.g., `kopilot-ai/kopilot-ai.github.io`)
2. Go to **Settings → Pages**
3. Set source to **Deploy from a branch** → `main` / `/ (root)`
4. The site will be available at `https://kopilot-ai.github.io/`

For a custom domain, add a `CNAME` file with your domain name.

## Tech Stack

- Pure HTML, CSS, JavaScript (no build step)
- [Inter](https://fonts.google.com/specimen/Inter) + [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) fonts via Google Fonts
- Design inspired by Linear, Vercel, and Raycast
- Dark theme with purple/violet/cyan accent palette

## License

MIT
