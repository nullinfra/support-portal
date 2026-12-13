---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_fltr_0010/"}]
---

# OS-PLUG-FLTR-0010

## Error message

HTTP error: `RESPONSE_CODE` - `MESSAGE`

## Platform

iOS, Android, and PWA

## Cause

The remote server returned an HTTP error status code (non-2xx, except 304 which is handled separately). Common causes include authentication failures (401 Unauthorized, 403 Forbidden), resource not found (404 Not Found), or server-side errors (5xx).

## Impact

The file transfer operation fails. The file won't be uploaded or downloaded.

## Recommended action

Review the HTTP status code and error message returned in the error object. Common fixes include:

* **401 / 403**: Verify authentication credentials and that the user has permission to access the resource.
* **404**: Check that the target URL exists and is correct.
* **5xx**: Contact the server administrator, as the issue is on the server side.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FLTR-0010).
