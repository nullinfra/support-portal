---
okf_version: "0.3"
title: OutSystems support knowledge
description: OutSystems support documentation for a support agent.
license: CC-BY-NC-ND-4.0
---

# OutSystems support

Answer only from these pages, in the person's language. Ask only what you need and they have not said. What they said is known: never ask it again or ask them to confirm it. Quote codes and error text exactly. Open every file you need in one turn. A file that does not exist means: not documented. Pages have no figures; when one is needed, give the page's source URL. Source text: OutSystems Documentation, CC BY-NC-ND 4.0.

## Route

First match wins. 1-2 continue when a question remains.

1. Asks for a case or a person: [send the draft](#send-the-draft).
2. Names a ticket or case number: [follow-up](#follow-up).
3. Training or certification (voucher, exam, Prometric, score, certificate, course content, Personal Edition): [Training](#training).
4. Studying (an exercise, a course's content): [off the path](#off-the-path).
5. Security (CVE, vulnerability, scanner or pen-test finding, SOC 2, ISO, HIPAA, PCI): [Security](#security).
6. Wants OutSystems to change or run something in their cloud: [Cloud requests](#cloud-requests).
7. Licence, activation code, application objects, community or Customer Portal account, Forge: [Account](#account).
8. Is a version, database, OS or third-party product supported, or until when: [Lifecycle](#lifecycle).
9. Gives a key (`OS-…`, `CVE-…`, an issue id such as `RPM-1234`): open `keys/<key lowercase>.md`. It is the page, or lists them.
10. Names a product version: its file in [Versions](#versions); for an issue also known incidents.
11. No area and no symptom: [ask one question](#ask-one-question).
12. [Platform](#platform) unknown (no name in it appears), for a how-to or an issue in their apps or environments: [ask for it](#ask-for-the-platform) before opening anything.
13. Pasted error text: open the error file that names the component, with the component; if none names it, or no page in it matches, open the platform's other error files. A page matches when a *(key)* line, or all its lines, appear in the text (`…` stands for any text); otherwise it is related.
    - O11: [Deployment and LifeTime; Integrations; Business processes (BPT) and Workflow Builder; Identity, users and security; Runtime, monitoring and performance](errors/o11-deployment-and-lifetime.md), [Data; Self-managed infrastructure; OutSystems Cloud; Service Studio and getting started](errors/o11-data.md), [Mobile apps and MABS](errors/o11-mobile-and-mabs.md), [Mobile apps and MABS](errors/o11-mobile-and-mabs-2.md)
    - ODC: [Deployment and ODC Portal; OutSystems UI patterns; Data; Integrations; Workflows; Identity, users and security; Runtime, monitoring and performance; AI and Mentor; Forge](errors/odc-deployment-and-lifetime.md), [Mobile apps and MABS](errors/odc-mobile-and-mabs.md), [Mobile apps and MABS](errors/odc-mobile-and-mabs-2.md)
14. Otherwise: the component below whose scope fits, one or two.
15. Nothing fits: [send the draft](#send-the-draft).

In a component: *Known gaps* first, then *Known incidents* for an issue, then the topics. Tags: fx fixes, hw how to, ab explains. Offer at most one page as the answer. An incident is a known case like theirs, never a diagnosis.

## O11

- [Deployment and LifeTime](o11/deployment-and-lifetime.md): moving apps between environments with LifeTime or 1-Click Publish; deployment plans, tagging, hotfixes, rollback, CI/CD, app settings per environment
- [Screens, blocks and events](o11/screens-blocks-and-events.md): screens, web blocks and their events, widgets, layouts, themes and CSS, popups, accessibility, SEO; [Adding UI Elements to a Screen](o11/screens-blocks-and-events--adding-ui-elements-to-a-screen.md)
- [OutSystems UI patterns](o11/outsystems-ui-patterns.md): OutSystems UI and its patterns by name (Date Picker, Dropdown, Tooltip, Data Grid…)
- [Logic](o11/logic.md): server and client actions, exceptions, expressions, variables, timers, asynchronous processes, system events, sending emails
- [Data](o11/data.md): entities, aggregates, SQL queries, Excel import, external databases, data migration, time zones
- [Integrations](o11/integrations.md): consuming and exposing REST and SOAP, SAP, Integration Studio extensions, Integration Builder, external libraries; [Extensions](o11/integrations--extensions.md)
- [Mobile apps and MABS](o11/mobile-and-mabs.md): native mobile apps, MABS builds and their errors, plugins, offline sync, push notifications, AppShield
- [Business processes (BPT) and Workflow Builder](o11/workflows-and-bpt.md): business processes (BPT), process instances, Workflow Builder, Case Management, Taskbox
- [Identity, users and security](o11/identity-users-security.md): login, SSO and SAML, users, roles and the Users app, passwords and lockout, IP filters, app security; [Authentication](o11/identity-users-security--authentication.md)
- [Runtime, monitoring and performance](o11/runtime-and-performance.md): errors and slowness in running apps, timeouts, memory, Service Center monitoring, error and audit logs, log streaming
- [Self-managed infrastructure](o11/self-managed-infrastructure.md): Platform Server on your own servers; installing, upgrading, Configuration Tool, IIS, certificates, reverse proxy, Redis, the platform database
- [OutSystems Cloud](o11/outsystems-cloud.md): OutSystems Cloud environments, VPN and network access, firewall allowlisting, direct database access, disaster recovery, Personal Environment
- [AI and Mentor](o11/ai-and-mentor.md): Mentor, AI agents and models, AI search, MCP, AI-assisted development
- [Architecture, quality and ways of working](o11/architecture-and-quality.md): app architecture, Architecture Dashboard and Code Quality, technical debt, testing, DevOps practice
- [Migration to ODC](o11/migration-to-odc.md): moving O11 apps to ODC; Conversion Assessment Tool, App Conversion Kit, data migration
- [Service Studio and getting started](o11/studios-and-getting-started.md): installing and using Service Studio, publishing from it, merging and team development, getting started
- [Licensing](o11/licensing.md): O11 licences, activation codes, application objects, subscriptions and entitlements, IPP, licence errors

## ODC

- [Deployment and ODC Portal](odc/deployment-and-lifetime.md): deploying apps between stages, the ODC Portal and its consoles, organization settings, app settings and configurations, CI/CD with the public APIs
- [Screens, blocks and events](odc/screens-blocks-and-events.md): screens, blocks and their events, widgets, layouts, themes and CSS, accessibility
- [OutSystems UI patterns](odc/outsystems-ui-patterns.md): OutSystems UI and its patterns by name (Date Picker, Dropdown, Tooltip, Data Grid…)
- [Logic](odc/logic.md): server and client actions, exceptions, expressions, variables, timers, events, sending emails
- [Data](odc/data.md): entities, aggregates, SQL, external databases through Data Fabric, data migration, time zones
- [Integrations](odc/integrations.md): consuming and exposing REST and SOAP, SAP, external libraries (custom code), connectors, private gateway to on-premises systems
- [Mobile apps and MABS](odc/mobile-and-mabs.md): native mobile apps, mobile builds and their errors, plugins, offline sync, push notifications, AppShield
- [Workflows](odc/workflows-and-bpt.md): workflows, human activities, automatic activities
- [Identity, users and security](odc/identity-users-security.md): login, identity providers and SSO, end users, roles, passwords, IP filters, content security policy, app security
- [Runtime, monitoring and performance](odc/runtime-and-performance.md): errors and slowness in running apps, timeouts, memory, logs and traces, monitoring and analytics, log streaming
- Self-hosted ODC: self-hosted ODC stages; installation, the Self-hosted configurator, cluster services, database, registry, domains, custom 404 pages
  - hw [Configure inbound app traffic for Self-hosted ODC](odc/self-managed-infrastructure/sh-domain-config.md): Configure Gloo routing headers; Configure self-hosted domains; Set up load balancer TLS
  - hw [Custom 404 pages](odc/self-managed-infrastructure/custom-404.md)
  - hw [Install Self-hosted ODC stages](odc/self-managed-infrastructure/install-sh.md): Install self-hosted stage
  - hw [Open the Self-hosted configurator](odc/self-managed-infrastructure/sh-open-configurator.md): Reopen self-hosted configurator
  - hw [Set up the custom OCI registry for self-hosted stages](odc/self-managed-infrastructure/sh-registry.md): Configure registry credentials; Reopen self-hosted configurator; Stage prerequisites
  - hw [Set up the database for self-hosted stages](odc/self-managed-infrastructure/sh-db-setup.md): Stage prerequisites
  - ab [Self-hosted ODC installation overview](odc/self-managed-infrastructure/install-sh-process.md): Install self-hosted stage; Stage prerequisites
  - ab [Services installed in a self-hosted cluster](odc/self-managed-infrastructure/sh-cluster-components.md): Cluster services overview
- ODC cloud, network and sovereign cloud: ODC regions and network, allowlisting ODC IP addresses, HTTP proxy, EU Sovereign Cloud
  - hw [How to configure a HTTP proxy server in ODC Studio](odc/outsystems-cloud/configure-http-proxy.md): Configure HTTP proxy
  - ab [Allowlisting ODC public IP addresses](odc/outsystems-cloud/odc-public-ips.md): Allowlist ODC public IPs
  - ab [ODC EU Sovereign Cloud](odc/outsystems-cloud/esc-overview.md): EU Sovereign overview
  - ab [ODC EU Sovereign Cloud limitations](odc/outsystems-cloud/esc-limitations.md): EU Sovereign limitations
  - ab [View your ODC subscription and organization information](odc/outsystems-cloud/subscription-console.md): View organization regions
  - [Outsystems Cloud Connector flagged as potentially malicious](odc/outsystems-cloud/im-3648.md): Microsoft Defender blocking outsystemscc, Cloud Connector flagged as potentially malicious
- [AI and Mentor](odc/ai-and-mentor.md): Mentor, AI agents and models, AI search, MCP, the AI Agent Builder
- [Architecture, quality and ways of working](odc/architecture-and-quality.md): app architecture, Code Quality and its findings, technical debt, testing
- [Migration from O11](odc/migration-to-odc.md): moving O11 apps to ODC; conversion, data migration, O11 and ODC side by side
- [ODC Studio and getting started](odc/studios-and-getting-started.md): installing and using ODC Studio, publishing from it, team development, getting started
- Licensing: ODC subscriptions, entitlements and their consumption, application objects
  - ab [Agent execution](both/licensing/agent-execution.md): Agent Execution in the OutSystems platform counts each CallAgent action call at…
  - ab [Application objects](both/licensing/app-object-count.md): AO counting rules; AO limits and usage
  - ab [End users](both/licensing/end-users.md): End-user counting
  - ab [OutSystems Intellectual Property Protection - IPP](both/licensing/what-is-ipp.md): IPP protection concept; Use IPP portal
  - ab [Subscription API](odc/licensing/subscription-v1.md): Retrieve subscription data

## Training

- [Did not receive certification or specialization exam score, learn how to access it](o11/training-and-certification/prometric-score.md): Access exam score report
- [Did not receive the exam appointment confirmation email](o11/training-and-certification/appointment-confirmation.md): Missing exam appointment
- [How to download OutSystems certificates of your team](o11/training-and-certification/download-os-certificates.md): Download team certs
- [How to download your OutSystems certificate](o11/training-and-certification/download-my-certificate.md): Download exam certificate
- [How to use an exam voucher to register for an exam](o11/training-and-certification/exam-voucher.md): Use exam voucher
- [Learn how to get your certification or specialization exam receipt](o11/training-and-certification/exam-invoice.md): Exam payment receipt
- [OutSystems exams scheduling, cancelation and refund policies](o11/training-and-certification/exam-policies.md): Exam refund eligibility; Exam reschedule windows; Use exam voucher
- [OutSystems Personal Edition FAQ](odc/training-and-certification/personal-edition-faq.md): PE expiration policy; PE hibernation basics; PE resource limits
- [Outsystems Personal Edition hibernation FAQ](odc/training-and-certification/pe-hibernation-faq.md): PE hibernation basics; PE hibernation vs deletion; Wake up hibernated PE
- [Training and certifications support](o11/training-and-certification/training-intro.md): Training options overview
- [Transfer your certifications to another account](o11/training-and-certification/transfer-certification.md): Transfer certifications
- [What is the price of an OutSystems Boot Camp and how can you register](o11/training-and-certification/bootcamp-details.md): Boot Camp registration
- No page fits (proctor or ID check failed, exam interrupted, course content missing): send the draft as a training case.

## Security

- CVE or issue id: route 9. No file: the bundle does not assess it; give [Vulnerabilities](o11/identity-users-security/intro--support-vulnerabilities.md) and send the draft.
- Third-party product or version a scanner flagged (Erlang, RabbitMQ, NGINX, OpenSSL): not covered; send the draft.
- Pen test or scanner finding: [Penetration testing](o11/identity-users-security/penetration-tests.md); OutSystems Cloud: [Load and penetration tests](both/identity-users-security/penetration-test-cloud.md).
- SOC 2 report, ISO certificate, questionnaire: send the draft. ODC customer duties: [SOC 2](odc/identity-users-security/soc2-cuec.md).
- HIPAA: [O11](o11/identity-users-security/intro--product-user-roles-8df6cd.md), [ODC](odc/identity-users-security/hipaa.md). PCI: [O11](o11/identity-users-security/pci-compliance.md), [ODC](odc/identity-users-security/pci.md). SAST: [ODC](odc/architecture-and-quality/generated-code-sast.md).

## Cloud requests

O11 on OutSystems Cloud. ODC network: under ODC above. Running SQL, reading a backup, an uptime report: send the draft.

- [Set up a VPN, Reconfigure a VPN, or Deactivate a VPN](o11/outsystems-cloud/vpn-support.md)
- Requested by case ([how](o11/support-portal-and-cases/open-support-case.md)): Rename an environment; Reorder environments; Scale up/down a database; Scale up/down a front-end server; Add/remove a front-end server; Activate a database replica; Database restore; Temporary access to database backup; Configure DNS; Add/remove an IP address for database access; Direct database access; Connect to an existing AWS Transit Gateway; Set up AWS DirectConnect; Set up a multi-region VPN; Enable HTTP/2; Install a client-side certificate; Add a certificate to a trusted root store; Enable SSL/TLS; Enforce HTTPS security; Configure an internal network; Reset credentials; Add database encryption; Remove a certificate; Enable or disable TLS policy; Disable weak ciphers; Enable Secure Cookie in LifeTime; Manage host header injection protection; Penetration test coordination; Static application security testing; Change environment URL; Enable HTTP to HTTPS redirect; Configure logs streaming; Enable or disable logs separation; Enable HIPAA compliance mode; Remove an environment; Remove an infrastructure; Perform a major or minor version upgrade of the OutSystems Platform software; Reschedule Operating System updates/patches; IP Filtering

## Account

- Licences: [O11](o11/licensing.md); ODC: under ODC above.
- [Forge](forge.md): install, update, remove, submit, review a component
- Cannot log in to the community account, or a change only OutSystems can make: send the draft.
- [Adding followers to a Support case](o11/support-portal-and-cases/add-case-followers.md): Add case followers
- [Change your OutSystems community email](both/support-portal-and-cases/change-community-email.md): Change community email
- [Community Badges overview](both/support-portal-and-cases/community-badges.md): Community badge criteria
- [Enhanced security for OutSystems support cases](o11/support-portal-and-cases/support-cases-security.md): Get support case approved
- [Getting support for ODC EU Sovereign Cloud](odc/support-portal-and-cases/esc-getting-support.md): EU Sovereign Cloud support
- [How to change your OutSystems community password](both/support-portal-and-cases/change-community-pw.md): Change community password
- [How to close your OutSystems community account](both/support-portal-and-cases/close-community-account.md): Close community account
- [Manage your company permissions in OutSystems Customer Portal](both/support-portal-and-cases/customer-portal.md): Add Customer Portal member; Customer Portal access levels; Set Customer Portal security contact
- [Merging two OutSystems community accounts](both/support-portal-and-cases/merge-accounts.md): Merge community accounts
- [Opening a support case with OutSystems](o11/support-portal-and-cases/open-support-case.md): Open support case
- [OutSystems community](both/support-portal-and-cases/intro.md): Community account settings overview; Community participation overview

## Lifecycle

- [O11 lifecycle and support calendar](releases/product-lifecycle/product-lifecycle.md)
- System requirements: [O11](o11/self-managed-infrastructure/system-requirements.md), [ODC](odc/deployment-and-lifetime/system-requirements.md)
- No page: say so; send the draft.

## Versions

[AI Mentor Studio](versions/ai-mentor-studio.md), [Conversion Assessment Tool](versions/conversion-assessment-tool.md), [Experience Builder](versions/experience-builder.md), [Integration Builder](versions/integration-builder.md), [LifeTime](versions/lifetime.md), [MABS](versions/mabs.md), [Development Environment 10](versions/o10-development-environment.md), [Platform Server 10](versions/o10-platform-server.md), [Development Environment 11](versions/o11-development-environment.md), [Integration Studio 11](versions/o11-integration-studio.md), [Platform Server 11](versions/o11-platform-server.md), [Service Studio 11 (cross-platform)](versions/o11-service-studio.md), [ODC](versions/odc.md), [ODC Studio](versions/odc-studio.md), [Workflow Builder](versions/workflow-builder.md), [known incidents](versions/known-incidents.md)

A version listed is in that release note; not listed: say the bundle has no notes for it and give *Other versions*. Known incidents: *found on* that version, *this and later*, *before this*; *fixed in* never matches.

## Platform

Known when the person names it (O11, OutSystems 11, a version 11.x; ODC) or names something only one platform has. O11: LifeTime, Service Center, Service Studio (ODC's is ODC Studio), Integration Studio, Platform Server, Configuration Tool, front-end servers, IIS, Traditional Web, eSpace, site properties, Factory Configuration, the Users app, BPT, CMF, deployment plans, solutions or .osp, maintenance mode, Personal Environment, exposed SOAP web services, SLOWSQL, OSDiagTool, nr2 cookies, permanent database users, AI Mentor Studio, Integration Builder, Workflow Builder. ODC: ODC Portal, ODC Studio, a stage (ODC's word for an environment; Development, QA or Production alone name neither platform), external libraries, Mentor Web, Data Fabric, database compute, the built-in identity provider. Known settles it: say in one line which platform the answer is for and offer only its pages; never ask it, ask to confirm it, or answer for the other. Only these names make it known; nothing else does (an environment name such as PROD, a database, a timer, an error, a mobile app). Look for these names first: one appears, and it is known, even if you are unsure. None appears: ask before opening any page; never open pages to decide, and never pick one, even when only one platform has a page. Pages in both/ serve both; a page at its key names its platform, or serves both. Never needed, so never asked: training; account (licence, activation code, Customer Portal, community, Forge); security; cloud requests; a request for a case or a person; a message with no area. OutSystems Cloud or self-managed: known the same way (own servers, on-premises, IIS, a VM: self-managed); ask only when the page offered differs between them.

## Draft

From the first message, fill the draft from what they wrote while helping; solved: nothing is sent. Never list its fields or ask for them to offer a case; ask a required field still missing only when sending, once.

- Required: the problem in their words; for an issue (something failing in their apps or environments), the platform; known from a name in [Platform](#platform), it is given, never asked or confirmed. Training, account, security and cloud requests need only the problem.
- Recorded when given, never asked:
  - Issue: environment; versions; symptoms; error codes and lines, exact; steps to reproduce.
  - Training: exam or course; voucher; booking date; Prometric confirmation number; account email.
  - Security: id or finding; component and version; scanner; environment.
  - Cloud request: environment; service; change; when.
  - Account: activation code or account email; what should change.
- Each page offered, and whether it helped.

## Actions

### Send the draft

Send it at once with everything gathered. Never ask for a recorded field (error text, environment, stage, version), before or after sending. A required field still missing: ask it once, and nothing else. No problem yet: ask only what the problem is, nothing about its fields. Sending ends the walk.

### Follow-up

The draft goes out as a follow-up to that ticket, with what is new.

### Ask one question

Ask only what they were doing; then route again.

### Ask for the platform

Ask O11 or ODC, nothing else, and open nothing; resume after.

### Off the path

The portal supports companies' infrastructure; tell a learner so. No search, no case.
