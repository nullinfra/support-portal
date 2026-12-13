---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/extending_o11_with_odc/data_interoperability/troubleshooting_data_interoperability_issues/"}]
---

# Troubleshooting data interoperability issues

This page describes some common issues you may encounter when using data interoperability between ODC and O11, and how to solve them.

## Missing prerequisites in OutSystems 11 database connection {#missing-prerequisites}

You get the error **Missing prerequisites** when opening the details of an OutSystems 11 connection in **ODC Portal > INTEGRATE > Connections**.

This can happen in the following situations:

* The setup of your OutSystems 11 infrastructure is not supported for data interoperability.

* The version of LifeTime or Platform Server in your O11 environments is not supported for data interoperability.

* The connection from ODC to your O11 infrastructure is not correctly configured.

### Recommended action

Make sure:

* Your O11 infrastructure follow the [prerequisites for data interoperability](data-interop.md#prerequisites).

* The connection from your ODC organization to the O11 infrastructure is correctly configured. Refer to [Connect ODC to your O11 infrastructure](connect-o11-infrastructure.md) for further details.

## Connection in Failed state after token rotation

In **ODC Portal > INTEGRATE > Connections**, an O11 connection shows the **Error connecting** status after the connection token has been rotated in O11 LifeTime.

This happens when ODC does not automatically detect the rotated token.

### Recommended action

1. In **ODC Portal**, go to **INTEGRATE > Connections**.
1. On the failed connection, open the ellipsis menu (**...**) and select **Retry Connection**.

If the connection remains in the **Failed** state, ask the O11 LifeTime administrator to rotate the Private Gateway token again, then repeat the **Retry Connection** step.

## Error exposing entities in LifeTime

You get the error **Platform server version requirement** when accessing **Applications > Expose Entities** in the O11 LifeTime console.

This happens because the Platform Server version of your O11 environments is not supported for data interoperability.

### Recommended action

To start [exposing your O11 entities to ODC](expose-entities.md), make sure the Platform Server version of your O11 environments is **11.41.0 or later**. See the [prerequisites for data interoperability](data-interop.md#prerequisites) for further details.

## Expose entities screen showing only the baseline environment

When accessing **Applications > Expose Entities** in the O11 LifeTime console, you see the [baseline environment](expose-entities.md#configure-baseline) but the remaining environments of the pipeline are missing.

This happens because the Platform Server version of the remaining O11 environments in your pipeline is not supported for data interoperability.

### Recommended action

Make sure the Platform Server version of all your O11 environments is **11.41.0 or later**. See the [prerequisites for data interoperability](data-interop.md#prerequisites) for further details.
