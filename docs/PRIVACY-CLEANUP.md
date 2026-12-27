# Public repository privacy cleanup

Internal progress and verification reports, personal hardware-test documentation, and machine-specific operational helpers were removed from the public files and reachable Git history. General source code, tests, example Flows, design assets, and public website files remain available.

The public development guide, coverage summary, and roadmap contain no personal device or account configuration. Secrets, tokens, local configuration, backups, and recovery archives must not be published. Ignore rules do not replace reviewing content before committing.

## Updating existing clones

If you cloned the repository before this cleanup, preserve unpushed changes separately and clone it again. Reapply only reviewed files. Do not merge old branches, tags, or history into the new clone: doing so can restore removed data.

Rewriting history cannot recall copies that others already cloned or downloaded. GitHub may retain obsolete commits in cached views or direct commit links outside normal branch history. See [GitHub's removal guidance](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).
