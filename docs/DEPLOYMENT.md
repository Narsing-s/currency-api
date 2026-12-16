# Deployment

## MuleSoft backend

The Mule application is configured with:

- Listener host: `0.0.0.0`
- Listener port: `8081`
- Listener path: `/api/*`
- API resource: `GET /currencies/{currency}`

Deploy the Mule application to CloudHub 2.0 and note its public HTTPS base URL. The deployment workflow validates and trims `ANYPOINT_ORG_ID` before using it in the Anypoint API URL. It passes that same organization UUID to Maven as the Exchange group ID.

## Vercel frontend and same-origin proxy

The browser calls `/api/currencies/{currency}` on the Vercel origin. The serverless function in `api/currencies/[currency].js` forwards the request to MuleSoft. This avoids hard-coded localhost URLs, browser CORS configuration, and exposing the MuleSoft origin in frontend JavaScript.

In the Vercel project, add this environment variable for Production (and Preview if required):

- `MULE_API_BASE_URL`: the public HTTPS base URL of the deployed MuleSoft app, without a trailing slash or `/api` suffix.

Example format: `https://your-deployed-mule-app.example`. Replace this example with the real CloudHub 2.0 URL shown in Runtime Manager. Redeploy Vercel after adding or changing the variable.

The endpoint is not guessed or hard-coded because CloudHub assigns the actual public application URL during deployment.

## GitHub Actions secrets

Configure these repository or environment secrets:

- `ANYPOINT_CLIENT_ID`: Connected App client ID.
- `ANYPOINT_CLIENT_SECRET`: Connected App client secret.
- `ANYPOINT_ORG_ID`: UUID of the master organization or business group whose environments and Exchange assets are used.

The workflow trims whitespace around the organization UUID and rejects malformed values before calling Anypoint. The Connected App must have the required environment-read and deployment permissions in the selected business group.

## Local development

Run the Mule app locally on `http://localhost:8081`. For direct browser testing, set `window.CURRENCY_API_BASE_URL = 'http://localhost:8081'` before loading `app.js`, or use Vercel CLI with the proxy and a local `MULE_API_BASE_URL` environment variable.

## Security and CORS

- Keep the MuleSoft origin in Vercel's server-side `MULE_API_BASE_URL` variable.
- Never put the upstream exchange-provider API key or Anypoint credentials in browser-delivered JavaScript.
- The browser uses same-origin requests to Vercel, so the frontend does not require cross-origin CORS access to CloudHub.
- Use HTTPS for the deployed MuleSoft backend.

## Deployment checklist

- [ ] Mule application starts successfully.
- [ ] `GET /api/currencies/USD` returns JSON from CloudHub.
- [ ] Vercel `MULE_API_BASE_URL` points to the actual CloudHub URL.
- [ ] Vercel proxy returns JSON for `/api/currencies/USD`.
- [ ] Test connection succeeds from the deployed UI.
- [ ] A real conversion succeeds.
- [ ] No provider API key or Connected App secret is exposed in frontend code.
