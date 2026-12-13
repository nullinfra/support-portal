---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/streaming_errors/os_dp_stream_40101/"}]
---

# OS-DP-STREAM-40101

<details>
<summary> **Streaming audit and observability data in ODC**</summary>

## Error message

`There was an authentication error when reaching the APM tool server. If the problem persists, contact OutSystems Support.`

## Cause

An authentication error occurred while connecting to the APM tool server.

## Impact

Unable to establish a connection with the destination server. Therefore, observability data isn't streamed to the destination/APM tool.

## Recommended action

In the ODC Portal, review the APM server configuration details. Authentication credentials or endpoint URL or both may be incorrect.configuration.
</details>

<details>
<summary> **Log streaming in O11**</summary>

## Error message

`There was an authentication error when reaching the APM tool server. If the problem persists, contact OutSystems Support.`

## Cause

An authentication error occurred while connecting to the APM tool server.

## Impact

Unable to establish a connection with the destination server. Therefore, logs are not streamed to the destination/APM tool.

## Recommended action

In LifeTime, click **Review destination information**, and on the **Destination tool** screen, review the APM server configuration. Authentication credentials or endpoint URL or both may be incorrect.

</details>
