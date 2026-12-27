# Task Bridge contributor instructions

- Write public GitHub documentation, repository descriptions, issues, and pull requests in English. Keep application translations in their intended languages. Do not change the public website language merely to translate repository documentation.
- Read README.md and docs/DEVELOPMENT.md. If a local ignored STATUS.md exists, read its latest entries before touching hardware or releases.
- Check existing local changes and work from other computers before editing. Do not overwrite user changes.
- Node.js 24 or newer is required. Run npm test, npm run validate, and npm run release:check for source changes.
- The default app ID identifies the main app. Do not install, restart, or run it as part of routine code validation. Authorized hardware tests must use a separate test app with a verified identity.
- Preserve existing Flows and household automations unless the user requests a specific change. Existing waste tasks are completed manually.
- Keep credentials, tokens, env.json, personal backups, device/account details, and internal operational or verification reports out of Git. Review both new files and history before publication.
- Machine-specific helpers and private reports may exist locally when supplied separately by the maintainer. They are not distributed with this repository.
- Do not stop a running Homey CLI or user process to force a dependency installation. Use an isolated dependency-check directory if necessary.
- Do not release to the App Store without a specific instruction. Check current Google and Athom review status before preparing distribution.
- The repository is public by request. Do not choose or change a software license without explicit authorization.
