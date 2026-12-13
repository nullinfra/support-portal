---
type: Release Note
sources: [{resource: "https://success.outsystems.com/support/release_notes/outsystems_developer_cloud_releases/outsystems_developer_cloud/"}]
---

# OutSystems Developer Cloud

## OutSystems Developer Cloud 2023-03-09

Released on Mar 09, 2023

### Bug Fixing

- Traces - Fixed an issue that caused the Span's logs to disappear when the option "Show all" was clicked on the Trace detail screen. (RDLOT-1644)
- Traces - Fixed an issue that led the Trace detail page to not load the information when the page was opened in a new tab. (RDLOT-1649)

## OutSystems Developer Cloud 2023-03-02

Released on Mar 02, 2023

### New

- When reporting an issue, you now have the option to select the default timezone for your organization for follow up from Support (RDCCP-337)
- It is now possible to manage the contacts that should be included by email of an existing support case. (RDCCP-373)
- When reporting an issue now it’s possible to specify the steps to replicate, separated from the issue description. (RDCCP-376)
- Apps - Now it’s possible to delete apps deployed in non-production stages. Deleting the app is still not possible if the app is deployed in production. (RDLOT-1657)

### Bug Fixing

- Apps - Fixed an issue that wouldn’t redirect the user to the login page when accessing the Mobile distribution screen without an active login session. (RDLOT-1640)

## OutSystems Developer Cloud 2023-02-17

Released on Feb 17, 2023

### New

- Monitoring - Added icons on the elements filter on the Traces page. (RDLOT-1503)
- Monitoring - The trace detail page now supports displaying traces with a higher amount of spans. (RDLOT-1610)
- From now on, when managing Secure Gateways in the ODC Portal, we will only provide you with the authentication token when it is generated. This happens when you activate a Secure Gateway for the first time ever, or when you renew the token. When the token is generated, you will be informed to copy the token and store it somewhere secure, so you don’t lose it. (RPOR-13372)

### Bug Fixing

- Monitoring - The time in the Related logs table is now presented in the client timezone, both in the Log and Trace detail pages. (RDLOT-1616)
- ODC Portal Organization roles enabled pagination on the list page. Now, it contains 20 organization roles per page and will help to view the information better. (RDPP-1078)

## OutSystems Developer Cloud 2023-02-16

Released on Feb 16, 2023

### New

- Apps - New experience when editing configurations on the App detail page. The configuration details are now presented on a new page instead of in a sidebar. (RDLOT-1349)
- ODC Portal Identity Provides have an improved experience to better guide the creation of a new External Provider (OpenId or Social Login) and an improved structured way to see the Redirect URLs highlighting the ones that are assigned. The built-in provider is now branded as OutSystems Developer Cloud built-in. (RDPP-1015)

# OutSystems Developer Cloud

## OutSystems Developer Cloud 2023-02-04

Released on Feb 04, 2023

- This release of the OutSystems Developer Cloud focuses on internal improvements. Your work shouldn't be impacted by these changes.

## OutSystems Developer Cloud 2023-02-03

Released on Feb 03, 2023

### New

- Apps - Improved the Apps list performance when loading the page after 5 minutes of inactivity. This improvement will be more noticeable on APAC region, where it was taking longer to load. (RDPP-1067)
- ODC Portal users can now use Apple IdP accelerator to configure a new external IdP. This accelerator requires Client ID (Identifier), Key ID, Team ID and the Client secret (Secret .p8) and can be quickly used to set up this new provider. (RDPP-975)

## OutSystems Developer Cloud 2023-01-31

Released on Jan 31, 2023

### Bug Fixing

- Apps - Removed the 'Open in ODC Studio' option from extension libraries. (RDLOT-1479)
- Apps - Added an informative text on App detail configurations, explaining that the timer schedule is presented in UTC time. (RDLOT-1523)
- Apps - The 'Delete' feature is now also available for non-deployed apps. (RDLOT-1564)
- Apps - The App Identifier validation for Android was reviewed and it no longer allows the underscore character, which was generating some issues on the mobile package creation. (RDLOT-1591)

## OutSystems Developer Cloud 2023-01-24

Released on Jan 24, 2023

### Bug Fixing

- Fixed GetRequestURL action returning different values when the request was made during a debug session (RTAFB-6318)

## OutSystems Developer Cloud 2023-01-20

Released on Jan 20, 2023

### New

- Monitoring - Added missing elements to the Element filter on the Traces page, namely 'Entity Action', 'Server Action', and 'Consumed REST API'. (RDLOT-1463)
- ODC Portal user can now have the user photo that is sent by default in the picture claim when integrated with external IdPs. The ODC User with Manage organization roles can change the mapping from picture to another alternative mapping inside the External IdP configuration screen. The picture is now available in the ODC profile and user list, and will be soon available in the Apps as well. (RDPP-818)

### Bug Fixing

- Monitoring - Fixed the User filter behavior on the Traces and Logs pages, which was breaking on smaller screen resolutions. (RDLOT-1487)
- Monitoring - Improved the 'Show more' behavior on the Span details section under the Trace detail page, which sometimes was appearing even when there was no more information to show. (RDLOT-1496)

## OutSystems Developer Cloud 2023-01-13

Released on Jan 13, 2023

### New

- Forge governance and user experience improvements:
  - Forge - Users without an Install & Update permissions don’t have the Install button available.
  - Forge - Users without an Submission permissions cannot start the submit process nor can edit assets submitted by others from their Organization.
  - Forge - Redesign of the asset detail page, to allow a better experience when using smaller screen resolutions.(RDFNO-132)
- Improvements in the Forge Submit experience:
  - Forge - It’s now possible to submit the last versioned App revision while new revisions are being created in ODC Studio.
  - Forge - New pop-up when dependencies are missing in Forge, detailing the status of each asset.
  - Forge - New option to add links in the detailed description, Limitations, and Documentation.
  - Forge - New Image uploader component, consistent inside ODC Portal.(RMKPT-2218)

### Bug Fixing

- Forge - Fixed an issue that was not allowing the users to see the assets listed in both tabs of the My Assets page in Forge. (RMKPT-2188)

## OutSystems Developer Cloud 2023-01-05

Released on Jan 05, 2023

### Bug Fixing

- Fixed an issue where the user could be blocked during the impact analysis step in the deployment of a mobile app due to permission configurations. (RDEL-1171)
- Monitoring - Fixed an issue that was throwing an error message when the previous time range selected had an invalid search period (i.e. start date was prior to 30 days, and the selected period exceeded the 14 days). (RDLOT-1488)

## OutSystems Developer Cloud 2022-12-23

Released on Dec 23, 2022

### General Availability
