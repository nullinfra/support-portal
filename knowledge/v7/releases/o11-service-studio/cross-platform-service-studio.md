---
type: Release Note
sources: [{resource: "https://success.outsystems.com/support/release_notes/11/cross_platform_service_studio/"}]
---

# Cross-platform Service Studio

## Cross-platform Service Studio 11.53.38

Released on Feb 06, 2023

### Bug Fixing

- Fixed an issue that was causing name editions in tree nodes to be lost when using the Ctrl+N / ⌘+N shortcut while still in edition. (RMAC-10821)
- Fixed an issue with the HTML Element widget that caused Service Studio to hang with iframe tags. (RMAC-10889)

## Cross-platform Service Studio 11.53.37

Released on Jan 30, 2023

### Bug Fixing

- Fixed an issue that caused mappings to break when refreshing REST API.
  This occurred in a dropdown when the values of the dropdown would be mapped to a REST API.
  Now, the REST refreshes and the mappings are still valid. (RMAC-10722)
- Fixed an issue that caused Service Studio to display suggestions in SQL and JS editors when editing text inside comments. (RMAC-10865)

## Cross-platform Service Studio 11.53.36

Released on Jan 23, 2023

### New in Cross-platform Service Studio 11.53.36

- The filename property of an upload widget (mobile applications) being empty will not trigger a True-change error. (RDOIAT-824)

### Bug Fixing

- Fixed an issue that caused a crash when closing an app (it could also happen in other scenarios). (RDMST-1543)
- Fixed an issue that caused a crash when opening the "Styles" tab in a screen or block with external stylesheets. (RMAC-10782)
- Fixed an issue that caused a crash when deleting an object right after an edition. (RMAC-10881)

## Cross-platform Service Studio 11.53.35

Released on Jan 16, 2023

### Bug Fixing

- Fixed an issue that caused Service Studio to lose information when closing any language editor (Expression editor, CSS editor, Javascript editor or SQL editor) immediately after adding text. (RMAC-10815)
- Fixed an issue that prevented users from opening and editing an aggregate of certain screens or actions, in which the editor seemed very slow and sometimes irresponsive. (RPM-3493) Service Studio Data Access and Manipulation

## Cross-platform Service Studio 11.53.34

Released on Jan 09, 2023

### Bug Fixing

- Fixed an issue that caused Service Studio to be unresponsive when the user double clicked in the top bar (to maximize or resize). (RMAC-10752)
- Fixed an issue that caused the debugger toolbar icons to be miss-aligned when debugging an application. (RMAC-10800)

## Cross-platform Service Studio 11.53.33

Released on Jan 04, 2023

### Bug Fixing

- Fixed the position of the "Show value" button in the debugger variables (e.g. "In Use", "Locals"). (RMAC-10088)
- Improved the message shown on Aggregates when all attributes are hidden so that is distinguishable from the cases where there are no records to shown. (RMAC-10381)
- Removed unnecessary empty lines from the Tooltips shown on Assign nodes. (RMAC-10639)
- Fixed an issue in the Merge editor that caused a crash during item selection if module versions had different links in a flow. (RMAC-10690)
- Fixed an issue that caused a module to be marked as changed when canceling a source rename in an aggregate. (RMAC-10718)
- Fixed an issue that caused new text to be created at the bottom of the screens when typing new text in placeholders. (RMAC-10738)
- Fixed the source picker in the sort tab of grouped Aggregates to only allow picking grouped attributes. (RMAC-10753)
- Fixed an issue that cause the Service Studio to freeze when clicking in the Table Record widget toolbar options. (RMAC-10756)
- Fixed an issue that prevented widgets placed inside a Tabs widget content to be dragged to another position. (RMAC-10762)
- Fixed an issue that caused Service Studio to freeze when changing the display mode of an If element. (RMAC-10766)
- Fixed an issue that caused an incorrect behavior when double clicking Placeholders in a Screen or Block.
  The double click was not navigating to the Placeholder's parent Block and when typing after that, the text was being added in the bottom of the Screen.
  Now, the double click correctly navigates to the Placeholder's parent Block. (RMAC-10775)

## Cross-platform Service Studio 11.53.32

Released on Jan 03, 2023

### Bug Fixing

- Fixed an issue that caused Aggregates created using natural language to include entities that can't be used in Aggregates. This occurred even if those entities were not mentioned in the sentence. (RAID-1702)
- Fixed an issue that prevented the user from copying multiple buttons at once. (RMAC-10713)
- Fixed an issue that caused the properties panel being readonly when dropping a node in an action. (RMAC-10732)

## Cross-platform Service Studio 11.53.31

Released on Dec 26, 2022

### New in Cross-platform Service Studio 11.53.31

- It is now possible to change the display mode of placeholders inside web blocks. (RDOIAT-694)
- Reduced the spacing between attribute names in Entity Diagrams. (RDOIAT-696)
- In the right pane, some tabs now have reduced height so that more information can be shown in the same space. (RDOIAT-704)
- Now, the context menu option 'Export [Diagram] to image' appears after the 'Paste' option. (RDOIAT-761)

### Bug Fixing

- Fixed an issue causing the delete shortcut to affect elements that are not selected. (RMAC-10462)
- Fix an issue with properties being read-only unduly. (RMAC-10652)
- Fixed an issue causing non-mandatory entity attributes to be marked as an error when empty and referring entities without records. (RMAC-10677)

## Cross-platform Service Studio 11.53.30

Released on Dec 19, 2022

### New in Cross-platform Service Studio 11.53.30

- An information banner is now shown when editing screen templates. (RDOIAT-695)
- Reduced the spacing between attribute names in Entity Diagrams. (RDOIAT-696)
- Now, the context menu option 'Export [Diagram] to image' appears after the 'Paste' option. (RDOIAT-761)

### Bug Fixing

- Fixed an issue in Code Mentor logic suggestions where pasting text would cause an extra V character to be added. (RAID-1565)
- Fixed an issue when using Service Studio's command line arguments -importSettings and -exportSettings. (RMAC-10579)
- Fixed a bug when importing a SOAP web service with restrictions. (RPM-508) Service Studio Logic

## Cross-platform Service Studio 11.53.29

Released on Dec 12, 2022

### New in Cross-platform Service Studio 11.53.29

- An information banner is now shown when editing screen templates. (RDOIAT-695)
- Now, the context menu option 'Export [Diagram] to image' appears after the 'Paste' option. (RDOIAT-761)

### Bug Fixing

- Fixed issue in Code Mentor logic suggestions that caused the "Whoops, my brain just froze!" message to appear when creating nodes in quick succession. (RAID-1751)
- Fixed an issue that was causing Service Studio to open in another Windows user session.
  This occurred when another windows user has Service Studio open, and the current one tries to open Service Studio as Administrator. (RMAC-10670)

## Cross-platform Service Studio 11.53.28

Released on Dec 05, 2022

### New in Cross-platform Service Studio 11.53.28

- Developers can now easily find embedded examples to help them create Aggregates using natural language. (RAID-1689)
- The Service Studio properties dropdowns now focus the exact match while searching if one exists. (RDOIAT-522)
- It is now possible to export any Flow (UI, Logic and Processes) or Entity Diagram to an image. (RDOIAT-686)

### Bug Fixing

- Fix properties scroll blocked on compare and merge editor. (RMAC-10591)
- Fix losing focus while navigating the differences through keyboard in compare and merge editor. (RMAC-10623)
- Fixed an issue that caused complete words not to be deleted when in Undo operations of adding text. (RMAC-10640)

## Cross-platform Service Studio 11.53.27

Released on Nov 28, 2022

### New in Cross-platform Service Studio 11.53.27

- Developers are now able to disable the Aggregates generation based on natural language, from the Preferences menu. (RAID-1693)
- Changed the order on Data Type dropdown so that the "Other" data types category appear immediately after the Basic Types. (RDOIAT-383)
- You will now be able to debug apps that redirect to external login providers, without losing the debug session. (RDOIBT-1009)
- Improved readability of code comments when using dark theme. (RDOIBT-901)

### Bug Fixing

- Fixed an issue affecting AI-powered suggestions. (RAID-1750)
- Fixed an issue that caused an empty filename on a upload widget to not give a True Change error in mobile applications. Filename is a mandatory field and should not be empty. (RMAC-10409)
- Fixed and issue that caused the Custom url advanced properties to sometimes be shown when connected to Personal environments. (RMAC-10600)

## Cross-platform Service Studio 11.53.26

Released on Nov 21, 2022

### New in Cross-platform Service Studio 11.53.26

- It is now possible to automatically convert a JSON Deserialize node data type from Record to Structure. (RDOIAT-680)

### Bug Fixing

- Fixed typo on the Smart Guidance screen (RAID-1732)
- Fixed an issue with horizontal scroll in web blocks. (RMAC-10582)
- Fixed an issue that caused certain characters to be cropped on comment nodes. (RMAC-7499)
- Fixed an issue causing the text cursor to be cropped while editing comment nodes. (RMAC-7631)

## Cross-platform Service Studio 11.53.25

Released on Nov 14, 2022

### New in Cross-platform Service Studio 11.53.25

- The default base background color is now white for both Service Studio themes (Light and Dark). (RDOIAT-658)
- Improved contrast of the small arrows in the icons for Entities and Structures attributes. (RDOIBT-969)

### Bug Fixing

- Fixed an issue that could cause Service Studio main window to open with its content cropped on MacOS. (RMAC-10534)
- Fixed an issue causing vertical scroll to not work when editing screens with sidebars (RMAC-10544)
- Fixed a bug when importing a SOAP web service that imported an external schema as a WSDL (RPM-3044) Service Studio Logic

## Cross-platform Service Studio 11.53.24

Released on Nov 07, 2022

### New in Cross-platform Service Studio 11.53.24

- Native Menus from MacOS now include an icon as a visual aid to help distinguish between commands. (RTAFB-5870)

### Bug Fixing

- Fixed issues with Copy, Paste and Delete shortcuts stopping working in some editors after executing undo operations (RMAC-10205)
- Fixed an issue that could cause Service Studio to open mostly outside the visible screen. (RMAC-10451)

## Cross-platform Service Studio 11.53.23

Released on Oct 31, 2022

### Bug Fixing

- Fixed a bug that caused Service Studio to become irresponsible while clicking on widgets or flow nodes. (RMAC-10204)
- Fixed an issue that prevented navigation to the action when double-clicking a button of a screen/block. (RMAC-10427)
- Fixed an issue related with compound data types that was causing some crashes when editing properties and considering them readonly when they should be editable (RMAC-10475)
- Fixed an issue that caused wrong selection of text when several selecting text widgets that were placed consecutively. (RMAC-9753)

## Cross-platform Service Studio 11.53.22

Released on Oct 24, 2022

### Bug Fixing

- Fixed an issue that could cause Service Studio to hang when opening the About or Preferences dialog while another message dialog was being displayed in the Applications List. (RMAC-10433)
- Fixed an issue that caused tooltip values to be truncated when they contained pipe characters. (RMAC-9201)

## Cross-platform Service Studio 11.53.21

Released on Oct 17, 2022

### New in Cross-platform Service Studio 11.53.21

- Now it's possible to use the ⌘⌫ keyboard shortcut in MacOS to Delete Assignment row within an Assign. (RDOIBT-423)
- Now it's possible to use ⇧⌘J / Ctrl + J keyboard shortcut to toggle between Properties and Styles tabs. (RDOIBT-706)
- Now it's possible to use Cmd + Click in MacOS to navigate to an element in the Expression editor. (RDOIBT-772)
- Now it's possible to use the ⌘. keyboard shortcut in MacOS to Select the active element in the elements tree. (RDOIBT-787)
- Mobile applications build failures warnings/errors in Service Studio now have a direct link to error-specific documentation. (RDOIBT-794)

### Bug Fixing

- Fixed an issue, when clearing the name of a module, that caused the name to fallback to ‘eSpace’ instead of ‘Module’. (RMAC-10333)
- Fixed some issues when closing modules during its loading (RMAC-10334)
- Fixed an issue that would cause screens to appear blank when they were complex and had deep nested widgets. (RMAC-10365)
- Fixed a bug in which Service Studio occasionally crashed after double-clicking Screens, Flows, or Variables several times. (RMAC-10383)
- Fixed an issue with selection synchronisation with Properties editor that happened when the current object in edition was outside of the visible area of the App layer tabs (RMAC-10386)
- Fixed an issue that was causing Service Studio to stop responding when some crashes occur. (RMAC-10387)
- Fixed an issue that caused the Integration Studio registry to have the wrong version when installing Service Studio in the development environment. (RMAC-10391)
- Fixed an issue with columns width on the bottom pane. (RMAC-10398)
- Fixed an issue with images in the REST Consume dialog. (RMAC-10406)
- Fixed SAP dialog text and button labels. (RMAC-9791)
- Fixed a bug in which exporting definition files of SOAP services resulted in wrong output encoding. Now, original encoding of SOAP services is kept when exporting definition files. (RO11IT-51)

## Cross-platform Service Studio 11.53.20

Released on Oct 10, 2022

### New in Cross-platform Service Studio 11.53.20

- Now it's possible to use Cmd + Click in MacOS to navigate to an element in the Expression editor. (RDOIBT-772)

### Bug Fixing

- Fixed an issue, when clearing the name of a module, that caused the name to fallback to ‘eSpace’ instead of ‘Module’. (RMAC-10333)
- Fixed an issue that would cause screens to appear blank when they were complex and had deep nested widgets. (RMAC-10365)
- Fixed a bug in which Service Studio occasionally crashed after double-clicking Screens, Flows, or Variables several times. (RMAC-10383)
- Fixed an issue with selection synchronisation with Properties editor that happened when the current object in edition was outside of the visible area of the App layer tabs (RMAC-10386)
- Fixed an issue that was causing X-IDE to stop responding when some crashes occur. (RMAC-10387)
- Fixed an issue that caused the Integration Studio registry to have the wrong version when installing Service Studio in the development environment. (RMAC-10391)
- Fixed an issue that would cause screens to appear blank when they were complex and had deep nested widgets. (RPM-3050) Service Studio Interface

## Cross-platform Service Studio 11.53.19

Released on Oct 03, 2022

### New in Cross-platform Service Studio 11.53.19

- Now it's possible to use the ⇧⌘E keyboard shortcut in MacOS to Search Widgets or blocks in the toolbox. (RDOIBT-678)
- Now it's possible to use the ⇧⌘H keyboard shortcut in MacOS to Replace all text occurrences or element usages. (RDOIBT-685)
- Now it's possible to use the ⌘D keyboard shortcut in MacOS to open the Manage Dependencies dialog. (RDOIBT-713)
- Now it's possible to use ⇧⌘H keyboard shortcut in MacOS to Show/Hide a warning in the TrueChange (in Development tabs). (RDOIBT-720)
- Now it's possible to use ⇧⌘M keyboard shortcut in MacOS to Compare and Merge a module with the published version. (RDOIBT-727)
- Now it's possible to use ⇧⌘D keyboard shortcut in MacOS to show/hide development tabs (Errors/warnings, Debugger, etc). (RDOIBT-749)
- Now it's possible to use ⌘T keyboard shortcut in MacOS to show/hide the Widget tree. (RDOIBT-756)

### Bug Fixing

- Fixed a bug in which the Widgets tree stopped responding when the opened screen was renamed. (RMAC-10309)
- Fixed some inconsistencies in the SQL capitalization when converting an aggregate into an AdvancedSQL node. (RMAC-10329)
- You can now use Y and N keys as shortcuts in "IsAutoNumber" property of entities. (RMAC-10357)
- Fixed an issue when validating Javascript nodes ending with a single line comment. (RMAC-10362)
- Fixed an issue that was causing SS to stop responding when some crashes occur. (RMAC-10387)

## Cross-platform Service Studio 11.53.18

Released on Sep 26, 2022

### Bug Fixing

- Fixed an issue that caused ServiceStudio to freeze when resizing an empty form or list (RMAC-10336)
- Fixed the Refresh SQL node icon. (RMAC-9899)

## Cross-platform Service Studio 11.53.17

Released on Sep 19, 2022

### New in Cross-platform Service Studio 11.53.17

- You now have a frame to provide visual feedback that a block is being edited. (RDOIAT-523)
- It is now possible to select the operators "and", "or" and "not" from the autocomplete suggestions in expression editor. (RDOIBT-540)

### Bug Fixing

- Fixed an issue with Logic Assistant where a crash would occur after a long period of unavailability. (RAID-1662)
- Fixed "Open from Environment" and "Open other Version" dialogs to be resizable (RMAC-10085)
- Fixed an issue that caused wrong behavior when hovering a numeric or date attribute in the Edit Data view. (RMAC-10319)
- Fixed an issue that caused top menu icons to be shown as disabled when they were not. (RMAC-10327)
- Fixed some issues when rendering the tests' output data in the SQL editor. (RMAC-10339)
- Fixed an issue that caused Service Studio installer to ignore the `/D` parameter when executed via command line. (RMAC-10353)
- Styles properties will be correctly updated. (RPM-3004) Service Studio Windows and Editors

## Cross-platform Service Studio 11.53.16

Released on Sep 12, 2022

### Bug Fixing

- Fixed an issue that caused the "full-height" class not to work when editing blocks (RMAC-10075)
- Fixed an issue where the new modules' theme didn't receive the App's default color and the login screen's background image was wrongly initialized on Theme Editor. (RMAC-10140)
- Fixed an issue that caused the keyboard shortcut to Refresh Aggregate's data preview to not work as expected when selecting rows on preview data. (RMAC-10237)
- Fixed a crash in Service Studio when accessing invalid objects. (RMAC-10246)

## Cross-platform Service Studio 11.53.15

Released on Sep 06, 2022

### New in Cross-platform Service Studio 11.53.15

- It is now possible to interact with widget breadcrumbs using Double-click, Right-click and Drag and Drop. (RDOIAT-505)

### Bug Fixing

- Fixed and issue that caused widgets to always be pasted as the last child of the parent container, not respecting the caret position. (RMAC-10160)
- Fixed an issue that caused image previews to overlap other properties. (RMAC-10243)
- Fixed an issue that caused OSPTool to not be included during the Service Studio installation. (RMAC-10252)
- Fixed an issue that would block certain users (with Identity Service Integration) from login into the OS environments through Service Studio 11.53.13.61176. (RMAC-10291)
- Fixed an issue that caused a crash when consuming external databases. (RMAC-10307)
- Fixed an issue that caused users not being able select "Connect Anyway" when connecting to unsecure environments. (RMAC-10326)
- Fixed an issue that caused an arrow to be lost in a switch condition after moving a screen (RPM-2682) Service Studio Interface

## Cross-platform Service Studio 11.53.14

Released on Aug 29, 2022

### New in Cross-platform Service Studio 11.53.14

- It is now possible to resize the Debugger Entry Module drop-down by adjusting the Debugger splitter position. (RDOIAT-666)

### Bug Fixing

- The request body is now omitted from GET request tests when consuming REST APIs. (RMAC-10157)
- Fixed an issue that caused translations to be lost in merge operations. (RMAC-10229)
- Fixed an issue that would hang the merge editor after un-resolving a textual conflict. (RMAC-10256)

## Cross-platform Service Studio 11.53.13

Released on Aug 22, 2022

### New in Cross-platform Service Studio 11.53.13

- It is now possible to search for a specific shortcut in the keyboard shortcuts list (Help > Keyboard Shortcuts). (RDOIBT-817)

### Bug Fixing

- Fixed an issue with proxy authentication settings being ignored on requests made by some editors (RMAC-10056)
- Fixed and issue that caused caret miss-placement after paste operations. (RMAC-10109)
- Fixed an issue with breaklines being ignored causing losses of breaklines in text and malfunctioning of Paste in text elements with breaklines. (RMAC-10213)
- Fixed an issue that caused a slow response in properties pane when editing items with multiple properties. (RMAC-10234)
- Fixed an issue when opening OML directly from file explorer. (RMAC-9909)
- Fixed an issue that caused an arrow to be lost in a switch condition after moving a screen (RPM-2682) Service Studio Interface

## Cross-platform Service Studio 11.53.12

Released on Aug 16, 2022

### New in Cross-platform Service Studio 11.53.12

- It is now possible to do Find and Replace within the Expression Editor and the Advanced Query Editor. (RDOIBT-826)
- It is now possible to copy Service Studio version information from the "About Service Studio" dialog. (RDOIBT-827)
- All Server Actions created by Integration Builder will
  now also appear in the Logic Tab, under the Integrate With External System menu item. (RIMPT-2131)

### Bug Fixing

- Fix issues on undo after a merge operation (RMAC-10121)
- Fixed an issue that was causing repetition of the clipboard content when pasting in the Styles Classes input in the Styles tab (RMAC-10145)
- Fixed an issue that caused loss of some values of the dropdown widgets with structures when doing a copy/paste (RMAC-10222)

## Cross-platform Service Studio 11.53.11

Released on Aug 08, 2022

### New in Cross-platform Service Studio 11.53.11

- When naming an attribute of a Record data type, the data type is now automatically suggested, analogically to what happens in attributes of a Structure. (RDOIAT-375)
- Now the widgets' selection is recovered after undo and redo operations, as well as when opening a module. (RDOIBT-604)
- Reminder comments are now displayed in a different color. Inspired by [Hermínio Mira's idea](https://www.outsystems.com/ideas/1961/reminder-comments-with-a-different-color/). (RIMPT-2954)

### Bug Fixing

- Fixed an issue that caused the impossibility of copying Text Widgets when no selection on the text inside the widget was being done. (RMAC-10104)
- Fixed an issue that prevented the user to type some special characters. (RMAC-10114)
- Fixed indentation for properties in bold in the properties pane. (RMAC-10119)
- Fixed drop of files in Service Studio (RMAC-10127)
- Fixed an issue that caused pasting old texts from the clipboard when pasting over button widgets. (RMAC-10146)

## Cross-platform Service Studio 11.53.10

Released on Aug 01, 2022

### New in Cross-platform Service Studio 11.53.10

- It is now possible to change the app logo by clicking the current logo in the New Application dialog. (RIMPT-2778)
- View Data now shows the icon of the type of Entity being viewed. (RIMPT-2870)
- It is now possible to fix a new Entity error by right-clicking the message and choosing "Create new Entity Attribute". (RIMPT-2881)

### Bug Fixing

- Fixed an issue that caused the creation of the first module to open with a blank screen (RMAC-10012)
- Fixed an issue that caused icon errors when using some regional settings. (RMAC-10113)
- Fixed an issue that caused double click on elements to not work (RMAC-10136)
- Dark Theme Dialogs now have for prominent border (RMAC-8342)
- Fixed a performance issue in the SQL editor. (RMAC-9137)
- Fixed a crash in Merge when selecting to merge an attribute from a deleted entity. (RMAC-9564)
- Fixed a crash when refreshing a reference of a folder. (RMAC-9780)
- Fix label property of dropdown widget not being correctly set after copy/paste or drag/drop (RMAC-9944)
- Fixed a bug where ShiftInsert and ShiftDelete shortcutKeys, were causing double pasting/cutting the values on ServiceStudio editors. (RMAC-9961)
- Fixed an issue where right-clicking a true change message was mentioning another element. (RMAC-9965)
- Fixed an error that would cause the 'Edit Data' editor to go blank when modifying a dropdown value on an entity record. (RPM-2791)

## Cross-platform Service Studio 11.53.9

Released on Jul 25, 2022

### Bug Fixing

- Now it's possible to open the Forge tab when using an HTTP proxy with authentication. (RMAC-10057)
- The cursor is now placed in the correct position when starting to type in an empty container of a screen. (RMAC-9938)
- Fixed a crash on manage dependencies when closing it while having pending background tasks. (RMAC-9978)
- Fixed an issue that caused the keyboard shortcuts CTRL+O and SHIFT+CTRL+O to not work when used within a module context. (RMAC-9995)
- Fixed an issue in Manage Dependencies progress indicator preventing it to surpass 0% for several seconds. (RMAC-9996)
- Fixed the occasional blank rendering of the references list in Manage Dependencies after processing. (RMAC-9997)

## Cross-platform Service Studio 11.53.8

Released on Jul 18, 2022

### New in Cross-platform Service Studio 11.53.8

- It is now possible to resize properties pane labels and input fields. (RDOIBT-620)

### Bug Fixing

- Fixed an issue in the high code editors, in which the usage of the Shift+Enter shortcut would close those editors' dialogs. Also fixed the Ctrl+Enter shortcut usage on macOS for the same high code editors, not closing the dialogs anymore - on this Operative System the proper confirmation shortcut is ⌘+Enter. (RMAC-8502)
- The error messages that appear whenever the command of Scaffolding Screens from entities has a problem are now more specific for the different scenarios of errors. (RMAC-9786)
- Fixed a crash when closing manage dependencies while it is being loaded. (RMAC-9953)
- Fixed an issue that caused false positive warnings to be shown in JavaScript editor. (RMAC-9963)
- Fixed a crash in the Translations Editor when filtering translations. (RMAC-9977)
- Fixed an issue that caused the keyboard shortcuts CTRL+O and SHIFT+CTRL+O to not work when used within a module context. (RMAC-9995)

## Cross-platform Service Studio 11.53.7

Released on Jul 11, 2022

### New in Cross-platform Service Studio 11.53.7

- The SAP Connection parameters "Route" and "System ID" are no longer mandatory. (RDOIBT-641)

### Bug Fixing

- Fixed an issue that caused flow nodes to be deleted when using the Delete keyboard shortcut to delete breakpoints. (RMAC-9707)
- Fixed an issue with tabs navigation in Windows. (RMAC-9799)
- Fixed a crash when using the Refresh all open Consumers operation. (RMAC-9837)
- Fixed a crash when pasting a text widget using the shortcut (ctrl+v) inside of another text widget. (RMAC-9892)
- Fixed an issue that would cause a crash when manipulating widgets. (RMAC-9932)
- Fixed an issue on flow comments in which the text cursor would not be shown after clicking to edit the text. (RMAC-9935)
- Fixed an issue when previewing aggregates data in Service Studio that would display a 'No data' message when there was actually data. (RPM-2673)

## Cross-platform Service Studio 11.53.6

Released on Jul 04, 2022

### New in Cross-platform Service Studio 11.53.6

- It is now possible to check for service updates in SOAP Web Services. (R11DT-1259)
- Converting Text to an Expression now brings the text to the Expression's Value property. Inspired by [Hanno's idea](https://www.outsystems.com/ideas/6204/convert-text-to-expression-expression-default-value/). (RIMPT-2693)

### Bug Fixing

- Fixed an issue that would show a second login dialog when failing to connect to an environment. (RIMPT-2589)
- Fixed an issue that caused Service Studio to freeze after selecting Apply in the Manage Dependencies dialog while a publish operation was being performed. (RMAC-9830)
- Fixed an issue in flow editor in which it wasn't possible to drag multiple nodes. (RMAC-9913)
- Fixed an issue that caused References not to be updated on a specific edge case. (RPM-2650)

## Cross-platform Service Studio 11.53.5

Released on Jun 27, 2022

### New in Cross-platform Service Studio 11.53.5

- You can now use Y and N keys as shortcuts to select Yes or No in Yes/No properties. (RMAC-9826)

### Bug Fixing

- Fixed an issue that caused the text widget to crash in traditional web applications. (RMAC-9346)
- Fixed a crash in Manage Dependencies when clicking in Cancel multiple times in a row. (RMAC-9779)
- Solved a bug on Manage dependencies where some cached references would not be properly decorated. (RMAC-9784)
- Fixed crash when trying to drag a "Trigger event" element from the left pane (RMAC-9883)

## Cross-platform Service Studio 11.53.4

Released on Jun 23, 2022

### Bug Fixing

- Fixed an error on Compare&Merge dialog when trying to merge and cancel at the same time. (RMAC-9731)
- Fixed an issue in the JavaScript validation. (RMAC-9795)

## Cross-platform Service Studio 11.53.3

Released on Jun 13, 2022

### Bug Fixing

- Fix an issue on the UIEditor list widget where there were missing ancestors on ancestors stack (RMAC-9142)
- Fixes a bug with debugging mobile breakpoint not stopping in breakpoints. (RMAC-9677)
- Fixed concurrent merge operations. (RMAC-9735)
- Fixed an issue with links in comment nodes. (RMAC-9781)
- Fixed an issue that could lead to a conflicting version to overwrite the latest one without warning. (RMAC-9801)
- Fixed an issue that caused all Dialog windows to have the minimize button (RMAC-9805)
- Fixed an issue that caused the cursor to jump when editing names in the Properties panel. (RMAC-9813)
- Fixed a bug when importing WSDL (in the SOAP consume use case) from an URL and as a consequence the "Choose one Binding" window had no options available. (RPM-1297)

## Cross-platform Service Studio 11.53.2

Released on Jun 08, 2022

### Bug Fixing

- Fixed a bug when using the Export Definition Files command in consumed SOAP Web Services. (R11DT-1206)
- Fixed an issue when creating a node in the tree that would prevent it from being renamed immediately. (RMAC-9354)
- Fixed an issue that caused a crash when a record or a list literal expression changes with the expression editor still open. (RMAC-9687)
- Fixed some content not being rendered in Service Studio like the content of the Tabs pattern (RMAC-9691)
- Fix issue when publishing with broken references (RMAC-9702)
- Fixed an issue that could lead to a conflicting version to overwrite the latest one without warning. (RMAC-9801)
- Fixed an issue that would hide communication errors when fetching application updates from Forge. (RMAC-9811)

## Cross-platform Service Studio 11.53.1

Released on Jun 06, 2022

### Bug Fixing

- Fixed an issue where opening the Aggregates editor in a new window could cause Service Studio to crash. (RAID-1401)
- Fixed an issue when trying to Run and Debug in a Personal Area. (RMAC-9587)
- Fixes crash when navigating back to previously deleted application (RMAC-9662)
- Fix a concurrency issue when performing Extract To Action command (RMAC-9684)
- Enable Compare with published version command when opening a module from a saved file (RMAC-9700)
- Fix refresh/delete of references on Manage Dependencies when element is not selected (RMAC-9703)
- Fixed an issue where the Max. Length property of a Text Area was being cleared when moving the widget to a different location. (RMAC-9705)
- Fix an issue that was forcing SS to close after a specific crash (RMAC-9721)
- Fixes bug where Input Parameters of Referenced Web blocks were not visible. (RPM-2632)

## Cross-platform Service Studio 11.53.0

Released on May 30, 2022

### Bug Fixing

- Fixed an issue where opening the Aggregates editor in a new window could cause Service Studio to crash. (RAID-1401)
- Fix xss vulnerability on EULA resources (RMAC-9049)
- Improved the CTRL+Z experience to undo full words. (RMAC-9449)
- Improved the dropdown experience inside the properties panel. (RMAC-9591)
- Fix issue when connection to android devices is lost when debugging (RMAC-9595)
- Fixed a crash in Manage Dependencies when selecting different producer modules. (RMAC-9633)
- Fixed an issue when having multiple instances of Service Studio connected to different environments that caused some operations to execute on the incorrect environment. (RMAC-9657)
- Fixes crash when navigating back to previously deleted application (RMAC-9662)
- Improve performance of copy paste in Aggregates (RMAC-9668)
- Fix an issue with timeout exception and avoid unnecessary server connection in some occasions (RMAC-9670)
- Fixes a bug that removed the Service Studio stable from the menu shortcuts when uninstalling the Service Studio Beta (RMAC-9672)
- Fix a problem that make Service Studio unresponsive the first time its connect to an environment and try to create a new screen (RMAC-9676)
- Fix xss vulnerability on Smart Guidance services (RMAC-9681)
- Fix concurrency issues on some Manage Dependencies use cases (RMAC-9682)
- Fix issue that happens when closing dialogs in specific situations (RMAC-9688)

## Cross-platform Service Studio 11.52.7

Released on May 23, 2022

### Bug Fixing

- Improved the CTRL+Z experience to undo full words. (RMAC-9449)
- Improved the dropdown experience inside the properties panel. (RMAC-9591)
- Fixed a crash in Manage Dependencies when selecting different producer modules. (RMAC-9633)
- Fixed an issue when having multiple instances of Service Studio connected to different environments that caused some operations to execute on the incorrect environment. (RMAC-9657)
- Improve performance of copy paste in Aggregates (RMAC-9668)
- Fix an issue with timeout exception and avoid unnecessary server connection in some occasions (RMAC-9670)
- Fixes a bug that removed the Service Studio stable from the menu shortcuts when uninstalling the Service Studio Beta (RMAC-9672)
- Improve performance of copy paste operations in complex Aggregates (RPM-2544)
- Fixed a XSS vulnerability on EULA. CVSSv3.1 score 5.6 (Medium). (RPM-2337)

## Cross-platform Service Studio 11.52.6

Released on May 16, 2022

### Bug Fixing

- Fixed a crash when loading screen templates. (RMAC-9576)
- Fixed a crash when dragging a client action to a screen. (RMAC-9588)
- Fix an issue when navigating back/forward in the history that caused a crash in some situations (RMAC-9590)

## Cross-platform Service Studio 11.52.5

Released on May 09, 2022

### Bug Fixing

- Avoid crash opening Screen Template Dialog for first time without connection to an environment (RMAC-9580)
- Fixed an issue when having multiple instances of Service Studio connected to different environments that caused some operations to execute on the incorrect environment. (RMAC-9657)

## Cross-platform Service Studio 11.52.4

Released on Apr 29, 2022

### New in Cross-platform Service Studio 11.52.4

- Refresh ServiceStudio UI while a progress dialog is loading (RDOIAT-545)

### Bug Fixing

- Fixed an issue that was forcing Service Studio to not respect IPP UnProtected environment setting (RMAC-9422)
- Fixed Service Studio crash when applying changes to the References of a module (RMAC-9439)
- Fix an issue that could occur when closing a module tab while the flow suggestions popup was about to be shown. (RMAC-9528)
- Use Expression Editor for complex expressions referring Static Entities instead of the Record Picker (RMAC-9532)

## Cross-platform Service Studio 11.52.3

Released on Apr 21, 2022

### New in Cross-platform Service Studio 11.52.3

- It is now possible to open Aggregates and Edit Data in a separate window. This way, you can compare Aggregates and Entities while seeing your screens or logic flows. (RTAFA-449)

### Bug Fixing

- Improved Aggregate's data preview experience (RAID-1394)
- Fix a crash when trying to open multiple AddRemoveReferences dialogs at once (RMAC-9022)
- Fixed an error that occurred when spanning out a new Service Studio instance by dragging a module tab of a disconnected environment. (RMAC-9371)

## Cross-platform Service Studio 11.52.2

Released on Apr 06, 2022

### New in Cross-platform Service Studio 11.52.2

- You can now use SOAP Refresh option to quickly change the services consumed from a SOAP Web Service or modify the list of consumed methods. (RDOIBT-80)

### Bug Fixing

- Fix an issue that caused the Widget tree to immediately appear (in Windows OS only) when starting to drag elements from other right pane trees. (RMAC-8520)

## Cross-platform Service Studio 11.52.1

Released on Mar 22, 2022

### New in Cross-platform Service Studio 11.52.1

- Service Studio is not be able to connect to Project Neo anymore. Service Studio Project Neo should be used instead. (RDEV-3959)
- Improved the experience of using copy, paste, cut, and delete keyboard shortcuts when editing text in Service Studio. For more information about keyboard shortcuts, go to Help -> Keyboard Shortcuts in Service Studio. (RDOIBT-206)
- You can now use SOAP Refresh option to quickly change the services consumed from a SOAP Web Service or modify the list of consumed methods. (RDOIBT-80)
- Now on text widgets the UnDo and ReDo operations are done with text aggregation for more efficient execution. (RTAFB-5584)

### Bug Fixing

- Improved an error message by adding relevant information when an array lacks the items definition while importing a REST Web Service. (R11DT-382)
- Fixed an issue that caused the installation of a sample app to fail. (RIMPT-1653)
- Fix issue that prevents the iterator from being updated after typing inside a TextWidget (RMAC-8345)
- Solves a problem in a semaphore where some promises could hang forever. (RMAC-9258)
- Solves problem when the user starts typing in a container and the SS freezes (RMAC-9259)
- RichWidget Icon preview shows the icon selected. (RPM-2106)

## Cross-platform Service Studio 11.52.0

Released on Mar 18, 2022

### New in Cross-platform Service Studio 11.52.0

- It is now possible to export the definition files from a consumed SOAP Web Service. (R11DT-911)
- Service Studio is not be able to connect to Project Neo anymore. Service Studio Project Neo should be used instead. (RDEV-3959)
- Enabled zoom capabilities in logic flows and entities diagram. (RDOIAT-324)
- Improved overall memory consumption. (RDOIAT-474)
- Improved the experience of using copy, paste, cut, and delete keyboard shortcuts when editing text in Service Studio. For more information about keyboard shortcuts, go to Help -> Keyboard Shortcuts in Service Studio. (RDOIBT-206)
- Now on text widgets the UnDo and ReDo operations are done with text aggregation for more efficient execution. (RTAFB-5584)

### Bug Fixing

- Fixed an issue that gave an incorrect length attribute when importing a SOAP web service. (RPD-5047)
- Fix missing horizontal scroll bar on traditional web apps when no device is selected. (RPM-2045)
- Fixed an issue that prevented debugging from starting when connected with older Platform Server versions. (RPM-2198)

## Cross-platform Service Studio 11.51.9

Released on Mar 03, 2022

### New in Cross-platform Service Studio 11.51.9

- Users are now able to identify merge differences on screens & blocks through widgets visual hints/decorations. (RDOIAT-301)

### Bug Fixing

- Fixed an issue that gave an incorrect length attribute when importing a SOAP web service. (RPD-5047)

## Cross-platform Service Studio 11.51.8

Released on Feb 23, 2022

### New in Cross-platform Service Studio 11.51.8

- Now Table widgets can be collapsed using the display toggle button. (RTAFA-278)

### Bug Fixing

- Fix intermittent crash when opening Service Studio. (RMAC-9105)
- Fixed expression editor visual glitch when synchronizing with scope tree. (RMAC-9153)

## Cross-platform Service Studio 11.51.7

Released on Feb 15, 2022

### New in Cross-platform Service Studio 11.51.7

- It's now possible to use text shortcuts in Flow editor (Cut, Copy, Paste, Delete). (RDOIBT-213)
- It's now possible to use text shortcuts in right pane tree (Cut, Copy, Paste, Delete). (RDOIBT-220)
- Improved the design-time appearance of the List and Table widgets. The second and third iterator element now have reduced opacity to show you can't edit them. (RTAFA-276)
- Now List widgets can be collapsed using display toggle button. (RTAFA-279)

## Cross-platform Service Studio 11.51.6

Released on Feb 09, 2022

### New in Cross-platform Service Studio 11.51.6

- Now ListItem widgets can be collapsed using display toggle button. (RTAFA-272)
- Now If Widgets have a unique icon per toggle value to better distinguish which branch is visible (RTAFA-275)

### Bug Fixing

- Fixed an issue that caused manage dependencies stays loading indefinitely when Apply all option is chosen. (RDMST-894)
- . (RICT-4268)
- Fix issue that prevents the iterator from being updated after typing inside a TextWidget (RMAC-8345)

## Cross-platform Service Studio 11.51.5

Released on Feb 01, 2022

### New in Cross-platform Service Studio 11.51.5

- It is now possible to expose REST web services with the character "-" on the URL.
  Inspired by [João Marques' idea](https://www.outsystems.com/ideas/5205/allow-hyphen-in-url-path-of-an-exposed-api-web-method/). (R11DT-870)

### Bug Fixing

- Removed double error message when trying to set public blocks or screens to be reused in other modules, for Mobile Apps. (RMAC-9002)

## Cross-platform Service Studio 11.51.4

Released on Jan 21, 2022

### New in Cross-platform Service Studio 11.51.4

- It is now possible to search for toolbox nodes using the Intelligent Quick Search feature (in Logic Assistant). (RAID-931)

## Cross-platform Service Studio 11.51.3

Released on Jan 10, 2022

### New in Cross-platform Service Studio 11.51.3

- It is now possible to consume SOAP Web Services in your applications. (RDOIBT-194)

### Bug Fixing

- Fixed an issue that caused Service Studio to become unresponsive after closing Search In Other Modules window. (RMAC-8718)
- Fixed an issue that caused Service Studio to consider all possible dependencies invalid and the need of being republished when using manage dependencies. (RMAC-8722)

## Cross-platform Service Studio 11.51.2

Released on Dec 28, 2021

### Bug Fixing

- Fixed an issue that caused Service Studio to become unresponsive after closing Search In Other Modules window. (RMAC-8718)

## Cross-platform Service Studio 11.51.1

Released on Dec 21, 2021

### New in Cross-platform Service Studio 11.51.1

- Now it's possible to configure a new Database integration through the following shortcut: go to Data tab > right-click on Databases > select Integrate with External Databases (RDEPT-112)
- You can now evolve your traditional web applications using the added capabilities to customize widgets on web screens. (RTAFB-5483)

### Bug Fixing

- Fixed the lack of feedback on whether a widget can be dropped or not while dragging in Service Studio Hybrid. (RDOICT-81)
- Fix issue of window size being smaller than desired resulting in cropped content. (RMAC-8669)
- Fixed not being able to restore the Service Studio window in Windows after it was minimized to the Taskbar (RMAC-8719)
- Fixed an issue that caused Service Studio to consider all possible dependencies invalid and the need of being republished when using manage dependencies. (RMAC-8722)
- Fixed a crash in Service Studio while performing a merge that envolves screen variables used in screen actions (RMAC-8735)

- Fixed a security vulnerability in diff command. CVSSv3.0 score 5.8 (Medium) (RPM-686)

### Known Issues

- In macOS Catalina, Service Studio shows a red shadow when opening dialogs. The shadow disappears after some milliseconds and doesn't affect Service Studio functionality.

## Cross-platform Service Studio 11.51.0

Released on Dec 14, 2021

### New in Cross-platform Service Studio 11.51.0

- Features related to emails for Mobile and Reactive Web Apps are now generally available in Service Studio. You could use the features previously in technical the previews "Emails for Mobile and Reactive" and "Attachments in Mobile and Reactive emails". (RTAFA-77)

### Bug Fixing

- Fixed an issue that caused a communication error when publishing a cloned app. (RDEV-3878)
- Fixed the lack of feedback on whether a widget can be dropped or not while dragging in Service Studio Hybrid. (RDOICT-81)
- Fixed an issue that caused Service Studio to replace the current environment connection with a different environment when the connection to that different environment is finalized in another Service Studio instance.
  Fixed a crash when performing server operations while not connected to an environment. (RMAC-8544)
- Fixed an issue where the True Change panel would appear empty after opening an older version of a module. (RMAC-8617)
- Fixed an issue that caused the wrong feedback message to be displayed when removing unused references. (RMAC-8715)

## Cross-platform Service Studio 11.50.19

Released on Dec 03, 2021

### New in Cross-platform Service Studio 11.50.19

- Installing a template (sample app) just got simpler. No dependency dialog is shown during installation. (RDEPT-3)
- Ability to refresh existing REST Integrations, enabling additional productivity to users. (RDOIBT-83)
- The validation rule for a mobile App Identifier in Service Center is now aligned with iOS and Android app stores. The validation messages were also updated accordingly. (RMAC-7346)
- You can now use the grid columns to accurately resize the elements of a screen in a fixed or fluid layout. Instead of previously resizing without seeing parent's available space nor knowing the grid layout width, you now have a better idea of the available space in elements because the IDE UI shows the column number. This change makes the process of the UI design more efficient. (RTAFA-146)
- Now you can configure friendly URLs in your Reactive Web Apps. Go to Service Center > Administration > SEO URLs to set up the site rules and redirects. Configure the page rules in Service Studio, by setting Custom URLs to Yes in the Screen properties. (RTAFB-4453)

### Bug Fixing

- Fixed an issue when using the Delete shortcut on an "Unused Element" warning, which was deleting the selected element in the right pane tree instead of the "Unused Element". (RMAC-8054)
- Fix crash when creating a new Screen through a destination node in a Screen Action. (RMAC-8282)
- Fixed crash when opening "Manage Environments" from Login. (RMAC-8519)
- Fixed a crash when closing Service Studio while accessing closed dialogs. (RMAC-8545)

- Fixed a remote code execution vulnerability exploitable via phishing. CVSSv3.1 score 7.5 (High). (RPM-1054)

## Cross-platform Service Studio 11.50.18

Released on Nov 23, 2021

### New in Cross-platform Service Studio 11.50.18

- Ability to refresh existing REST Integrations, enabling additional productivity to users. (RDOIBT-83)
- Now it’s easier to find OutSystems UI components in Service Studio toolbox. (RIMPT-970)

### Bug Fixing

- Service Studio no longer crashes when, after changing a 'Run Client Actions's action, the 'Expand Element' of a list argument is clicked. (RDMST-812)
- Fixed the lack of feedback on whether a widget can be dropped or not while dragging in Service Studio. (RDOICT-81)

## Cross-platform Service Studio 11.50.17

Released on Nov 08, 2021

### New in Cross-platform Service Studio 11.50.17

- Added support for WebWidget.HeaderCell in Service Studio X-Platform. (RTAFB-5331)

## Cross-platform Service Studio 11.50.16

Released on Oct 28, 2021

This release of Service Studio focuses on internal improvements ― this will help our team improve Service Studio faster. Your work shouldn't be impacted by these changes.

## Cross-platform Service Studio 11.50.15

Released on Oct 26, 2021

### New in Cross-platform Service Studio 11.50.15

- It's now easier to select data for Table and List widgets. Click "Select Data" in the Source property dropdown to fetch and bind data from an entity in a single operation. (RIMPT-846)

### Bug Fixing

- Fixed an issue caused by the rendering of an HTML Element widget with invalid Tag property value. (RMAC-8197)

## Cross-platform Service Studio 11.50.14

Released on Oct 06, 2021

### New in Cross-platform Service Studio 11.50.14

- It's now easier to use data from your System of Records in your apps. In the "Logic" tab, open the context menu for "Integration with external systems" and select "New integration". (RIMPT-742)
- Improved the integration of REST APIs allowing users to select methods to be imported. (RMAC-6641)

### Bug Fixing

- Fixed a crash when trying to refresh dependencies on Manage Dependencies dialog under some circumstances (RDMST-760)
- Fixed an issue that causes the Manage Dependencies window to open twice when using shortcuts. (RICT-3568)
- Fixed a bug on Entity properties' dropdown that prevented the user from typing or deleting text. (RMAC-7728)
- Fixed a crash on aggregate when an entity attribute used in a group by year column is deleted. (RMAC-8113)

## Cross-platform Service Studio 11.50.13

Released on Sep 21, 2021

### New in Cross-platform Service Studio 11.50.13

- Soap Introspection testing is setup and will be triggered when prc-soap-introspection label is present on pull request. (R11DT-513)
- You can now use expressions to set titles of Screens. This lets you change the page title dynamically, and set unique values that show in the browser tabs, bookmarks, and results from the search engines. When using this feature, it is recomended that all developers in the same organization update Service Studio. (RTAF-5082)

### Bug Fixing

- Fixed an issue that caused the "Limit Exceeded" error to have an empty message. (RDEV-3585)
- Added support for opening the context menu with Ctrl+Left Click on Mac. (RMAC-6068)
- Right pane tree tabs tooltips now display the correct shortcut on macOS. (RMAC-7632)
- Added support for dragging text from other windows to the language editors. (RMAC-7727)
- Fixed an issue that, under certain conditions, kept the last SOAP expose item visible in the tree after being deleted, causing a crash if another deletion try occurred. (RMAC-7876)
- Editing complex screens is now faster. (RMAC-8024)

## Cross-platform Service Studio 11.50.12

Released on Sep 15, 2021

### Bug Fixing

- Now the Edit shortcuts are always applied to currently focused window in ServiceStudio on Mac (RICT-3706)
- Fixed an issue that was preventing from seeing if an element was created or deleted in a merge scenario. (RMAC-7624)
- Right pane tree tabs tooltips now display the correct shortcut on macOS. (RMAC-7632)
- Fixed the "Open in Browser" command so it opens page with a custom URL when the technical preview "SEO-friendly URLs for Reactive Web Apps" is on. (RTAF-5032)

## Cross-platform Service Studio 11.50.11

Released on Aug 16, 2021

### New in Cross-platform Service Studio 11.50.11

- Improved tooltip text on Publish button when with errors. (RDEV-3449)
- Now users have a link and dedicated FAQ session in case they have difficulties in the Sign in with email. (RDRGT-92)
- Support for new features in the email technical preview for Mobile and Reactive Web Apps, including attachments and new widgets. (RTAF-4812)

### Bug Fixing

- Fixed template cache concurrent access issue. (RIMPT-539)
- Improved the experience of reading and selecting text in the properties with syntax highlighting. (RMAC-4587)
- Fixed an issue that prevented the drag of the tutorial dialog in Windows. (RMAC-7406)

## Cross-platform Service Studio 11.50.10

Released on Aug 09, 2021

### Bug Fixing

- Fixed a bug causing the window to become maximized upon startup. Window state is now properly restored. (RICT-3776)
- Fixed a bug that allowed zooming in Service Studio using the trackpad pinch zoom. (RMAC-7183)
- Fix module freeze when trying to navigate from a warning message. (RMAC-7390)
- Avoid crash when DoubleClick aggregate filter. (RMAC-7408)

## Cross-platform Service Studio 11.50.9

Released on Jul 29, 2021

### New in Service Studio 11.50.9

- Use the new text editor when you need to CSS or JS snippets that includes the following improvements:
  - Autocomplete
  - Syntax highlighting
  - Find and replace
  - Line numbering
  - Compatibility with JavaScript ES6
- You can now choose between a dark and light theme.

### Known issues

- Certain UI editor interactions may cause a crash and freeze that module. Please include as much information as possible whenever you submit feedback.
- The Styles Sheet Editor button on the toolbar isn't present when selecting a widget.
- Mobile app generation not working for Platform Server versions below 11.8.0.
- Tooltips flicker in certain situations, you may encounter issues in styling, rendering or stealing focus.

### Features currently unavailable

There are some feature differences between this new version and your existing Service Studio.

- Developing Traditional Web apps isn't possible yet.
- The rendering of outlines that show up when you are dropping widgets into tight places isn't available yet. Hint: if you encounter issues, use the Widget Tree.
- In the UI main editor, the toggles for some widgets (for example, List or Table widgets) don't have the final experience.
- Context menus icons, display and styling are still under development.
- The following features of the flow editor for actions, processes, and UI flows aren't available yet:
  - Zoom.
  - Export to an Image.
- Configuring apps with multi-language isn't possible yet.
- Integrations: Consuming SOAP web services and SAP Remote Functions isn't supported.
- Interactive tutorials aren't available yet.

# Cross-platform Service Studio
