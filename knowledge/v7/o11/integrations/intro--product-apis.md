---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_apis/"}]
---

# OutSystems APIs

OutSystems provides APIs that allow you to extend the capabilities of your applications. With these APIs you can integrate your applications with external systems, and programmatically access OutSystems features.

Check here the available APIs:

## Business Processes

| API Name | Available As | Description |
| --- | --- | --- |
| [BPT API](../workflows-and-bpt/bpt-api.final.md) | Referenced extension | Provides functionality to manage processes and activities. |
| [Processes API](../workflows-and-bpt/processes-api.md) | Referenced system module | Allows you to get information from the OutSystems data model to customize and extend the design of your processes. |
| [EPA TaskBox API](../workflows-and-bpt/epa-taskbox-api.final.md) | Referenced module | Provides access to the BPT taskbox, allowing you to extend its functionality according to your specifications. |

## Charts

| API Name | Available As | Description |
| --- | --- | --- |
| [Charts API](../screens-blocks-and-events/charts-api.final.md) | Referenced module | Allows you to plot charts for the web and mobile devices. |

## Client-side Behavior

| API Name | Available As | Description |
| --- | --- | --- |
| [outsystems.api.preloader API](../data/outsystems-api-preloader-api.md) | Referenced extension and JavaScript file | A JavaScript API that allows you to prefetch static resources (css, js, png, gif. jpg, jpeg, woff) for a list of modules. |
| [outsystems.api.requestInfo API](../identity-users-security/outsystems-api-requestinfo-api.md) | Predefined JavaScript object | A JavaScript API that provides methods to get information about the current request and session. |

## Database

| API Name | Available As | Description |
| --- | --- | --- |
| [DbCleaner API](../self-managed-infrastructure/dbcleaner-api.final.md) | Referenced module | Provides you the actions to drop tables and columns in the database related with entities, attributes, or module versions. |
| [PlatformRuntime API](../data/platformruntime-api.final.md) | Referenced extension | Allows your applications to switch the database connection in runtime. |
| [RuntimePublic.Db API](../data/intro--product-runtimepublic-db.md) | .NET classes | Allows your extensions modules to call the databases configured in the environment console. |

## Emails

| API Name | Available As | Description |
| --- | --- | --- |
| [Emails API](../logic/emails-api.md) | Referenced system module | Allows you to access data about your Emails. |

## End User Management

| API Name | Available As | Description |
| --- | --- | --- |
| [Users API](../logic/users-api.final.md) | Referenced module | Allows you to programmatically manage OutSystems Users and Roles. |

## Infrastructure and IT Users management

| API Name | Available As | Description |
| --- | --- | --- |
| [LifeTime API](../deployment-and-lifetime/lifetime-deployment-api-v2.final.md) | REST API | Allows you to manage applications, modules, environments and deployments of your OutSystems infrastructure. |
| [LifeTime Services API](../identity-users-security/lifetime-services-api.final.md) | SOAP web services | Provides you functionality to manage the infrastructure made available by OutSystems. |
| [LifeTime SDK](../deployment-and-lifetime/lifetime-sdk.final.md) | Referenced module | API for extending the LifeTime functionality including developing your own plug-ins. |

## Integration

| API Name | Available As | Description |
| --- | --- | --- |
| [BinaryData API](../data/binarydata-api.final.md) | Referenced extension | API to manipulate binary content such as conversions from and to Text or Base64 Text, encoding conversion, binary content length, and binary data comparison. |
| [EnhancedWebReferences API](enhancedwebreferences-api.final.md) | Referenced extension | API to dynamically change Web Service and Web Reference URLs, SOAP headers, credentials, and proxies.
Applicable to exposed SOAP Web Services and consumed SOAP Web Services that were upgraded to OutSystems 11. |
| [HTTPRequestHandler API](httprequesthandler-api.final.md) | Referenced extension | API with functionality to allow you to manipulate HTTP Requests and Responses. |
| [REST Extensibility API](rest-extensibility-api.md) | .NET classes | API that enables you to access the content of requests and responses used by methods consumed from other REST APIs. |
| [SAP Extensibility API](../data/sap-extensibility-api.md) | .NET libraries | API that enables you to customize your connection and calls to SAP remote functions through an extension. |
| [SOAP Extensibility API](soap-extensibility-api.md) | .NET classes | API that enables you to modify the SOAP connection, request and/or response message using .NET code.
Applicable to consumed SOAP Web Services created in OutSystems 11. |

## Monitoring and Traceability

| API Name | Available As | Description |
| --- | --- | --- |
| [Asynchronous Logging API](../outsystems-cloud/asynchronous-logging-api.final.md) | Referenced extension | Provides a highly scalable mechanism to perform logging. |
| [PerformanceMonitoring API](../runtime-and-performance/performancemonitoring-api.md) | REST API | Provides you REST API methods to retrieve or register request events of your applications. Request events contain metrics about the user experience of your applications. |

## Scripting

| API Name | Available As | Description |
| --- | --- | --- |
| [IncludeJavaScript API](../screens-blocks-and-events/includejavascript-api.final.md) | Referenced extension | Allows you to programmatically include JavaScript snippets in all Web Screens. |
| [JavaScript API](../screens-blocks-and-events/intro--product-javascript.md) | Predefined JavaScript objects | Allows you to call OutSystems specific actions and act upon mobile app events in your JavaScript code, to tweak and customize the mobile app experience of the final user. |

## System Actions

| API Name | Available As | Description |
| --- | --- | --- |
| [System Actions](../logic/system-actions.final.md) | Referenced system module | Contains client and server actions that allow you to operate on system elements like lists and activities. |

## Security and Cryptography

| API Name | Available As | Description |
| --- | --- | --- |
| [PlatformPasswordUtils API](../identity-users-security/platformpasswordutils-api.final.md) | Referenced extension | Provides you actions for validating and securely storing passwords in the database, compliant with established cryptographic practices. |
| [Sanitization API](../identity-users-security/sanitization-api.final.md) | Referenced extension | Provides methods to avoid code injection in HTML, JavaScript and SQL snippets that need to include untrusted content, i.e., content gathered from end users. |

## Text

| API Name | Available As | Description |
| --- | --- | --- |
| [Text API](../logic/text-api.final.md) | Referenced extension | Provides functionality to manipulate texts as, for example: search and replace using a regular expression, split, join, or format DateTimes. |
