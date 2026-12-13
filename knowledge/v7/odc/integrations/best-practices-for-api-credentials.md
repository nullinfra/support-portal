---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_apis/api_authentication_and_authorization/best_practices_for_keeping_api_credentials_secure/"}]
---

# Best practices for keeping API credentials secure

Here are some best practices for storing and using the OAuth client credentials.

* Securely store client credentials (client ID and client secret) in environment variables or a secure storage system. OutSystems recommends using a storage mechanism intended to store sensitive data on the platform that you are using. Avoid hardcoding them directly into the app code or configuration files.

* Limit access to API Clients to only those who require managing them. Use role-based access controls (RBAC) to restrict access within your organization.

* Limit the use of client credentials to only trusted and secure environments. Avoid sharing client credentials across multiple applications or services unless necessary.

* Educate developers about securing client credentials and following best practices for OAuth client authentication. Provide training on secure coding practices and guidelines for handling sensitive information.
