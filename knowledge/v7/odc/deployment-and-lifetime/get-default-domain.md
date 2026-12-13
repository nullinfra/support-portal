---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/outsystems_language_and_elements/system_actions/getdefaultdomain_server_action/"}]
---

# GetDefaultDomain server action

Returns the domain set as default in the stage where this app is running.

## Output

**DefaultDomain**; data type **Text**

If no custom domain is set as default, the built-in domain is returned.

## Examples

```
GetDefaultDomain() = "example.com"
```
