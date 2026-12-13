---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/outsystems_language_and_elements/built_in_functions/roles/"}]
---

# Roles

## CheckEndUserRole

Returns True when the logged in end-user has the specific role. The function allows you to check for any public role whether local or consumed from another app.

Available in:

* Server action
* Service action

### Input

RoleId
: Type: Role Identifier. Mandatory.
The identifier of the role to be checked.

### Output

Type: Boolean

### Example

```
HumanActivityInstance.AssignedUserId = GetUserId() or CheckEndUserRole(HumanActivityRole.RoleId)
```

## GetUserId

Returns the identifier of the user that is currently authenticated with the server or 'NullIdentifier()' if the user is not authenticated.

Available in:

Server action
Service action
Database aggregate

## Output

Type: UserId
