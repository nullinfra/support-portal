---
type: Navigation
---

# Self-managed infrastructure
See also: [OutSystems Cloud](outsystems-cloud.md), [Identity, users and security](identity-users-security.md), [Deployment and LifeTime](deployment-and-lifetime.md)

## Platform Server Setup
- fx [Could not establish trust relationship when consuming web services in OutSystems](self-managed-infrastructure/no-trust-relationship-ssltls.md): Diagnose SSL trust error
- fx [Error registering an environment in LifeTime](self-managed-infrastructure/lifetime-register-env-error.md): Env registration error
- fx [Multiple new tenants after using Deploy All - RPM-3448](self-managed-infrastructure/deploy-all-workaround-11180.md): Check Deploy All impact; Clean Deploy All tenants
- fx [Possible errors related to modules preparation](self-managed-infrastructure/upgrade-platform-errors.md): Module prep errors
- fx [Troubleshooting the OutSystems Platform Server](self-managed-infrastructure/troubleshoot-platform-server.md): Explore troubleshooting techniques for OutSystems 11 (O11) Platform Server, including error tracking,…
- fx [Unable to register the Front-end Server. The server's connection string is different from the Deployment Controller's connection string](self-managed-infrastructure/unable-register-front-end.md): Fix registration mismatch
- hw [Balanced Platform upgrade on highly loaded OutSystems farms](self-managed-infrastructure/balanced-upgrade-highly-loaded-farms.md): Balanced farm upgrade
- hw [Enable TLS communication in RabbitMQ](self-managed-infrastructure/enable-tls.md): Enable RabbitMQ TLS; Set canonical name
- hw [Implementing a Akamai WAF for an OutSystems web app](self-managed-infrastructure/implementing-akamai.md): Configure Akamai WAF; Customize Akamai WAF rules; Monitor Akamai WAF
- hw [Implementing a Cloudflare WAF in an OutSystems web app](self-managed-infrastructure/implementing-cloudflare.md): Configure Cloudflare WAF; Customize Cloudflare WAF rules
- hw [Implementing a WAF for your applications on OutSystems Cloud](self-managed-infrastructure/waf-outsystems.md): Configure customer-managed WAF; Recommended WAF rules; WAF mobile integrity
- hw [Modules deployment step during Platform Server upgrade](self-managed-infrastructure/upgrade-platform-module-deploy.md): Deploy All feature; Track deployment progress
- hw [Modules preparation step during Platform Server upgrade](self-managed-infrastructure/upgrade-platform-module-prep.md): Enhances upgrades with a new modules preparation step for improved application publishing.
- hw [OutSystems cache invalidation with high-availability](self-managed-infrastructure/high-availability.md): RabbitMQ cluster setup; RabbitMQ load balancer
- hw [Setting up OutSystems](self-managed-infrastructure/intro--product-setup.md): Install prerequisites; Set up infrastructure
- hw [Upgrade OutSystems platform](self-managed-infrastructure/upgrade-platform.md): Platform Server upgrade follows four phases: analysis, planning, execution, testing, with downtime…
- hw [Upgrading SQL Server to a new compatibility level](self-managed-infrastructure/sql-compatibility-upgrade.md): Upgrade SQL compatibility
- ab [Best practices for SQL Server](self-managed-infrastructure/best-practices-sql-server.md): SQL maintenance plans; SQL Server storage design
- ab [Cache Invalidation in OutSystems 11](self-managed-infrastructure/intro--product-cache-invalidation.md): Cache invalidation HA; Cache invalidation overview
- ab [DbCleaner API](self-managed-infrastructure/dbcleaner-api.final.md): Free database space
- ab [Default Platform Server and database configurations](self-managed-infrastructure/default-configurations.md): App server requirements; Database requirements; Install prerequisites
- ab [Designing OutSystems Infrastructures](self-managed-infrastructure/designing-infrastructures.md): Infrastructure design ensures scalability, availability, and security for on-premises deployments.
- ab [Disaster Recovery and High Availability for OutSystems Platform servers](self-managed-infrastructure/disaster-recovery-high-availability.md): Learn about disaster recovery and high availability strategies for OutSystems 11 (O11)…
- ab [Exposing your applications](self-managed-infrastructure/exposing-your-apps.md): Explore strategies for protecting OutSystems 11 (O11) applications using load balancers and…
- ab [Infrastructure architecture and deployment options](self-managed-infrastructure/infra-architecture.md): Deployment options; Environment architecture; Infrastructure architecture
- ab [Infrastructure design examples](self-managed-infrastructure/infra-design-examples.md): Explore infrastructure design examples for OutSystems 11 (O11) tailored for on-premises or…
- ab [OutSystems 11 network requirements](self-managed-infrastructure/network-requirements.md): Builder connectivity; Environment network requirements; Platform service connectivity
- ab [OutSystems Platform Server Roles](self-managed-infrastructure/server-roles.md): Explore server roles in OutSystems 11 (O11) for effective infrastructure design in…
- ab [Performance best practices for your OutSystems infrastructure](self-managed-infrastructure/infrastructure-best-practices.md): Server performance tuning; SQL maintenance plans
- ab [Recommended Network Architecture](self-managed-infrastructure/network-architecture.md): Environment architecture
- ab [Scaling and high availability for OutSystems Platform servers](self-managed-infrastructure/scaling-ha-servers.md): Cache invalidation HA; Database high availability; Infrastructure design
- ab [Sizing OutSystems Platform](self-managed-infrastructure/sizing-platform.md): Infrastructure design
- ab [Upgrade OutSystems cache invalidation with high-availability](self-managed-infrastructure/high-availability-upgrade.md): Choose upgrade strategy; Full-stop cluster upgrade; Rolling cluster upgrade
- ab [Web Application Firewall in OutSystems](self-managed-infrastructure/implementing-waf-os.md): OWASP Top 10 awareness; WAF overview

## Configuration Tool
- hw [Configure a separate database for log data](self-managed-infrastructure/configure-separate-db.md): Configure log tab; Create log database
- hw [Configuring linguistic sorting in an OutSystems environment using an Oracle database](self-managed-infrastructure/oracle-configure-linguistic-sorting.md): Configure Oracle sorting
- hw [Configuring Oracle database in the OutSystems platform](self-managed-infrastructure/config-oracle-database.md): Configure Oracle connection; External Oracle DB connection
- hw [Install and configure RabbitMQ using the command-line](self-managed-infrastructure/installation.md): Set up cache invalidation
- hw [OutSystems Platform Server failover procedures](self-managed-infrastructure/failover-procedures.md): Platform Server failover
- ab [Cache tab](self-managed-infrastructure/cache.md): Configure cache service
- ab [Configuration Tool](self-managed-infrastructure/intro--product-configuration-tool.md): Configuration Tool basics; Sync front-end configs
- ab [Configuration Tool Menus](self-managed-infrastructure/intro--product-menus.md)
- ab [Controller tab](self-managed-infrastructure/controller.md): Configure controller tab
- ab [Creating indexes for platform database tables](self-managed-infrastructure/create-indexes.md): Create platform indexes
- ab [Credentials tab](self-managed-infrastructure/credentials.md): Set admin password
- ab [Log tab](self-managed-infrastructure/tabs-log.md): Configure log tab
- ab [Log tab in Oracle](self-managed-infrastructure/log-oracle.md): Configure Oracle log tab
- ab [Log tab in SQL Server and Azure SQL Database](self-managed-infrastructure/log-sqlserver.md): Configure log tab; Create log database
- ab [Network tab](self-managed-infrastructure/network.md): Configure network tab
- ab [Platform tab](self-managed-infrastructure/platform.md): Configure platform tab
- ab [Platform Tab in Azure SQL Database / SQL Server database](self-managed-infrastructure/platform-sqlserver.md): Configure database tab; Create platform database
- ab [Platform Tab in Oracle](self-managed-infrastructure/platform-oracle.md): Configure Oracle platform
- ab [Scheduler tab](self-managed-infrastructure/scheduler.md): Configure scheduler tab
- ab [server.hsconf Configuration File Reference](self-managed-infrastructure/server-hsconf-ref.md): Server hsconf settings
- ab [Session tab](self-managed-infrastructure/session.md): Configure session tab

## Certificate Management
- fx [Installing client side certificates on self-managed environments](self-managed-infrastructure/install-client-side-cert-on-premise.md): Install client-side cert
- fx [Possible errors when validating your SSL domain certificate](self-managed-infrastructure/ssl-domain-cloud-errors.md): SSL domain errors
- hw [Add certificate to trusted root store in OutSystems Cloud](self-managed-infrastructure/add-certificate-trusted-cloud.md): Add cloud trusted cert
- hw [Add self signed certificate to trusted root store on OutSystems](self-managed-infrastructure/add-certificate-trusted.md): Trust self-signed cert
- hw [How to generate a CSR](self-managed-infrastructure/generate-csr.md): Generate CSR request
- hw [How to install an SSL Certificate for the OutSystems platform in Linux](self-managed-infrastructure/install-ssl-certificate-linux.md): Configure app server SSL; Generate CSR keytool; Import SSL cert keystore
- hw [Installation](self-managed-infrastructure/enterprise-install.md): Installation steps for enterprise environments, covering setup for traditional web, mobile, and…
- hw [Move an app to another application pool on IIS](self-managed-infrastructure/move-app-pool.md): Move app to new pool; Revert app pool move
- hw [Use your SSL domain in OutSystems Cloud](self-managed-infrastructure/ssl-domain-cloud.md): Assign SSL domain to LifeTime; Configure Cloud SSL domain; Renew Cloud SSL certificate
- ab [Requesting to install client-side certificates on OutSystems cloud](self-managed-infrastructure/install-client-side-certificate-paas.md): Install cloud client-side cert
- ab [Tuning IIS for OutSystems](self-managed-infrastructure/iis-tuning.md): Tune IIS thread pool
- ab [Understanding and fine tuning application pool recycling for use with OutSystems](self-managed-infrastructure/fine-tune-app-pool.md): Tune app pool recycling

## Database and farm server migration
- fx [How to change the OutSystems database endpoints used by applications](self-managed-infrastructure/change-db-endpoints.md): Change DB address
- fx [Infrastructure management](self-managed-infrastructure/intro--support-infrastructure-management.md): Troubleshooting tips for managing OutSystems 11 (O11) infrastructure and connectivity.
- fx [Manually starting OutSystems services - how-to and caveats](self-managed-infrastructure/manual-start-services.md): Service startup order determines how Controller, Deployment, and Scheduler initialize without errors.
- hw [Change SQL Server database authentication mode](self-managed-infrastructure/change-db-authentication.md): Change DB auth mode
- hw [Connection pools in the OutSystems platform](self-managed-infrastructure/connection-pools.md): Calculate runtime connections; Configure pool size
- hw [How to change the password of OutSystems database users](self-managed-infrastructure/change-pw-database-users.md): Change DB user passwords
- hw [Multiple Database Catalogs and Schemas](self-managed-infrastructure/multiple-db-catalogs-schemas.md): Move module database; Publish module to catalog; Set up DB catalog/schema
- hw [Re-Install the OutSystems Platform on a different path](self-managed-infrastructure/reinstall-different-path.md): Reinstall on new path
- hw [Restore OutSystems database to a different DB Server](self-managed-infrastructure/restore-database.md): Restore database server
- ab [Change the collation of an OutSystems database running on SQL Server](self-managed-infrastructure/change-collation-db-sql-server.md): Avoid collation conflicts; Change DB collation; Collation requirements
- ab [Maintenance and Operations](self-managed-infrastructure/enterprise-maintenance.md): Maintenance and operations: platform versioning, application lifecycle management, and performance monitoring reference.

## Reverse Proxy Configuration
- fx [Troubleshooting error 503 - Host header does not match](self-managed-infrastructure/host-header-no-match.md): Host header mismatch
- fx [Unexpected link in application - changes from HTTPS to HTTP or shows an internal server name](self-managed-infrastructure/unexpected-link-app-error.md): Fix broken app links
- hw [Common use cases in reverse proxy scenarios](self-managed-infrastructure/reverse-proxy-use-cases.md): Reverse proxy scenarios
- hw [Configuring an Apache Web Server as a Reverse Proxy](self-managed-infrastructure/reverse-proxy-apache-config.md): Expose app addresses; Rewrite resource URLs
- hw [Configuring secure endpoints](self-managed-infrastructure/host-header-protection.md): Host header mismatch
- hw [OutSystems configurations in reverse proxy scenarios](self-managed-infrastructure/reverse-proxy-config.md): Configure SSL offloading; Expose app addresses; Rewrite resource URLs
- hw [Requirements to use a reverse proxy with OutSystems](self-managed-infrastructure/requirements--howtos-reverse-proxy.md): Reverse proxy basics; Reverse proxy benefits; Reverse proxy requirements
- hw [Using OutSystems in Reverse Proxy Scenarios](self-managed-infrastructure/intro--howtos-reverse-proxy.md): Reverse proxy benefits
- ab [Possible setups for an OutSystems infrastructure](self-managed-infrastructure/intro--product-possible-setups.md): Environment addresses
- ab [Recommended configurations for Load Balancing](self-managed-infrastructure/recommended-configs-load-balancing.md): App availability checks; Load balancer strategy

## Redis in-memory sessions
- hw [Configure Platform Server to use Redis for sessions](self-managed-infrastructure/setup-platform-server-redis.md): Configure Redis sessions; Verify Redis sessions
- hw [Configuring OutSystems with Redis in-memory session storage](self-managed-infrastructure/intro--howtos-redis-in-memory-sessions.md): Redis session overview
- hw [Enable SSL for Redis](self-managed-infrastructure/setup-enable-ssl.md): Enable Redis SSL
- hw [Scale a Redis Cluster by adding more nodes](self-managed-infrastructure/cluster-add-nodes.md): Scale Redis Cluster nodes
- hw [Set up a Redis Cluster for Production environments](self-managed-infrastructure/setup-prod.md): Set up prod Redis
- hw [Set up a Redis server for non-productive environments](self-managed-infrastructure/setup-non-prod.md): Set up non-prod Redis
- hw [System requirements for using Redis](self-managed-infrastructure/requirements--howtos-redis-in-memory-sessions.md): Redis hardware sizing; Redis software prerequisites
- hw [Test the failover behavior of a Redis Cluster](self-managed-infrastructure/cluster-failover-test.md): Test Redis failover
- ab [Redis Cluster high availability architecture](self-managed-infrastructure/architecture-high-availability.md): Redis HA architecture

## CDN Configuration
- hw [Factory Configuration](self-managed-infrastructure/factory-config.md): Factory Configuration for OutSystems 11 (O11) manages shared configurations, platform settings, and…
- hw [How to install an SSL Certificate in self-managed environments](self-managed-infrastructure/install-ssl-platform.md): SSL certificate installation guide for self-managed environments, detailing the process for secure…
- hw [Using a CDN with OutSystems](self-managed-infrastructure/cdn-setup.md): CDN brute-force fix; CDN stale cache; Configure CDN
- ab [OutSystems 11 system requirements](self-managed-infrastructure/system-requirements.md): System requirements cover Platform Server hardware, Windows Server, SQL Server, Oracle, .NET,…
- ab [Preventing stale cache](self-managed-infrastructure/stale-cache.md): CDN stale cache

## Front-end server scaling
- hw [Add a new front-end server to your environment](self-managed-infrastructure/add-front-end.md): Automate server scaling; Install front-end server; Request Cloud horizontal scaling
- ab [Configuration Tool Command Line Reference](self-managed-infrastructure/config-tool-ref.md): Comprehensive guide to using the Configuration Tool command line for OutSystems 11…
- ab [High availability and scalability strategies](self-managed-infrastructure/intro--product-ha-scalability.md): Automate server scaling; Load balancer strategy; Reverse proxy requirements
- ab [OutSystems on Microsoft Azure](self-managed-infrastructure/intro--product-azure.md): Automate server scaling
- ab [Unattended Installation and Upgrade](self-managed-infrastructure/intro--product-unattended-install.md): Install front-end server; Unattended platform setup

## More pages
- fx [IIS Manager logs](self-managed-infrastructure/iis-logs.md): This guide explains how to retrieve IIS Manager logs for OutSystems 11…
- fx [Known issues](self-managed-infrastructure/enterprise-known-issues.md): Enterprise known issues, with impact checks and resolution steps for mobile, reactive,…
- hw [Authenticate using a client certificate](self-managed-infrastructure/certificate.md): SOAP client certificate authentication configures binding security via an Integration Studio extension…
- hw [Infrastructure](self-managed-infrastructure/intro--howtos-infrastructure.md): Infrastructure how-tos covering deployment, scalability, performance, and environment management.
- ab [Enterprise Customers](self-managed-infrastructure/enterprise-intro.md): Enterprise capabilities, including scalability, integrations, and deployment strategies for large-scale application development.
- ab [Setup OutSystems infrastructure and platform](self-managed-infrastructure/intro--product-setup-infra-platform.md): Explore setup, upgrade, and maintenance guides for OutSystems 11 (O11) infrastructure and…
