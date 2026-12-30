# Portfolio

My personal site: five projects, the decision that shaped each one, and how to reach me.

Plain HTML, CSS and JavaScript. There is no build step and nothing to install.

```
public/
  index.html            home page
  projects/<name>/      one page of build notes per project
  assets/               styles, script, font and images
```

## Run it locally

```bash
python3 -m http.server 4173 --directory public
```

Then open http://localhost:4173.

## Deploy

The site is hosted on Cloudflare Workers as static files. `wrangler.toml` holds the project name and folder.

```bash
npx wrangler deploy
```
