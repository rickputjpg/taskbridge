# Working across desktop and laptop

The public repository is https://github.com/rickputjpg/taskbridge . Clone it with GitHub Desktop and open that local folder in Codex. Pushing requires an account with write access.

1. Clone the repository into a normal local directory.
2. Install Node.js 24 or newer and run npm ci.
3. Run npm test, npm run validate, and npm run release:check.
4. Begin each session with Fetch/Pull and finish with Commit/Push.

Prefer working on one computer at a time. Chat history is not a Git file. In a new Codex chat, read AGENTS.md, README.md, and docs/DEVELOPMENT.md. Pushing to GitHub does not install anything on Homey.

## Local files

env.json, tokens, OAuth client credentials, personal backups, node_modules, and .homeybuild are not synchronized. The repository contains a configuration example only. Reading, editing, and unit tests do not require production credentials. Transfer any needed private configuration separately, never through GitHub or an issue.

The source uses the default app ID. Do not blindly run Homey installation commands: use your own development project and a separate test app. See [the development guide](docs/DEVELOPMENT.md).

## Clones from before the privacy cleanup

The Git history was cleaned to remove internal files. If you have an older clone, first preserve unpushed changes separately, then clone the repository again. Reapply only reviewed files. Do not merge old history or push old branches or tags: they could restore removed data.
