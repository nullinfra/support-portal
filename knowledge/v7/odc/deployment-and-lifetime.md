---
type: Navigation
---

# Deployment and ODC Portal
See also: [AI and Mentor](ai-and-mentor.md), [Architecture, quality and ways of working](architecture-and-quality.md), [Workflows](workflows-and-bpt.md)

## Known incidents
- [Error Code OS-APPS-40017 when attempting to Publish applications from different Organizations](deployment-and-lifetime/im-2950.md): 400 Bad Request. Title: Missing library dependency, Unable to publish, OS-APPS-40017
- [Unable to log into ODC Portal due to issues with External Identity Provider](deployment-and-lifetime/im-2854.md): Unexpected error when authenticating with an identity provider, Unable to authenticate in…
- [Unable to publish application because of error - value too long for type character](deployment-and-lifetime/im-2815.md): Value too long for type character, Publish Error in Service Studio, OS-RDBE-GEN-50010
- [Unable to publish due to not convertible Attribute data](deployment-and-lifetime/im-3974.md): OS-RDBE-GEN-40902, OS-DPL-50204, Can't change attribute type because it has not convertible data,…

## Errors and warnings
- [App or library dependency errors](deployment-and-lifetime/intro--odc-aldi.md)
- [Build Errors](deployment-and-lifetime/intro--odc-bld.md)
- [Errors](deployment-and-lifetime/intro--odc-error.md)
- [Package Manager Service](deployment-and-lifetime/intro--odc-pkgs.md)
- [Solving app or library dependency errors](deployment-and-lifetime/app_lib_depend_issues.md)

## ODC public REST APIs
- hw [Analyzing deployment impact](deployment-and-lifetime/analyze-deployment-impact.md): Analyze deployment impact
- hw [Applying asset configurations](deployment-and-lifetime/apply-asset-configurations.md): Asset Configurations API; Apply portal configurations; Deployment Operations API
- hw [Call API using the access token](deployment-and-lifetime/call-api.md): Call API with token
- hw [CI/CD automation](deployment-and-lifetime/intro--odc-ci-cd-apis-use-cases.md): CI/CD API mapping; ODC CI/CD pipeline model
- hw [Deploying your asset to the target stage](deployment-and-lifetime/deploy-asset.md): Deployment Operations API; Review asset configurations
- hw [External library management](deployment-and-lifetime/upload-external-library-api.md): Upload external library
- hw [Page through lists of resources](deployment-and-lifetime/pagination-rest-apis.md): REST result pagination
- hw [Rollback apps](deployment-and-lifetime/rollback.md): Rollback ODC app
- hw [Selecting the revision and build of your asset](deployment-and-lifetime/select-revision-build.md): Select revision and build
- ab [Asset Configurations API](deployment-and-lifetime/asset-config-v1.md)
- ab [Build Operations API](deployment-and-lifetime/build-v1.md)
- ab [Dependency Management API](deployment-and-lifetime/dependency-v1.md)
- ab [Environment configurations API](deployment-and-lifetime/env-config-v1.md)
- ab [External Library Generation Service API](deployment-and-lifetime/external-library-generation-api-v1.md): Upload external library
- ab [Native mobile build API](deployment-and-lifetime/native-mobile-builds-api-v1.md)
- ab [ODC REST APIs](deployment-and-lifetime/overview.md): API terminology mapping; Choose REST API domain
- ab [Organization API](deployment-and-lifetime/organization-v1.md): Organization API reference lists environment configuration endpoints, parameters, and response schemas.
- ab [Rate limits for the APIs](deployment-and-lifetime/rate-limiting.md): Handle rate limit errors; ODC API rate limits
- ab [User and Access Management API](deployment-and-lifetime/identity-v1.md): Send full request body

## Basic deployment concepts
- hw [Configure custom domains for apps](deployment-and-lifetime/custom-domains.md): Add custom domain; Delete custom domain; Set custom domain as default
- hw [Default app for a custom domain](deployment-and-lifetime/default-app-for-domain.md): Default app limitations; Manage default app
- hw [Deploying assets](deployment-and-lifetime/deploy-apps.md): Deploy app to stage (ODC); ODC revision basics; Impact analysis report
- hw [Revisions](deployment-and-lifetime/revisions.md): ODC asset versioning; ODC publish message; ODC revision basics
- hw [Understanding 1-Click Publish](deployment-and-lifetime/one-cp.md): 1-Click Publish steps; ODC publish message
- ab [Asset deployment with multiple portfolios](deployment-and-lifetime/portfolios-deploy-assets.md): Portfolio deploy scope
- ab [Domains in ODC](deployment-and-lifetime/domains.md): Understand ODC domains
- ab [GetDefaultDomain server action](deployment-and-lifetime/get-default-domain.md): Get default stage domain
- ab [Publishing your assets](deployment-and-lifetime/publishing-your-assets.md): 1-Click Publish steps; ODC deployment terminology

## App configuration
- hw [Configuration management](deployment-and-lifetime/configuration-management.md): Apply portal configurations
- hw [Configure app settings](deployment-and-lifetime/configure-app-settings.md): Edit app setting values; Manage app settings; Use settings in logic
- hw [Edit app, library, and mobile library properties](deployment-and-lifetime/app-lib-properties-edit.md): Configure app properties; Customize validation messages
- hw [Reviewing asset configurations](deployment-and-lifetime/asset-configurations.md): Review asset configurations
- hw [Set as secret](deployment-and-lifetime/set-as-secret.md): Set app setting secret
- ab [Managing OutSystems platform and apps](deployment-and-lifetime/intro--odc-manage-platform-app-lifecycle.md): App management covers platform oversight and application lifecycle tasks.

## Using ODC Portal and Studio
- hw [Open an oml file in ODC Studio](deployment-and-lifetime/open-oml-in-odc-studio.md): Export OML files from ODC Studio; Open OML files in ODC Studio
- ab [Building apps](deployment-and-lifetime/intro--odc-building-apps.md): ODC Studio overview
- ab [Deleting apps and libraries](deployment-and-lifetime/intro--odc-deleting-apps.md): Delete apps and libraries; Impact analysis report
- ab [ODC Studio command line](deployment-and-lifetime/odc-command-line.md): Compare locally saved apps; Merge locally saved apps; ODC Studio commands
- ab [OutSystems system requirements for ODC](deployment-and-lifetime/system-requirements.md): ODC setup requirements; App user requirements; ODC platform limits
- ab [UI overview of ODC Portal and ODC Studio](deployment-and-lifetime/overview-portal-studio.md): ODC Portal overview; ODC Studio overview

## Asset Repository API
- hw [Create an asset from scratch or from a template](deployment-and-lifetime/create-asset.md): Create asset via API
- hw [Delete the asset](deployment-and-lifetime/delete-asset.md): Delete asset via API
- hw [Get a list of available templates](deployment-and-lifetime/list-templates.md): List template assets
- hw [Releasing a library](deployment-and-lifetime/release-library.md): Release library via API
- ab [Asset Repository API](deployment-and-lifetime/asset-v1.md)

## ODC deployment inconsistencies
- fx [Guidance for deployment inconsistencies](deployment-and-lifetime/deployment-inconsistencies.md): Fix deployment inconsistencies; Impact analysis report
- hw [Change the order of your stages](deployment-and-lifetime/reorder-stages.md): Reorder pipeline stages; Stable stage identifiers
- hw [Change your built-in organization or stage subdomain](deployment-and-lifetime/change-subdomain.md): Change org subdomain; Change stage subdomain; Finalize subdomain switch
- hw [Change your organization or stage name](deployment-and-lifetime/rename-organization.md): Rename org or stage
- hw [Planning domain changes](deployment-and-lifetime/domain-planning.md): Finalize subdomain switch; Plan domains early; Rebuild native mobile apps after domain change

## Portfolio API management
- hw [Migrate from Portfolio API v1 to v2](deployment-and-lifetime/portfolio-v1-to-v2-migration.md): Migrate Portfolio API
- ab [Portfolio API v1 - deprecated](deployment-and-lifetime/portfolio-v1.md): Portfolio API v1 docs

## CI/CD pipelines
- fx [Production code hotfixes in ODC](deployment-and-lifetime/hotfixing-production-code.md): Apply production hotfix; Portback hotfix

## More pages
- hw [Create an app with AI in ODC Portal](deployment-and-lifetime/create-app.md): Mentor Web in OutSystems Developer Cloud (ODC) Portal generates apps from prompts;…
- ab [Shared responsibility model for ODC EU Sovereign Cloud](deployment-and-lifetime/esc-shared-responsibility.md): Understand how responsibility and data residency work in ODC EU Sovereign Cloud,…
