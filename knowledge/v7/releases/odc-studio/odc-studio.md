---
type: Release Note
sources: [{resource: "https://success.outsystems.com/support/release_notes/outsystems_developer_cloud_releases/odc_studio/"}]
---

# ODC Studio

## ODC Studio 1.0.39

Released on Feb 02, 2023

### New in ODC Studio 1.0.39

- ODC Studio now allows developers to check for dependency updates on demand. (RDPMBT-2589)
- ODC Studio now allows developers to select all available public elements of a source app or library when adding public elements to their app through the Add Public Elements dialog. (RDPMBT-2605)

## ODC Studio 1.0.38

Released on Jan 30, 2023

### Bug Fixing

- Fixed an issue that caused a crash when closing an app (it could also happen in other scenarios). (RDMST-1543)
- Fixed Ctrl/CMD+N shortcut not working properly to create new elements while editing tree node. (RDPMBT-2440)
- Fix slowliness and memory spike while removing unused references (RDPMBT-2573)
- Fixed an issue that caused a crash when opening the "Styles" tab in a screen or block with external stylesheets. (RMAC-10782)

## ODC Studio 1.0.37

Released on Jan 23, 2023

### Bug Fixing

- Fixed an issue that caused the "Create New Application" dialog to be closed when both that dialog and the "Edit App Details" dialog were open and a user tried to close the latter. (RDEV-5322)
- Fixed an issue that caused a crash when closing an app (it could also happen in other scenarios). (RDMST-1543)

## ODC Studio 1.0.36

Released on Jan 16, 2023

### Bug Fixing

- Fixed an issue that caused Aggregates created using natural language to include entities that can't be used in Aggregates. This occurred even if those entities were not mentioned in the sentence. (RAID-1702)
- Fixed an issue that caused the debugger toolbar icons to be miss-aligned when debugging an application. (RMAC-10800)

## ODC Studio 1.0.35

Released on Jan 09, 2023

- This release of ODC Studio focuses on internal improvements ― this will help our team improve ODC Studio faster. Your work shouldn't be impacted by these changes.

## ODC Studio 1.0.34

Released on Jan 02, 2023

### New in ODC Studio 1.0.34

- While email templates are not available, the email template dialog is skipped. (RDEV-5156)
- It is now possible to change the display mode of placeholders inside web blocks (RDPMBT-2355)

### Bug Fixing

- Fixed an issue that caused Aggregates created using natural language to include entities that can't be used in Aggregates. This occurred even if those entities were not mentioned in the sentence. (RAID-1702)
- Fixed issue in Code Mentor logic suggestions that caused the "Whoops, my brain just froze!" message to appear when creating nodes in quick succession. (RAID-1751)
- Fixed an issue that could cause ODC Studio to crash when quickly opening the same reference app/library multiple times from the right-pane tree context menu option. (RDPMBT-2342)
- Fixed an issue causing non-mandatory entity attributes to be marked as an error when empty and referring entities without records. (RMAC-10677)

## ODC Studio 1.0.33

Released on Dec 21, 2022

### Bug Fixing

- Fixed an issue in Code Mentor logic suggestions where pasting text would cause an extra V character to be added. (RAID-1565)

# ODC Studio
