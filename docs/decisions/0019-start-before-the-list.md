# 0019. A new organization starts before it moves its list

Date: 2026-11-30

Status: Accepted. The owner asked for less friction in getting started and approved these three changes. The agent chose the step order and the wording.

## Context

The owner worried that "the friction of migration will be too big for people to move their stuff into the tool." The importer already reads messy files ([decision 0017](0017-setup-guide-and-import.md)). The friction was elsewhere: the setup guide asked for the people list second, before the first task, so a new group's first job was a chore. Many groups have no single file to import; their list is spread across an email list, a group chat and a spreadsheet. The public application page existed but appeared only in Settings.

## Decision

- **Owner:** make moving a list optional for getting started.
- **Agent:** the setup order is: first task, add your people, first ask, then custom fields and a second admin. The last two can be skipped, as before.
- **Agent:** "Add your people" offers the join link first. "Copy join link" turns on the application page and copies its address. People who apply appear on People for a coordinator to accept.
- **Agent:** the import page takes a pasted list: an email's To line, cells copied from a spreadsheet, or one person on each line. It goes through the same matching and review as a file.
- **Owner, unchanged:** the join page works only for approved organizations ([decision 0013](0013-approve-new-organizations.md)).

## Consequences

- A person who applies through the join link is an applicant until a coordinator accepts them. The "Add your people" step finishes at the first accepted person.
- A first task created before anyone is added has nobody to ask yet. The guide's next step is adding people.
- The comparison pages and the questions page say a list is optional.
