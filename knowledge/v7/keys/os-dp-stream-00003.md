---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/streaming_errors/os_dp_stream_00003/"}]
---

# OS-DP-STREAM-00003

<details>
<summary> **Streaming audit and observability data in ODC**</summary>

## Error message

`The client specified an invalid argument. Please review the connection.`

## Cause

The error occurs when testing the connection and the destination server responds with gRPC 3 (Invalid argument) error.

## Impact

Unable to establish a connection with the destination server. Therefore, observability data isn't streamed to the destination.

## Recommended action

In the ODC Portal, review the destination server configuration. The authentication credentials, endpoint URL, or both, may be incorrect. If the problem persists, contact OutSystems Support.

</details>

<details>
<summary> **Log streaming in O11**</summary>

## Error message

`The client specified an invalid argument. Please review the connection.`

## Cause

The error occurs when testing the connection after [Configuring the log streaming service in LifeTime](https://www.outsystems.com/tk/redirect?g=172ac547-add4-4cc5-9adf-d72fbe379d35) or when checking Log Streaming health and the destination server responds with a gRPC 3 (Invalid argument) error.

## Impact

Unable to establish a connection with the destination server. Therefore, logs aren't streamed to the destination.

## Recommended action

In LifeTime Log Streaming, review the destination server configuration. The authentication credentials, endpoint URL, or both, may be incorrect. If the problem persists, contact OutSystems Support.

</details>
