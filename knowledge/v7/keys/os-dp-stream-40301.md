---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/streaming_errors/os_dp_stream_40301/"}]
---

# OS-DP-STREAM-40301

<details>
<summary> **Streaming audit and observability data in ODC**</summary>

## Error message

`There was an authorization error when reaching the APM tool server. If the problem persists, contact OutSystems Support.`

## Cause

An authorization error occurred while connecting to the APM tool server.

## Impact

Unable to establish a connection with the destination server. Therefore, observability data isn't streamed to the destination/APM tool.

## Recommended action

* In the ODC Portal, review the APM server configuration details.
* Go to the APM tool and verify that the credentials provided have the correct permissions.

</details>

<details>
<summary> **Log streaming in O11**</summary>

## Error message

`There was an authorization error when reaching the APM tool server. If the problem persists, contact OutSystems Support.`

## Cause

An authorization error occurred while connecting to the APM tool server.

## Impact

Unable to establish a connection with the destination server. Therefore, logs are not streamed to the destination/APM tool.

## Recommended action

* In LifeTime, Click **Review destination information**, and on the Destination tool screen, review the APM server configuration.
* Go to the APM tool and verify that the credentials provided have the correct permissions.

</details>
