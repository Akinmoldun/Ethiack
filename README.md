# Ethiack Website

An editable copy of the [Ethiack](https://ethiack.com/) home page. It keeps the same layout, type, motion, video and WebGL sections, but all files run from one folder and the main settings are easy to edit.

## About the website

Ethiack is a cyber security company. Its product is the **Adversarial Exposure Validation** platform, powered by an AI testing engine called **Hackian**.

The home page tells the story in three steps:

- **See** - full visibility of the attack surface and supply chain: internal and external assets, third-party assets, cloud, mobile, IoT and OT.
- **Test** - continuous testing instead of a once-a-year pentest. Hackian checks, exploits and confirms risks as code changes.
- **Act** - clear reports with proof of exploit, impact, fix guides, risk scores and compliance reporting.

The page also covers the platform (attack surface management, adversarial exposure validation, pentest as a service, risk-based vulnerability management, exposure management, compliance), customer stories (ANA Aeroportos, Bluepharma, Universidade do Porto), the Info Hub and a newsletter sign-up.

## What is in this copy

- **One page, full look** - the home page markup, styles, scripts, fonts, images, videos, Rive scenes, Rive WebAssembly runtime and payload are stored in `site/`, so the page loads without the live site.
- **Editable settings** - change the credit name and link, lock links, swap customer photos and replace text in `site/custom.js`.
- **Editable styles** - add your own CSS in `site/custom.css`.
- **Safe links** - all links are `#` placeholders and do nothing. The only link that leaves the page is the "Made by Akinmoladun" credit at the bottom, which opens the GitHub profile.
- **Customer section fallback** - the "Measured impact, real customers" section shows a plain photo when WebGL is off, and hands over to the WebGL view when it is on.
- **Local tag list** - the Info Hub tag list request goes to `/api/sanity` on the same server, then to Sanity. No browser CORS error.
- **No analytics** - tracking scripts were removed.

## How it runs

- `site/` - the page files. Open `site/index.html` to read or edit the page text.
- `server.mjs` - a small Node server with no npm packages. It sends the files, supports video seeking, compression, ETags, cache headers and security headers. Unknown paths return a local 404.
- `api/sanity.js` and `lib/sanity.mjs` - the Sanity tag-list proxy for Vercel and for the Node server.
- `vercel.json` - Vercel settings: build check, output folder, headers and function.
- `scripts/check.mjs` - build check. It fails if a file is missing, if the "Made by" link is wrong, or if any other link leaves the site.
- Node 20 or newer is needed.

## Run locally

```bash
npm run dev        # http://localhost:3000 (PORT and HOST can change this)
npm run build      # checks that the copy is complete and links are safe
```

## Edit the site

Most edits are in two files:

- `site/custom.js` - edit the `SITE_EDIT` block at the top:
  - `madeBy`: the name and link of the credit at the end of the page. This is the only link that leaves the site.
  - `lockLinks`: `true` turns every other link into a `#` placeholder and blocks its click. Set to `false` to keep the original link behaviour.
  - `customerPhotos`: photos for the "Measured impact, real customers" section, in button order.
  - `replaceText`: text swaps for the whole page (`"old text": "new text"`).
- `site/custom.css` - add or change styles. It loads after the site styles, so your rules win.

For static text, edit `site/index.html`. Do not edit `site/_nuxt/` unless you need to; those are minified build files.

## Deploy

### Vercel

1. Push this folder to GitHub.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Set **Root Directory** to `REA Product/Ethiack`.
4. Keep the framework preset as **Other**. `vercel.json` sets the build command, output folder and headers. No environment variables are needed.
5. Click **Deploy**.

### Normal server

1. Install Node 20 or newer and copy this folder to the server.
2. Start it with `PORT=80 HOST=0.0.0.0 npm start`, or run it under a process manager such as systemd or pm2.
3. Put an HTTPS reverse proxy (for example nginx or Caddy) in front of it.

The server needs outbound HTTPS access to `ah5kp358.apicdn.sanity.io` for the tag list proxy. Responses are cached for 5 minutes.

## Good to know

- Only the home page is copied. Other pages (Platform, Pricing, About, Info Hub articles and so on) are not part of this copy and are not linked.
- The newsletter form still uses the live HubSpot form, so it sends data to HubSpot.
- Some fonts come from Google Fonts through the HubSpot form.
- WebGL sections need a browser with WebGL2. The customer section has a photo fallback for browsers without WebGL.
- Site names, logos, photos and videos belong to Ethiack. This copy is for learning and portfolio use.

## License

MIT. See [LICENSE](LICENSE).

---

Made by [Akinmoladun](https://github.com/Akinmoldun/)
