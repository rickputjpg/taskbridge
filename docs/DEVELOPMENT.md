# Development

Node.js 24 or newer is required. The Homey CLI is pinned in package-lock.json; the app has no npm runtime dependencies.

    npm ci
    npm test
    npm run validate
    npm run release:check

Unit tests use synthetic data and do not require Homey or Google credentials. The package check allows only reviewed application files in the distribution.

## Your own development installation

Create a local env.json based on [env.example.json](../env.example.json). Use your own OAuth client and keep the file out of Git. GOOGLE_REDIRECT_URI is optional; the default is the Athom callback. See the [Homey OAuth documentation](https://apps.developer.homey.app/cloud/oauth2).

Test only on a separate app. The default source app ID may match an existing installation. Installing can replace that app: deliberately choose a test identity and verify your target first. Changing OAuth clients requires reconnecting.

The homey:login and homey:run npm scripts are developer commands. Use them only after checking the app identity and Homey. This public repository contains no production configuration, personal hardware helpers, operational logs, or internal release files. Personal release helpers are not distributed.

## Documentation and contributions

- [Working across computers](../LAPTOP.md)
- [Example Flows](FLOW-EXAMPLES.md)
- [Test coverage](TESTING.md)
- [Roadmap](ROADMAP.md)

README.txt and README.nl.txt are the English and Dutch App Store texts. website/ and callback/ contain the public website and OAuth callback implementation; neither should contain credentials.

Public GitHub documentation and repository-facing communication should be in English. Application language resources and localized App Store texts retain their intended language. Consult any applicable license files for usage terms.
