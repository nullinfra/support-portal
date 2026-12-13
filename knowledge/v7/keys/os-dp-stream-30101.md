---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/streaming_errors/os_dp_stream_30101/"}]
---

# OS-DP-STREAM-30101

<details>
<summary> **Streaming audit and observability data in ODC**</summary>

## Error message

`There was a 'moved permanently' response from your destination server.`

## Cause

The server has moved resources to a different destination and is responding with HTTP 301 `moved permanently` redirection status code.

## Impact

Unable to establish a connection with the destination server. Therefore, observability data isn't streamed to the destination or APM tool.

## Recommended action

Check the new location to be used as the endpoint URL. In the ODC Portal, review the destination information, and update the endpoint URL.

</details>

<details>
<summary> **Log streaming in O11**</summary>

## Error message

`There was a 'moved permanently' response from your destination server.`

## Cause

The server has moved resources to a different destination and is responding with HTTP 301 `moved permanently` redirection status code.

## Impact

Unable to establish a connection with the destination server. Therefore, logs aren't streamed to the destination or APM tool.

## Recommended action

Check the new location to be used as the endpoint URL. In LifeTime, click Review destination information, and on the Destination tool screen, update the endpoint URL.

</details>
