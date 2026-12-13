---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/integration_studio_warnings/unexpected_resource_warning/"}]
---

# Unexpected Resource Warning

Message
: `The Resource <file> should not be included in the Extension.`

Cause
: Issued when you [add a resource](resource-define.md) that starts with `OutSystemsHubEdition`, which is a reserved prefix.

Recommendation
: Rename the resource filename, excluding the reserved prefix.

---

Message
: `The Resource <file> has a reserved file name and therefore its Deploy Action will be ignored.`

Cause
: Issued when you verify an extension that has a resource whose filename is a reserved filename, for example, `compressor` and `web.config`.

Recommendation
: Rename the resource filename.
