<p align="center"><img src="docs/brand/logo-preview.png" alt="Task Bridge logo: a bridge and a checkmark" width="96"></p>

# Task Bridge — Google Tasks for Homey Pro

**The bridge between your smart home and your to-do list.** Let Homey Flows prepare tasks in Google Tasks, check them off yourself, and use task changes in your automations.

[Website](https://taskbridge.rputter.nl/) · [Example Flows](docs/FLOW-EXAMPLES.md) · [Support](https://taskbridge.rputter.nl/support) · [All apps by Rick](https://apps.rputter.nl/)

![A blue bridge connects a small house to Google Tasks](assets/images/store-large.png)

## Availability and progress

Task Bridge is being prepared for the **Homey App Store**. It is not yet publicly available to install. You can browse the source code in this repository.

| Area | Last documented status |
| --- | --- |
| Release candidate | **0.1.4**, with updated store information, source links, and license notices; task and Flow behavior unchanged |
| Homey App Store | Draft build 4; no public Test or Live release yet |
| Google OAuth | Branding approved; Google Tasks access review submitted, with no final scope approval recorded |
| Validation | 35 automated tests and Homey publish-level validation passed |
| Hardware | Tested on a separate Homey Pro Early 2023 installation; see [coverage and limitations](docs/TESTING.md) |
| Languages | Dutch and English; German and French are planned for a future release |

Status checked on 28 December 2026. A response to Google's verification checklist has been sent; final approval is still pending. This is not a live feed from the review portals. Public source code does not mean Google or Athom has approved the app. See the [roadmap](docs/ROADMAP.md).

## Features

- Create tasks, optionally with notes; complete, reopen, or delete them.
- **Ensure a task is open:** keep an existing open task with the same title, reopen one completed match, or create a new task.
- Start a Flow when a task is created, edited, completed, or reopened.
- Check whether a list has open tasks or a selected task is complete.
- Connect one Google account and use multiple task lists.

The app provides **4 triggers, 2 conditions, and 7 actions**. Connect Google in the app settings, then select your lists in the Flow cards. End users do not need their own Google Cloud project, credentials, or server.

## Example Flows

Follow the [six When / And / Then recipes](docs/FLOW-EXAMPLES.md) to prepare daily chores, create waste-collection tasks, send a timed Homey reminder for an unfinished task, check a whole list, react to completion, or prepare a battery-replacement task.

## Websites and other projects

| Project | Description | Website |
| --- | --- | --- |
| Apps by Rick Putter | My apps and projects | [apps.rputter.nl](https://apps.rputter.nl/) |
| Task Bridge | Google Tasks connected to Homey Pro Flows | [taskbridge.rputter.nl](https://taskbridge.rputter.nl/) |
| Flow Studio for Homey | A separate Android app in development for Homey Pro Advanced Flows | [flowstudio.rputter.nl](https://flowstudio.rputter.nl/) |
| GitHub | My GitHub profile | [rickputjpg](https://github.com/rickputjpg) |

Flow Studio is not required for Task Bridge. No public Google Play download link has been recorded yet; visit its website for details.

## Buy me a coffee

If you find my projects useful, you can support development with a voluntary PayPal donation.

<a href="https://paypal.me/rickputter"><img src="docs/brand/donate-coffee.svg" alt="Buy me a coffee through PayPal" width="272" height="48"></a>

Donations do not unlock features, priority, or guaranteed support.

## Limitations and privacy

- **Homey Pro is required.** No Homey Cloud app or dashboard widget.
- Changes are checked about once a minute. This is not real-time push; intermediate changes may be missed. Deletions do not have a Flow trigger.
- The first successful synchronization imports existing tasks without starting Flows. A failed scan keeps the previous snapshot.
- **Flows cannot read or set a Google Tasks reminder time.** The Tasks API records only the date in due. A scheduled Flow can prepare a task or send a Homey push notification; that does not set a Google Tasks reminder. [Google Tasks API](https://developers.google.com/workspace/tasks/reference/rest/v1/tasks#Task)
- The current creation cards do not set a date or reminder time. Date tags contain dates only; Google recurrence schedules are not managed by the app.
- Duplicate prevention uses an exact, case-sensitive title match after trimming surrounding input spaces. Existing duplicate tasks are not merged.
- Actions can also cause triggers on the next scan. Avoid automation loops.
- Tokens and a task snapshot are stored in Homey app settings. Disconnecting removes that local app data, not copies in Flows or backups. You can separately revoke access in your Google account.
- Once revoked access is detected, the app requests reconnection and stops repeated failed requests. Reconnecting or clearing the local connection remains available.

Read the [privacy policy](https://taskbridge.rputter.nl/privacy) for the data flow and involved services.

## Documentation and development

- [Development guide](docs/DEVELOPMENT.md)
- [Working across computers](LAPTOP.md)
- [Roadmap](docs/ROADMAP.md) and [test coverage](docs/TESTING.md)
- [Visual identity, image provenance, and generation prompt](docs/brand/README.md)
- [Repository privacy cleanup and older clones](docs/PRIVACY-CLEANUP.md)

Credentials, tokens, local configuration, and backups must stay out of Git. Installing from source is a developer workflow requiring your own local configuration; it is not the future App Store installation experience.

## Open source and contributions

Task Bridge is open source under the [MIT license](LICENSE). Third-party assets and trademarks retain their own rights; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Questions, bug reports, and ideas are welcome through [GitHub Issues](https://github.com/rickputjpg/taskbridge/issues). Discuss larger changes in an issue before submitting a pull request with relevant validation.

## Contact

For questions or problems, visit [support](https://taskbridge.rputter.nl/support) or email [rickputter1991@gmail.com](mailto:rickputter1991@gmail.com). Do not share passwords, tokens, client secrets, or unnecessary personal task data.

An independent community project by **Rick Putter**, not published by Google or Athom. Google Tasks and Homey are trademarks of their respective owners.
