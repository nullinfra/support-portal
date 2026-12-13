---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/integration_with_external_systems/rest_apis/exposed_rest_api/supported_media_types_in_rest_api_requests/"}]
---

# Supported media types in REST API requests

OutSystems supports many media types in the Content-Type header of REST API requests. However, depending on the input parameter's data type, the following rules apply:

| Input Parameter Data Type | Accepted Request Media Type |
| --- | --- |
| Record, List | application/json |
| [Basic Data Types](../data/available-data-types.md#basic-data-types) | text/&lt;any_subtype&gt;
application/json
application/x-www-form-urlencoded |
| Binary | any |

If you send a request with a Content-Type header that the method doesn't support, you receive a response with status code 415. Additionally, you get the following error message in the response body:

```javascript
{
    "Errors": [
        "The request entity's media type 'text/plain' is not supported for this resource."
    ],
    "StatusCode": 415
}
```

## Default encoding when exposing REST APIs

When exposing REST APIs, the default character decoding behavior depends on the content type:

* Text-based content (text/plain, text/html): Decoded using ISO-8859-1 by default, unless charset=utf-8 is specified in the request header.
* JSON (application/json): Always decoded using UTF-8, regardless of charset specification.
* Query and Path Parameters: Always decoded using UTF-8 URL-encoding rules.

All responses from OutSystems REST services are UTF-8 encoded, regardless of input encoding.
