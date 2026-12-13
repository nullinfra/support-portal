---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/streaming_errors/os_dp_stream_50002/"}]
---

# OS-DP-STREAM-50002

<details>
<summary> **Streaming audit and observability data in ODC**</summary>

## Error message

`There was an internal or gateway communication error reported by the destination APM tool. If the problem persists, contact OutSystems Support.`

## Cause

An internal or gateway communication error occurred while connecting to the APM tool server.

## Impact

Unable to connect to the destination server due to internal or gateway communication error. Therefore, observability data isn't streamed to the APM tool.

## Recommended action

The destination server has responded with an **HTTP 502** error. Therefore, check that the APM tool works correctly and re-establish the connection.

</details>

<details>
<summary> **Log streaming in O11**</summary>

## Error message

`There was an internal or gateway communication error reported by the destination APM tool. If the problem persists, contact OutSystems Support.`

## Cause

An internal or gateway communication error occurred while connecting to the APM tool server.

## Impact

Unable to connect to the destination server due to internal or gateway communication error. Therefore, logs are not streamed to the APM tool.

## Recommended action

The destination server has responded with an **HTTP 502** error. Therefore, check that the APM tool works correctly and re-establish the connection.

</details>
