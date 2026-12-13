---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/streaming_errors/os_dp_stream_50001/"}]
---

# OS-DP-STREAM-50001

<details>
<summary> **Streaming audit and observability data in ODC**</summary>

## Error message

`There was a 'not implemented' response from your destination server.`

## Cause

The destination server responded with an **HTTP 501** error.

## Impact

Unable to establish a connection with the destination server. Therefore, observability data isn't streamed to the destination or APM tool.

## Recommended action

In ODC Portal, review the destination server configuration. Check that the destination and APM tool works correctly and re-establish the connection. If the problem persists, contact OutSystems Support.

</details>

<details>
<summary> **Log streaming in O11**</summary>

## Error message

`There was a 'not implemented' response from your destination server.`

## Cause

The destination server responded with an **HTTP 501** error.

## Impact

Unable to establish a connection with the destination server. Therefore, logs aren't streamed to the destination or APM tool.

## Recommended action

[In LifeTime Log Streaming](https://www.outsystems.com/tk/redirect?g=172ac547-add4-4cc5-9adf-d72fbe379d35), review the destination server configuration. Check that the destination and APM tool works correctly and re-establish the connection. If the problem persists, contact OutSystems Support.

</details>
