---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/extending_o11_with_odc/interoperability_version_requirements/"}]
---

# Interoperability version requirements

Before you set up O11 and ODC interoperability, make sure your O11 infrastructure and development tools meet the minimum version requirements for the capabilities you want to use.

## O11-ODC connectivity {#connectivity}

The following table lists the minimum **LifeTime** version required to connect your ODC organization to an O11 infrastructure:

| Capability | Minimum LifeTime |
| --- | --- |
| Connect ODC organization to O11 infrastructure | 11.29.0 **\*** |

**\*** **LifeTime 11.29.0** ensures connectivity through a LifeTime service account bound to your ODC organization. If you have a previous version of LifeTime, existing LifeTime service account access tokens continue to work until they expire. After that, you need to create a new service account access token for O11-ODC interoperability that is bound to your ODC organization.

Creating or generating a new LifeTime service account access token for O11-ODC interoperability requires LifeTime 11.29.0 or later.

After upgrading LifeTime to 11.29.0 or later, update your integration to use service accounts created with the new version. For the updated steps, refer to [Connect ODC to your O11 infrastructure](connect-o11-infrastructure.md).

## Data interoperability {#data-interop}

The following table lists the minimum **Platform Server** and **LifeTime** versions required for each data interoperability capability:

| Capability | Minimum Platform Server | Minimum LifeTime |
| --- | --- | --- |
| - ODC read/write O11 data for SQL Server
- ODC read O11 data for Oracle
- Support for O11 infrastructures with additional pipelines | 11.40.0 | 11.29.0 **\*** |
| - ODC write O11 data for Oracle
- User and Tenant system entities exposed to ODC
- Support for multiple O11 infrastructures | 11.41.0 | 11.29.0 **\*** |
| - Support for O11 environments with [multiple database catalogs and schemas](https://www.outsystems.com/tk/redirect?g=1c742c8a-449c-4828-865b-7295d2f90527) | 11.44.0 | 11.29.0 **\*** |

**\*** See the requirements for [O11-ODC connectivity](#connectivity).

Version requirements are only part of the setup. For the full list of data interoperability prerequisites, including network and other infrastructure requirements, refer to [data interoperability prerequisites](data-interop.md#prerequisites).

### Incremental Platform Server updates

You can update the **Platform Server** version of your O11 environments incrementally:

* Update your [O11 baseline environment](expose-entities.md#configure-baseline) first, so you can expose O11 entities in that environment and import them from ODC. This enables you to start developing in ODC.

* Then, update the remaining O11 environments (for example, QA or Production) when you need to [promote the exposed entities](expose-entities.md#promote) to those environments.

## Logic interoperability {#logic-interop}

The following table lists the minimum **Platform Server** and **LifeTime** versions required for logic interoperability:

| Capability | Minimum Platform Server | Minimum LifeTime |
| --- | --- | --- |
| Logic interoperability | 11.41.0 | - |
| Consume O11 logic in ODC apps through secure private connection | 11.41.0 | 11.29.0 |

Your development teams also need the following tool versions:

* **Service Studio 11.55.59.64640** or later
* **ODC Studio 1.6.21 (Build 9475)** or later

## User interoperability {#user-interop}

The following table lists the minimum **Platform Server** version required for user interoperability with O11 built-in authentication:

| Capability | Minimum Platform Server |
| --- | --- |
| User interoperability with O11 built-in authentication | 11.27.0 |

User interoperability with **O11 external authentication** doesn't require any specific version of OutSystems components.
