# Test coverage

Candidate 0.1.3 passed 35 automated tests and Homey publish-level validation. Coverage includes OAuth sessions, recovery after revoked access, polling, snapshots, duplicate prevention, disconnecting during an in-flight request, and Dutch/English settings.

A separate test installation on Homey Pro Early 2023 with firmware 13.7 was used to exercise the 13 Flow cards, task actions, polling, list filtering, 101-task pagination, restart, token refresh, disconnecting, and reconnecting. The 0.1.3 settings were checked in the actual Dutch Homey web interface, including its dark-mode host filter and synchronization.

This does not claim coverage of every device or firmware version. The declared minimum firmware is 12.9.0; it has not been separately tested on hardware. A physical mobile interface, a separate light-mode Homey session, and an independent second device/account have not been fully tested. A second Homey is additional coverage, not a publication prerequisite.

Private measurements, device IDs, account details, and personal hardware reports are not published. Use separate test data and preserve existing household automations.
