---
type: Navigation
---

# Architecture, quality and ways of working
See also: [Logic](logic.md), [Deployment and ODC Portal](deployment-and-lifetime.md), [Identity, users and security](identity-users-security.md)

## Application composition
- fx [App consuming REST APIs directly](architecture-and-quality/app-consuming-rest-directly.md): Encapsulate REST APIs
- fx [Large resource](architecture-and-quality/large-resource.md): Reduce module size
- hw [Application naming and URLs](architecture-and-quality/app-naming.md): App naming and URLs
- hw [Building a well-architected app](architecture-and-quality/recommended-architecture.md): App ownership cadence; Bounded context mapping; ODC architecture overview
- hw [Create and Reuse Screen Blocks](architecture-and-quality/block-create-reuse.md): Share blocks across apps (ODC)
- hw [Reuse elements across apps](architecture-and-quality/reuse-elements.md): Dependency strength; Producer and consumer apps
- hw [Use public elements](architecture-and-quality/use-public-elements.md): Add public elements; ODC library overview
- ab [About business processes](architecture-and-quality/business-processes.md): Business processes
- ab [App architecture](architecture-and-quality/intro--odc-app-architecture.md): ODC architecture overview; ODC library overview
- ab [Sharing data defined in OutSystems](architecture-and-quality/sharing.md): Producer and consumer apps; Public entity sharing
- ab [Understand strong and weak dependencies](architecture-and-quality/intro--odc-reuse.md): Dependency strength
- ab [User and access management](architecture-and-quality/intro--odc-end-user-management-use-cases.md): Encapsulate REST APIs

## Code Quality overview
- fx [Performance findings](architecture-and-quality/performance.md): Code analysis process
- fx [Security findings](architecture-and-quality/security.md): Code analysis process
- hw [Evaluating code quality](architecture-and-quality/code-quality.md): Use Code Quality API reference
- hw [Getting started with Code quality as a developer](architecture-and-quality/getting-started-aims-dev.md): Change finding status; Review code findings
- hw [Retrieving generated code for SAST analysis](architecture-and-quality/generated-code-sast.md): Use third-party SAST
- hw [Setting up Code quality](architecture-and-quality/how-does-aims-works.md): Activate Code Quality
- hw [Validating security vulnerabilities](architecture-and-quality/security-vulnerabilities-validation.md): Severity criteria; Use Code Quality API reference
- hw [Working with Code quality](architecture-and-quality/working-with-code-quality.md): Code Quality overview; Review code findings
- ab [Code quality API](architecture-and-quality/code-quality-api-v1.md): Use Code Quality API reference
- ab [Code quality categories and severity levels](architecture-and-quality/severity-classification-criteria.md): Severity criteria
- ab [Getting started with Code quality as a technical lead](architecture-and-quality/getting-started-aims-tl.md): Code Quality overview
- ab [Manage technical debt in ODC](architecture-and-quality/managing-tech-debt.md): Code analysis process; Code Quality basics

## Multi-portfolio architecture
- hw [App architecture with multiple portfolios](architecture-and-quality/portfolios-app-architecture.md): Dual-exposure pattern; Identify cross-portfolio needs; Own shared portfolio libraries
- hw [Portfolio planning and setup](architecture-and-quality/portfolios-plan.md): Confirm portfolio structure for migration; Identify cross-portfolio needs; Portfolio boundary design
- ab [Asset portfolios](architecture-and-quality/portfolios-overview.md): Asset & config scope; Portfolio overview
- ab [Best practices for asset portfolios in ODC](architecture-and-quality/portfolios-best-practices.md): Identify cross-portfolio needs; Own shared portfolio libraries; Portfolio boundary design
- ab [Configuration management with multiple portfolios](architecture-and-quality/portfolios-configurations.md): Asset & config scope; Configure new portfolio
- ab [Development with multiple portfolios](architecture-and-quality/portfolios-develop.md): Per-portfolio configs; Portfolio boundary design; Reuse across portfolios
- ab [Forge assets with multiple portfolios](architecture-and-quality/portfolios-forge.md): Clone Forge asset; Forge asset ownership

## Automated component testing
- hw [Component testing with BDDFramework tools](architecture-and-quality/testing-bdd-framework.md): BDD test setup; Component tests overview; Install BDDFramework
- hw [How to do UI testing with Selenium](architecture-and-quality/ui-testing-selenium.md): Selenium locators; Selenium test practices
- hw [Test Automation in the Delivery Lifecycle](architecture-and-quality/test-automation-in-delivery-lifecycle.md): Gherkin functional criteria; Team automation roles; Three amigos discussion
- ab [Testing apps](architecture-and-quality/testing-apps.md): Explore automated testing strategies and tools in ODC to enhance application delivery…
- ab [Web UI testing](architecture-and-quality/web-ui-testing.md): Page object model; Selenium locators; Testing pyramid

## Basic technical debt maintenance
- fx [Missing descriptions on public element or parameter](architecture-and-quality/missing-descriptions-on-public-element-or-parameter.md): Add missing descriptions
- fx [Too much disabled code](architecture-and-quality/too-much-disabled-code.md): Remove disabled code
- fx [Unused action in app or library](architecture-and-quality/unused-action-in-app-or-library.md): Remove unused action
- ab [Architecture findings](architecture-and-quality/architecture--odc-architecture.md): Investigate finding causes
- ab [Maintainability findings](architecture-and-quality/maintainability.md): Investigate finding causes

## ODC self-hosted architecture
- ab [Cloud-native architecture of OutSystems Developer Cloud](architecture-and-quality/intro--odc-platform-architecture.md): Leverages a cloud-native architecture with scalable, isolated Kubernetes clusters for app development…
- ab [Network architecture of OutSystems Developer Cloud](architecture-and-quality/networking.md): ODC network architecture
- ab [ODC Self-hosted](architecture-and-quality/sh-overview.md): ODC self-hosted architecture
- ab [Self-hosted ODC shared responsibility model](architecture-and-quality/sh-shared-responsibility.md): Shared responsibility
- ab [System and network requirements for Self-hosted ODC](architecture-and-quality/sh-install-reqs.md): Self-hosted network requirements; Self-hosted system requirements

## ODC Events
- fx [Implement events in ODC](architecture-and-quality/implement-events.md): Handle ODC event; Handle ODC event errors; Trigger ODC event
- hw [Event-driven architecture in ODC](architecture-and-quality/backend-events.md): ODC event architecture; ODC event limits
- ab [About event-driven architecture](architecture-and-quality/intro--odc-events.md): ODC event architecture
- ab [Properties of ODC events](architecture-and-quality/events-properties.md): ODC event limits

## Library versioning
- hw [Setting the release version and release notes](architecture-and-quality/set-version-release-notes.md): Release a new library version
- hw [Upgrading custom code libraries to a new .NET version](architecture-and-quality/upgrade-net.md): Release upgraded library; Update consumers of upgraded libraries; Upgrade library target framework
- ab [ODC for O11 developers](architecture-and-quality/intro--odc-onboarding.md): Manage library update lifecycles; ODC library overview

## More pages
- ab [Architecture](architecture-and-quality/architecture--odc-agentic-development.md): Agentic development architecture connects Mentor, the OutSystems Model, compiler, and Enterprise Context…
