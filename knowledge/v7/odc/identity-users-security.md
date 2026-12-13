---
type: Navigation
---

# Identity, users and security
See also: [Architecture, quality and ways of working](architecture-and-quality.md), [Runtime, monitoring and performance](runtime-and-performance.md), [Logic](logic.md)

## Known incidents
- [Password Reset logic does not work for some users](identity-users-security/im-1712.md): Password Reset doesn't work in applications, Issues with System Actions, undefined value…

## Errors and warnings
- [Authentication and authorization errors](identity-users-security/intro--support-identity.md)

## Authentication
- fx [Best Practices for external identity provider login in mobile apps](identity-users-security/best-practices-external-idp-login-mobile-apps.md): Mobile external IdP login
- fx [Manage identity providers](identity-users-security/manage-external-idps.md): Avoid IdP lockout; Remove built-in IdP; Replace external IdP
- fx [Passwords](identity-users-security/passwords.md): Password recovery flow; Passwords
- hw [Add a SAML 2.0 identity provider](identity-users-security/configure-saml2.md): Add SAML 2.0 provider; SAML endpoint access; SAML single logout
- hw [Add a social identity provider with accelerators](identity-users-security/configure-social-accelerators.md): Add social accelerator; Social accelerator info
- hw [Add an OpenID Connect identity provider](identity-users-security/configure-openid-connect.md): Add OIDC provider
- hw [Add Microsoft Entra ID for use as external identity provider](identity-users-security/azure-ad.md): Configure Microsoft Entra
- hw [Add Okta for use as an external identity provider](identity-users-security/okta.md): Configure Okta IdP
- hw [Assign an external identity provider](identity-users-security/assign-idp.md): Assign external IdP
- hw [Bypass the built-in login screen and redirect to an external provider](identity-users-security/apps-delete-login-screen.md): Authentication actions; External login redirect
- hw [Configure user session](identity-users-security/configure-user-session.md): Refresh token rotation
- hw [Configuring authentication with external identity providers](identity-users-security/intro--odc-external-idps.md): External IdP system limits; IdP assignment scopes; Self-hosted IdP requirements
- hw [Create a user and assign a role using REST APIs](identity-users-security/create-user-assign-role.md): Create user & assign role via API
- hw [Getting started with ODC EU Sovereign Cloud](identity-users-security/esc-get-started.md): Configure EU IdP
- hw [Grant and revoke user roles](identity-users-security/grant-and-revoke-user-roles.md): Assign asset-scope roles; Assign end-user roles; Assign org-scope role
- hw [Managing authorization and authentication for end-users](identity-users-security/intro--odc-end-users.md): Authentication management overview; Built-in member workflow; IdP member workflow
- hw [Modify the built-in login screen for external provider login](identity-users-security/apps.md): Authentication actions; Custom auth screens
- hw [Single sign-on](identity-users-security/sso.md): Custom auth screens; External IdP concepts
- ab [Architecture of authentication and authorization mechanism](identity-users-security/identity.md): Authentication management overview; ODC authorization flow; Token lifecycle
- ab [Authentication system actions](identity-users-security/auth.md): Authentication actions
- ab [Custom authentication flows](identity-users-security/custom-auth.md): Custom auth screens
- ab [Email verification and profile matching for external identity providers](identity-users-security/identity-claims-email-verification.md): Email matching edge cases; IdP email verification; IdP profile matching
- ab [Identity provider management with multiple portfolios](identity-users-security/portfolios-identity-providers.md): Avoid IdP lockout; IdP assignment scopes
- ab [OWASP A07 authentication failures in ODC](identity-users-security/owasp-a07-authentication-failures.md): External IdP system limits; Refresh token rotation
- ab [User management](identity-users-security/intro--odc-user-management.md): Authentication management overview; ODC access control overview; User management overview
- ab [User system actions](identity-users-security/user.md): Passwords; Register user actions; Update user email

## External access control
- fx [Database operation in the client-side logic of a screen](identity-users-security/database-operation-in-client-side.md): Secure client writes
- fx [Insecure usage of GetUserId function on client context](identity-users-security/insecure-usage-of-getuserid-on-client-context.md): Secure GetUserId use
- fx [Insecure usage of GetUserId in client Block parameters](identity-users-security/insecure-usage-of-getuserid-in-client-block-parameters.md): Protect block parameters
- fx [SQL injection](identity-users-security/sql-injection.md): Prevent SQL injection
- hw [Configure API access using an API client](identity-users-security/create-api-client.md): Copy API client credentials; Create API client; Edit API client permissions
- hw [Generate client secret](identity-users-security/generate-new-secret.md)
- hw [Manage IP filters](identity-users-security/filter-ip.md): IP filter groups; Manage IP filter groups
- hw [Suspend and resume access to API Client](identity-users-security/suspend-resume-access-api-client.md): Resume API client; Suspend API client
- hw [Token-based authentication for consumed REST APIs](identity-users-security/token-based-auth-consume-dev-pattern.md): Choose token flow; Manage token lifecycle; Protect access tokens
- ab [About the API client](identity-users-security/about-api-client.md): API client statuses; Create API client
- ab [Key management and JSON Web Keys (JWK)](identity-users-security/key-management-and-json-web-keys.md): Choose JWT key type; JWK rotation practices; Store signing keys
- ab [OWASP A05 injection in ODC](identity-users-security/owasp-a05-injection.md): Encode custom HTML and JavaScript; ODC injection defense overview; Prevent SQL injection
- ab [Sanitization](identity-users-security/sanitization.md): Use sanitization API
- ab [Security](../both/identity-users-security/intro.md): Explore articles on developing secure OutSystems applications and addressing known vulnerabilities.
- ab [Security](identity-users-security/security--odc-libraries.md): Data confidentiality actions; Data integrity and authenticity actions; JWT library actions
- ab [Token-based authentication for exposed REST APIs](identity-users-security/token-based-auth-expose-dev-pattern.md): Choose token flow; JWT security practices; Validate JWT in OnAuthentication

## Users in OutSystems
- hw [Classify end-users in ODC](identity-users-security/classify-users.md): Configure user domains
- hw [Create a verification code and password verification form](identity-users-security/create-validation-form.md): Build self-reg form; Finish user registration; Passwords; Validate password confirmation
- hw [Create email to send verification code](identity-users-security/email.md): Build verification email
- hw [Create logic to register a user](identity-users-security/logic.md): Handle signup errors; Register user actions
- hw [Create the Sign up screen](identity-users-security/screen.md): Create sign-up screen
- hw [Create, activate, deactivate, and delete users](identity-users-security/create-deactivate-and-delete-users.md): Create ODC users; Delete users; Manage user status
- hw [IdP and end-user group mapping](identity-users-security/end-user-group-mapping.md): Manage end-user group membership; Configure group claims
- hw [Manage end-user groups](identity-users-security/groups.md): Assign roles to an ODC end-user group; Manage end-user group membership; Create an ODC end-user group
- hw [Managing authorization and authentication for members (IT-users)](identity-users-security/intro--odc-it-users.md): Built-in member workflow; IdP member workflow
- ab [Best practices for user management in ODC](identity-users-security/best-practices-user-management.md): Manage end-user group membership; Avoid IdP lockout; Permission governance
- ab [Self-registration flow](identity-users-security/intro--odc-self-registration.md): Self-registration flow overview
- ab [User management with multiple portfolios](identity-users-security/portfolios-user-management.md): Centralized user access; Configure portfolio roles; End-users in portfolios

## Cloud shared responsibility model
- fx [Vulnerability RRCT-5465](identity-users-security/vulnerability-rrct-5465.md): Vulnerability disclosure
- hw [HIPAA compliance with ODC](identity-users-security/hipaa.md): HIPAA requirements; Achieve HIPAA compliance
- hw [Load and penetration tests on OutSystems Cloud](../both/identity-users-security/penetration-test-cloud.md): Authorize cloud testing
- hw [Managing platform infrastructure updates](identity-users-security/self-service-db-operations.md): Platform update notifications; Reschedule platform updates; Update lifecycle states
- hw [PCI compliance with ODC](identity-users-security/pci.md): Achieve PCI compliance
- ab [OutSystems Cloud shared responsibility model](../both/identity-users-security/cloud-shared-responsibility.md): Cloud customer duties; OutSystems cloud duties; Shared responsibility
- ab [OWASP A03 software supply chain failures in ODC](identity-users-security/owasp-a03-software-supply-chain-failures.md): Automatic app patching; ODC container image integrity
- ab [OWASP A04 cryptographic failures in ODC](identity-users-security/owasp-a04-cryptographic-failures.md): Cloud customer duties; ODC data protection
- ab [Security of OutSystems Developer Cloud](identity-users-security/security--odc-security.md): Automatic app patching; ODC data protection
- ab [Sentry for ODC](identity-users-security/sentry.md): Check Sentry subscription ODC; Sentry capabilities
- ab [SOC 2 customer responsibilities in ODC](identity-users-security/soc2-cuec.md): Cloud customer duties

## Governance principles
- hw [Asset creation governance](identity-users-security/asset-governance-intro.md)
- hw [Asset deletion governance](identity-users-security/asset-deletion-governance-intro.md)
- hw [Create and manage teams](identity-users-security/manage-teams.md): Create a team; Manage ODC team asset ownership; Manage ODC team members and roles
- hw [Manage asset permissions](identity-users-security/manage-asset-permissions.md)
- hw [Perform a deletion analysis](identity-users-security/perform-deletion-analysis.md): Asset deletion governance
- hw [Review the deletion analysis results](identity-users-security/review-deletion-analysis-results.md): Asset deletion governance
- hw [Roles and permissions for members (IT-users)](identity-users-security/roles--odc-user-management.md): Create a team; Create custom member role; Organizational roles overview; Cumulative permissions
- ab [Teams and asset ownership](identity-users-security/teams.md): Manage ODC team asset ownership; Manage ODC team members and roles

## User Roles
- fx [Screen Aggregates exposing system entities accessible by anyone](identity-users-security/screen-aggregates-exposing-system-entities-on-anonymous-screens.md): Secure anonymous screens
- fx [Server call exposed on a screen accessible to everyone](identity-users-security/server-call-exposed-on-anonymous-screen.md): Secure anonymous screens
- fx [Visible disabled Button](identity-users-security/visible-disabled-button.md): Check role actions ODC
- hw [How OutSystems helps you address OWASP top 10](../both/identity-users-security/app-security-owasp-top-10.md): Learn how OutSystems 11 (O11) and OutSystems Developer Cloud (ODC) help you…
- hw [Secure your app with end-user roles](identity-users-security/secure-app-with-roles.md): Add role in ODC Studio; Assign end-user roles; Restrict logic with roles
- ab [App-to-server communication and security](../both/identity-users-security/app-server-communication.md): REST endpoint permissions; Secure data in transit
- ab [OWASP A01 broken access control in ODC](identity-users-security/owasp-a01-broken-access-control.md): Check role actions ODC; IP filter groups; Token lifecycle
- ab [Roles](identity-users-security/roles--odc-built-in-functions.md): Check user role in code; Get authenticated user id

## Content security policy
- fx [Impacts of removing unsafe directives](identity-users-security/impacts-removing-unsafe-directives.md): CSP directive impacts
- hw [Content security policy](identity-users-security/configure-csp.md): Configure CSP for iOS; CSP misconfiguration risks; CSP mobile app propagation
- hw [Implement content security policy](identity-users-security/implement-csp.md): Activate CSP for a stage; Configure CSP directive values; CSP default and required values
- ab [Cookies in ODC](identity-users-security/cookies.md): Uses cookies to enhance user experience and gather metrics, complying with EU…
- ab [OWASP A02 security misconfiguration in ODC](identity-users-security/owasp-a02-security-misconfiguration.md): ODC Content Security Policy; OutSystems security approach
- ab [OWASP A08 software or data integrity failures in ODC](identity-users-security/owasp-a08-software-data-integrity-failures.md): Configure CSP directive values; ODC AppShield protection; ODC container image integrity
- ab [OWASP A10 mishandling of exceptional conditions in ODC](identity-users-security/owasp-a10-mishandling-exceptional-conditions.md): ODC exception handling in OutSystems Developer Cloud (ODC) covers rollbacks, REST errors,…

## Security fundamentals
- ab [OWASP A06 insecure design in ODC](identity-users-security/owasp-a06-insecure-design.md): Insecure design basics; Shared responsibility
- ab [OWASP A09 security logging and alerting failures in ODC](identity-users-security/owasp-a09-security-logging-alerting-failures.md): Delayed breach detection; Shared responsibility
- ab [OWASP Top 10:2025 coverage in ODC](identity-users-security/owasp-top-10-coverage.md): OWASP top 10 lists; OutSystems security approach; Shared responsibility

## More pages
- hw [Accessible Rich Internet Applications roles and attributes](identity-users-security/aria-roles-and-attributes.md): ARIA roles and attributes in OutSystems Developer Cloud (ODC) let you add…
