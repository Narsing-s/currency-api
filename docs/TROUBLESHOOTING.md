# Troubleshooting

## Vercel UI cannot connect to the MuleSoft API

The browser now calls the same-origin Vercel endpoint:

```text
/api/currencies/{currency}
/api/currencies/USD
```

The Vercel serverless function forwards requests to the MuleSoft application using the server-side `MULE_API_BASE_URL` environment variable.

Check:

1. The Mule application is running and its public HTTPS URL is reachable.
2. Vercel has `MULE_API_BASE_URL` configured for the deployment environment.
3. The variable contains only the base origin, with no trailing slash and no `/api` suffix.
4. Redeploy Vercel after changing the environment variable.
5. Test `https://your-vercel-domain/api/currencies/USD` and inspect its JSON response.

## HTTP 503 from the Vercel proxy

The `MULE_API_BASE_URL` variable is missing or invalid. Set it in Vercel Project Settings → Environment Variables and redeploy.

## HTTP 502 from the Vercel proxy

The proxy could not reach the MuleSoft backend, or MuleSoft returned a non-JSON response. Check the CloudHub app state, public URL, and Runtime Manager logs.

## GitHub Actions: curl (3), malformed URL, HTTP 000

The deployment workflow trims whitespace from `ANYPOINT_ORG_ID` before constructing the environments URL. It then validates the value as a UUID. If validation fails, replace the GitHub secret with the exact Anypoint master-organization or target business-group UUID, without quotes or extra characters.

## GitHub Actions: HTTP 401 or 403

Check that `ANYPOINT_CLIENT_ID` and `ANYPOINT_CLIENT_SECRET` belong to an enabled Connected App using the client-credentials grant. Confirm that the app has environment-read and deployment permissions in the selected organization/business group.

## Environment not found

The selected environment name must exist under the configured `ANYPOINT_ORG_ID` and be visible to the Connected App. The workflow prints the environment names returned by Anypoint when the API request succeeds.

## Exchange publication fails

The Maven `groupId` is now populated from the validated Anypoint organization UUID passed by the workflow. Confirm that the Connected App can publish Exchange assets in that organization.

## CloudHub deployment fails

Confirm that the selected CloudHub 2.0 target is enabled for the organization and that the Connected App has deployment permissions. The workflow uses the selected environment, target, application name, vCore count, and Connected App credentials as Maven properties.
