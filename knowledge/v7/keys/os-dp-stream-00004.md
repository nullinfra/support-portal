---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/streaming_errors/os_dp_stream_00004/"}]
---

# OS-DP-STREAM-00004

<details>
<summary> **Streaming audit and observability data in ODC**</summary>

## Error message

`The deadline exceeded before the operation could complete.`

## Cause

The error occurs when testing the connection and the destination server has responds with gRPC 4 (Deadline exceeded) error.

## Impact

Unable to establish a connection with the destination server. Therefore, observability data isn't streamed to the destination.

## Recommended action

Check if the destination or APM tool works correctly and re-establish the connection. If the problem persists, contact OutSystems Support.

</details>

<details>
<summary> **Log streaming in O11**</summary>

## Error message

`The deadline exceeded before the operation could complete.`

## Cause

The error occurs when testing the connection after [Configuring the log streaming service in LifeTime](https://www.outsystems.com/tk/redirect?g=172ac547-add4-4cc5-9adf-d72fbe379d35) or when checking Log Streaming health and the destination server responds with a gRPC 4 (Deadline exceeded) error.

## Impact

Unable to establish a connection with the destination server. Therefore, logs aren't streamed to the destination.

## Recommended action

Check if the destination or APM tool works correctly and re-establish the connection. If the problem persists, contact OutSystems Support.

</details>
