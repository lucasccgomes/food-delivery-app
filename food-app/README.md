# Sanity Content Studio

Optional content studio for the delivery app. The local mobile demo uses a fictional catalog and does not require Sanity.

To work with your own Sanity project, register a project and development dataset, then:

```bash
yarn install --frozen-lockfile
cp .env.example .env.local
# Fill in your own project ID and dataset.
yarn dev
```

Configure the same dataset and featured document ID in the client environment if you want to use it. Do not use the original project's data or deploy from this repository as part of local development.
