---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/streaming_errors/os_dp_stream_00001/"}]
---

# OS-DP-STREAM-00001

<details>
<summary> **Streaming audit and observability data in ODC**</summary>

## Error message

`The operation was cancelled.`

## Cause

The error occurs when testing the connection, and the destination server canceled responds with a gRPC 1 (Cancelled) error.

## Impact

Unable to establish a connection with the destination server, therefore observability data isn't streamed to the destination.

## Recommended action

Check if the destination works correctly and re-establish the connection.

</details>

<details>
<summary> **Log streaming in O11**</summary>

## Error message

`The operation was cancelled.`

## Cause

The error occurs when testing the connection after [Configuring the log streaming service in LifeTime](https://www.outsystems.com/tk/redirect?g=172ac547-add4-4cc5-9adf-d72fbe379d35) and the destination server responds with a gRPC 1 (Cancelled) error.

## Impact

Unable to establish a connection with the destination server, therefore, logs aren't streamed to the destination.

## Recommended action

Check if the destination works correctly and re-establish the connection.

</details>
