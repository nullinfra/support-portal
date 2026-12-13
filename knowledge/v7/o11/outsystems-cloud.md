---
type: Navigation
---

# OutSystems Cloud
See also: [Runtime, monitoring and performance](runtime-and-performance.md), [Self-managed infrastructure](self-managed-infrastructure.md), [Licensing](licensing.md)

## Setting up your OutSystems environment
- fx [Cannot reach apps on my personal environment](outsystems-cloud/cant-reach-apps.md): Wake sleeping PE
- fx [Change OutSystems platform logging levels - OSTrace](outsystems-cloud/change-logging-levels.md): Increase O11 app logs; O11 service log levels
- fx [Environment Health shows a Deployment controller twice](outsystems-cloud/env-deploy-controller-twice.md): Fix controller duplication
- fx [Error messages while connecting to your personal environment](outsystems-cloud/connect-email-pe.md): Recover PE access; Set up PE access
- fx [Known issue after update to 11.10.2 - value cannot be null error installing Service Center](outsystems-cloud/ki-11_10-site-properties.md): Fix site property upgrade
- fx [Known issue in 11.10.0 - possible downtime after running Configuration Tool](outsystems-cloud/ki-11_10-downtime-ct.md): Fix CT symlink downtime
- fx [Manage the database space of your personal environment](outsystems-cloud/manage-database-space.md): PE database space
- fx [Oracle Data Provider for .NET driver issues](outsystems-cloud/oracle-odp-net-issues.md): Fix ODP.NET conflict
- fx [Personal Environment unavailable - HTTP 503](outsystems-cloud/service-unavailable-503.md): PE 503 recovery
- fx [Restart services on OutSystems Cloud](outsystems-cloud/restart-cloud.md): Restart cloud services
- fx [Server.API and Server.Identity fail to initialize after upgrading to Platform Server 11.12.2 or later](outsystems-cloud/dot-net-core-3-1.md): Fix .NET Core upgrade
- fx [Service permissions error when installing or upgrading to Platform Server 11.12.0 or later](outsystems-cloud/service-permissions-change.md): Fix service permissions
- fx [There was an error contacting outsystemscloud.com - Host not found](outsystems-cloud/error-host-not-found.md): Recover PE access
- fx [Unable to create a new app due to 401 error or missing templates](outsystems-cloud/error-401.md): Fix IIS Basic Auth 401; Fix proxy auth 401
- hw [Additional configurations for OutSystems on Microsoft Azure](outsystems-cloud/additional-configurations.md): Finish Azure setup; Use jump server
- hw [Configure a SOAP Web Service at Runtime](outsystems-cloud/configure-runtime.md): Apply runtime settings
- hw [Configure application settings after deployment](outsystems-cloud/configure-application-settings-after-deployment.md): Configure application settings
- hw [Configure site properties during deployment](outsystems-cloud/tp-configure-site-properties-during-deploy.md)
- hw [How to configure a HTTP proxy server in Service Studio](outsystems-cloud/configure-http-proxy.md): Configure HTTP proxy
- hw [Install OutSystems Trial on Azure](outsystems-cloud/azure-trial.md): Install Azure trial
- hw [Log Service Cleanup](outsystems-cloud/log-service-clean.md): Remove Log Service
- hw [Set up OutSystems on Microsoft Azure](outsystems-cloud/set-up-platform.md): Azure environment setup; Finish Azure setup
- hw [Site property](outsystems-cloud/class-site-property.md): Site properties
- hw [Upgrade a personal environment to the latest version](outsystems-cloud/upgrade-latest-version.md): Cancel scheduled PE upgrade; Schedule PE upgrade
- hw [Use Site Properties to Configure Behaviors at Runtime](outsystems-cloud/site.md): Site properties
- ab [Applying Configurations in Service Center](outsystems-cloud/apply-configurations.md): Apply runtime settings; Configure application settings; Republish compile-time changes
- ab [Asynchronous Logging API](outsystems-cloud/asynchronous-logging-api.final.md): O11 asynchronous log writing
- ab [Avoid site property updates](outsystems-cloud/avoid-site-property-updates.md): Site property updates
- ab [Configure your OutSystems environment](outsystems-cloud/environment-config.md): Configure debug mode; Configure environment purpose
- ab [Keep OutSystems log data in a separate database](outsystems-cloud/intro--product-logging-db.md): O11 separate log database
- ab [Log data reference](outsystems-cloud/reference.md)
- ab [Logging database and architecture](outsystems-cloud/intro--product-logging.md): O11 asynchronous log writing; O11 log table separation and retention
- ab [Monitor the Environment Daily Activity](outsystems-cloud/monitor-env-activity.md): Service Center analytics
- ab [OutSystems Cloud and time zones](outsystems-cloud/cloud-timezones.md): Cloud UTC time zone
- ab [Plan to Associate your OutSystems Installation on Azure with OutSystems](outsystems-cloud/plan-associate.md): Associate Azure install
- ab [Quick Reference for OutSystems on Microsoft Azure](outsystems-cloud/quick-reference.md): Azure environment setup
- ab [The log tables and views](outsystems-cloud/views-and-tables.md): O11 log table separation and retention; Top-level vs drill logs
- ab [Timezone considerations in the OutSystems Platform](outsystems-cloud/timezone-considerations.md): Timezone sync requirements
- ab [View the Environment Logs and Status](outsystems-cloud/monitoring-an-environment.md): Monitoring area screens; O11 platform services

## Direct database access (Cloud)
- hw [Access the database of your OutSystems Cloud](outsystems-cloud/access-database-paas.md): DB user permissions; Permanent database access; Temporary database access
- hw [Long-term backup retention for OutSystems Cloud](outsystems-cloud/long-term-backup-retention.md): Offers a long-term backup retention service for multi-year compliance retention of database…
- hw [Temporary OutSystems Cloud database backup](outsystems-cloud/temporary-access-database-backup.md): Offers a temporary cloud database backup service with a 15-day retention policy…
- ab [Using Database Replica for reporting](outsystems-cloud/database-replica.md): DB user permissions; Permanent database access

## Cross-region disaster recovery (XRDR)
- hw [Perform a cross-region disaster recovery test](outsystems-cloud/disaster-recovery-test.md): Failover test report; XRDR failover process
- ab [Cross-region disaster recovery](outsystems-cloud/xrdr.md): How XRDR works; XRDR failover process; XRDR key concepts

## Firewall allowlisting
- fx [Allowlist your OutSystems Cloud environments on your firewall](outsystems-cloud/allowlist-cloud-servers.md): Allowlist front-end IPs; Allowlist VPN IP range
- hw [Find out internal IP address range of your OutSystems Cloud](outsystems-cloud/ip-range-cloud.md): Find private IP range

## VPN connection troubleshooting
- fx [Possible errors when setting up a VPN to your OutSystems Cloud](outsystems-cloud/vpn-errors.md): Fix VPN ASN errors; Fix VPN IP errors; Fix VPN route errors
- fx [VPN connectivity and troubleshooting guide](outsystems-cloud/vpn-troubleshooting-guide.md): Configure VPN DNS resolution; Fix VPN Phase 1 (IKE) and Phase 2 (IPsec) negotiation failures; Test VPN connectivity

## AWS Transit Gateway setup
- hw [Connect to your OutSystems Cloud using AWS Transit Gateway](outsystems-cloud/connect-tgw.md): Set up Transit Gateway connection; Transit Gateway benefits

## Cloud architecture
- ab [Deploy an infrastructure on OutSystems Cloud](outsystems-cloud/deploy-cloud.md): HA and compliance; Network architecture

## VPN setup
- hw [Set up a VPN to your OutSystems Cloud](outsystems-cloud/vpn-support.md): Request VPN connection; VPN gateway requirements; VPN traffic and redundancy

## More pages
- ab [Change logs storage location at OutSystems Cloud](outsystems-cloud/intro--product-logs-separation-cloud.md): Enables separate log storage for cloud customers, enhancing system performance and stability.
- ab [OutSystems Cloud network architecture](outsystems-cloud/cloud-architecture.md): Features a secure, AWS-hosted cloud network architecture with dedicated environments and advanced…
