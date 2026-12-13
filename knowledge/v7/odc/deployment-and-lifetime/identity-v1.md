---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_apis/api_references/user_and_access_management_api/"}]
---

# User and Access Management API

<rapi-doc spec-url = 'resources/user-access-management-api-v1.json' theme = 'light' nav-bg-color = '#fff' show-header = 'false' show-info = 'true' allow-authentication ='false' allow-server-selection = 'true' default-api-server = 'https://{odc-portal-domain}/api/identity/v1' allow-api-list-style-selection ='false' render-style = 'view' layout = 'column' show-method-in-nav-bar = 'as-plain-text' use-path-in-nav-bar = 'true' allow-spec-file-download = 'true' show-side-nav = 'true' allow-try='false' regular-font = 'NotoSans' primary-color = '#242320' bg-color = '#fff' text-color = '#4D4D49' mono-font = 'monospace' allow-schema-description-expand-toggle = 'false' schema-style = 'tree' schema-description-expanded = 'true' default-schema-tab = 'schema'>

When you use POST, PUT, or PATCH APIs in ODC Studio, you must:

- Set the **Send Default Value** to **Yes** for all the request fields in the API.
- Send data for all the fields in the request body and not only for the fields that you want to update. For example, if you use `PATCH /users/{key}` API in ODC Studio to update the name of a specific user, you must also send the relevant data for both `photoUrl` and `isActive`.

</rapi-doc>
