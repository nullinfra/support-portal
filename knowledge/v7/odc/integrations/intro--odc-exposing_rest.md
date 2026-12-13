---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/integration_with_external_systems/exposing_rest_apis/"}]
---

# Exposing REST APIs

OutSystems allows you to [expose methods using a REST API](expose-a-rest-api.md). These methods can be organized under multiple REST APIs.

If you want to **consume** a REST API, check [Consume REST APIs](intro--odc-consume_rest.md).

In a multi-portfolio organization, exposing a REST API is a common way to share data across portfolios. Apps in different portfolios don't share public elements from apps (service actions, entities).

For more information, refer to [Asset portfolios](../architecture-and-quality/portfolios-overview.md#whats-shared-and-portfolio-scoped).

For a high-level guidance on securing exposed REST APIs with JWT-based token authentication, refer to [Token-based authentication for exposed REST APIs](../identity-users-security/token-based-auth-expose-dev-pattern.md).

## REST API method flow

When a request to your REST API Method is received, OutSystems executes the following flow:

1. **OnRequest():** OnRequest callback allows you to run logic over the requests after receiving them.
1. **OnAuthentication():** OnAuthentication callback allows you to add basic authentication or custom authentication to requests.
1. **Parameters Deserialization and Validation:** Deserialization of the input parameters and validation of the data types, mandatory values, etc.
1. **Execute Method:** Executes the action that implements the REST API Method.
1. **Parameters Serialization:** Serialization of the output parameters to return in the response.
1. **OnResponse():** OnResponse callback allows you to run logic over the responses before sending them. It is always executed, even in an error situation.
