# Example Flows for Task Bridge

These are recipes to build yourself in Homey Flow, not installed Flows or import files. They use the existing Task Bridge cards in version 0.1.3 and require no HomeyScript. Choose your own lists, times, and devices.

## Before you start

1. Connect Google Tasks in Task Bridge settings.
2. Create lists such as **Household** and **Waste** in Google Tasks and select them in the cards.
3. A condition selecting a specific task requires that task to exist first. Create it, select the list, then select the task. Recreating a deleted task gives it a new ID, so select it again in the card.

The bold card names below are the app's English titles. Scheduling, logic, notification, and device cards come from Homey or another installed app; exact labels can differ. A dash means no condition is needed. The recipes can be built as standard Flows.

## 1. Prepare a household task every morning

| Step | Card and values |
| --- | --- |
| When | Homey schedule: every day at 09:00 |
| And | — |
| Then | Task Bridge → **Ensure a task is open**; list **Household**, title **Clean the kitchen** |

An existing open task is kept. Otherwise one completed title match is reopened, or a new task is created. Check it off yourself in Google Tasks. This is a Homey schedule, not a Google Tasks recurrence rule. Matching is case-sensitive after trimming surrounding input spaces; existing duplicates are not merged.

## 2. Prepare a waste-collection task

Requires a configured waste-calendar app, such as Afval Herinnering 2.0, with your own address and waste types.

| Step | Card and values |
| --- | --- |
| When | Homey schedule: every day at 10:00 |
| And | Waste app: organic waste is collected in 1 day |
| Then | Task Bridge → **Ensure a task is open**; list **Waste**, title **Put the organic bin outside** |

Use separate Flows for paper, residual waste, or packaging, with appropriate schedules and the waste types in your calendar. Complete tasks manually: creating a task does not prove the bin is outside. This is a general example, not a copy of a particular household's waste automation or combined-collection rules.

## 3. Remind yourself at 19:00 if a specific task is unfinished

First create **Put the organic bin outside** in **Waste**, then select that task in the condition.

| Step | Card and values |
| --- | --- |
| When | Homey schedule: every day at 19:00 |
| And | Task Bridge → **Task is completed**; select the list and task, then invert the condition to **not completed** |
| Then | Homey push notification to yourself: **The organic bin still needs to go outside.** |

This reminds you every evening while the task is unfinished, even outside collection days. Add the waste-calendar condition from example 2 to restrict it to the evening before collection. A deleted task produces a lookup error; it is not an open task, and an error should not start a reminder.

This is a **Homey notification**. The Tasks API cannot read or set a Google Tasks reminder time and records only the date for scheduling. [Google Tasks API](https://developers.google.com/workspace/tasks/reference/rest/v1/tasks#Task)

## 4. Remind yourself about a whole list

| Step | Card and values |
| --- | --- |
| When | Homey schedule: every day at 20:00 |
| And | Task Bridge → **List has open tasks**; list **Household** |
| Then | Homey push notification: **There are unfinished tasks in Household.** |

This checks the entire list, not one particular task. The condition provides neither a count nor a list of task titles. No open tasks means no notification.

## 5. React when you check off a task in Google Tasks

| Step | Card and values |
| --- | --- |
| When | Task Bridge → **A task is completed**; list **Household** |
| And | Homey Logic: the local **Task title** trigger tag equals **Clean the kitchen** |
| Then | Homey push notification: **Completed: [Task title]** |

Insert the actual local **Task title** tag into the notification; do not type the brackets literally. Omit the Logic condition to react to every completed task in that list. You can also choose another available Homey action.

The trigger reports a status change, not who caused it. Completing a task through another Flow can trigger it too. The first synchronization does not replay already completed tasks. Later changes are checked about once a minute, not pushed immediately by Google.

## 6. Prepare a task when a device needs attention

Requires a device/app providing an appropriate event, such as a low-battery trigger.

| Step | Card and values |
| --- | --- |
| When | Device: battery becomes low |
| And | — |
| Then | Task Bridge → **Ensure a task is open**; list **Household**, title **Replace the door sensor battery** |

Use a recognizable fixed title per device so repeated alerts reuse the same open task. To create a separate entry with details for every event, use **Create a task with notes** instead. That card always creates a task and does not prevent duplicates. Trigger availability depends on the device app.

## Practical details

- Task actions can trigger Task Bridge events on the next scan. Avoid unconditional create/reopen loops.
- Triggers are filtered by the selected list. Filter further with **Task title**, or use **Task ID** for a specific existing task. Renaming retains the ID; deleting and recreating does not.
- Local trigger tags include **List name**, **Task title**, **Notes**, **Due date**, **Status**, **List ID**, and **Task ID**. **Due date** contains only a date and may be empty. There is no reminder-time tag.
- Current creation cards do not set a date or reminder time. The schedule determines when Homey runs the action.
- Tasks in these recipes are completed manually. No sensor is assumed to prove a chore was done.

Card names and arguments were checked against the manifest and implementation. These documentation recipes were not installed or executed on the household Homey.
