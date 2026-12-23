# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Cloudflare Turnstile

The contact form uses Cloudflare Turnstile. Copy `.env.example` to `.env` and replace
`VITE_TURNSTILE_SITE_KEY` with the site key created in the Cloudflare dashboard. Allow both
your production hostname and `localhost` if you need to test it locally.

For a static production deployment, set the public key in `app-config.js` in the deployed
web root instead. It loads before the application and takes precedence over the Vite value,
so it can be changed without rebuilding the frontend:

```js
window.__ASZ_CONFIG__ = {
  turnstileSiteKey: 'YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY',
};
```

The site key is safe to expose. Never add the Turnstile secret key to this repository or to
`app-config.js`; it belongs only on the server that receives `/api/contact-enquiry`.

The browser includes the generated `turnstileToken` with the contact-form request. The
service behind `/api/contact-enquiry` must verify that value server-side with Cloudflare's
`/turnstile/v0/siteverify` endpoint, using the Turnstile secret key held only by the server.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
