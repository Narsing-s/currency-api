# Currency API

A MuleSoft-based REST Currency API with a browser Currency API Explorer.

## What it includes

- Mule 4.9 application
- RAML 1.0 API contract
- APIKit routing
- HTTP listener on port `8081`
- `GET /api/currencies/{currency}` endpoint
- External exchange-rate service integration
- APIKit error handling
- Responsive browser currency converter
- Complete currency catalogue from the project API example
- Automatic frontend endpoint configuration
- Vercel-compatible static UI with a same-origin serverless API proxy
- Documentation under `docs/`

## Run locally

Start the Mule application and make sure the listener is available at:

```text
http://localhost:8081
```

For a local end-to-end UI test, run the Vercel development server with the Mule URL supplied to the server-side proxy:

```bash
MULE_API_BASE_URL=http://localhost:8081 npx vercel dev
```

Open the local Vercel URL printed by the CLI. The browser calls the same-origin proxy, which forwards to MuleSoft. No endpoint needs to be entered by the user.

The backend resource is:

```text
GET http://localhost:8081/api/currencies/USD
```

## UI

The converter supports amount entry, From/To currency selection, swap, live conversion, and API connection testing. It displays connection, HTTP, JSON, CORS, and missing-rate errors in the result panel.

## Project structure

```text
currency-api/
├── index.html
├── app.js
├── styles.css
├── docs/
│   ├── README.md
│   ├── ARCHITECTURE.md
│   ├── API.md
│   ├── UI.md
│   ├── DEPLOYMENT.md
│   ├── TROUBLESHOOTING.md
│   └── RESUME.md
└── src/
    └── main/
        ├── mule/
        │   └── currency-api.xml
        └── resources/
            └── api/
                ├── currency-api.raml
                └── examples/
                    └── file.json
```

## Configuration

The browser calls the same-origin `/api/currencies/{currency}` endpoint. On Vercel, `api/currencies/[currency].js` securely forwards requests to the deployed MuleSoft backend. Set the Vercel project environment variable `MULE_API_BASE_URL` to the actual public HTTPS base URL of the CloudHub 2.0 application (no trailing slash and no `/api` suffix), then redeploy. The backend URL stays server-side and users never enter it.

The GitHub Actions deployment uses `ANYPOINT_ORG_ID` as the Exchange group ID and CloudHub 2.0 business group ID. The workflow trims whitespace and validates the UUID before making Anypoint API requests.

Do not expose upstream exchange-provider API keys in frontend JavaScript. Use MuleSoft secure properties/environment configuration for secrets.

## Documentation

See [`docs/README.md`](docs/README.md) for the complete documentation index.