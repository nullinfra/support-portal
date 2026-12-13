---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_apis/code_quality_api/"}]
---

# Code Quality API

Code Quality API helps you manage technical debt, allowing you to use its data in third-party tools. This enables you to:

* Integrate technical debt data from [Code Quality](intro--product-manage-tech-debt.md) with other technical debt and BI tools you already use.

* Use technical debt data as a quality gate of an automated CI/CD pipeline. This ensures that deploys meet a predefined technical debt value.

Note: New findings are only processed every 12 hours.

To authenticate your API requests, follow the guidelines in the [Code Quality API authentication](aims-api-authentication.md) article.

**Findings page URL integration**: ApplicationGUID and TeamId parameters (case sensitive) can be passed to Code Quality's findings page to automatically set corresponding Teams and Apps filters. TeamId parameter should map to team ExternalId field returned in the API.

## Access the Swagger file

You can access the **Swagger file** from the [Code Quality API page](https://codequality.outsystems.com/CodeQualityAPI/rest/V1/):

# V1

Base URL: /CodeQualityAPI/rest/V1/,
Version: 1

Provides technical debt details of an OutSystems infrastructure.

Schemes:
https

## Summary

| Path | Operation | Description |
| --- | --- | --- |
| [/TechnicalDebt_Application](#path--TechnicalDebt_Application) | [GET](#operation--TechnicalDebt_Application-get) | Retrieves a list of applications and modules, with technical debt information. |
| [/TechnicalDebt_Category](#path--TechnicalDebt_Category) | [GET](#operation--TechnicalDebt_Category-get) | Retrieves the list of pattern categories, to be used as reference in other methods. |
| [/TechnicalDebt_LastAnalysisDate](#path--TechnicalDebt_LastAnalysisDate) | [GET](#operation--TechnicalDebt_LastAnalysisDate-get) | Retrieves the date and time when the last analysis was performed. |
| [/TechnicalDebt_Level](#path--TechnicalDebt_Level) | [GET](#operation--TechnicalDebt_Level-get) | Retrieves the list of technical debt levels, to be used as reference in other methods. |
| [/TechnicalDebt_Team](#path--TechnicalDebt_Team) | [GET](#operation--TechnicalDebt_Team-get) | Retrieves a list of teams and their associated applications, to be used as reference in other methods. |

## Paths

### GET **/TechnicalDebt_Application**

Tags:
V1

Retrieves a list of applications and modules, with technical debt information.

| | | | | |
| --- | --- | --- | --- | --- |
| ApplicationGUID | Optional filter by application guid. | query | string | |
| ModuleGUID | Optional filter by module guid. | query | string | |
| Date | Optionally request data for a specific date. If absent, the call returns the most recent data available. | query | string (date) | |
| Limit | Maximum number of applications to return. Defaults to 20. The maximum allowed is 200. | query | integer (int32) | |
| Offset | Starting position from which to return the results. Defaults to 0. | query | integer (int32) | |

application/json

200 OK
: List of applications and modules, with technical debt information.

    [ApplicationTechnicalDebt](#/definitions/ApplicationTechnicalDebt)

400 Bad Request
: Missing authentication headers, or parameters out of bounds.

    [Exception](#/definitions/Exception)

401 Unauthorized
: Invalid credentials

    [Exception](#/definitions/Exception)

403 Forbidden
: Infrastructure is inactive, or the Code Quality API feature isn't licensed.

    [Exception](#/definitions/Exception)

404 Not Found
: - No data available for the requested date
    - No application found with a key matching the Application input parameter
    - No module found with a key matching the Module input parameter

    [Exception](#/definitions/Exception)

429 Too many requests
: The customer has exceeded their request quota.

    [Exception](#/definitions/Exception)

500 Internal Server Error
: The data analysis for the requested date was unsuccessful; other internal problems (customer should contact OutSystems support if the problem persists).

    [Exception](#/definitions/Exception)

503 Service Unavailable
: The data for the requested date is currently being analyzed. The server includes a Retry-After header in the response.

    [Exception](#/definitions/Exception)

### GET **/TechnicalDebt_Category**

Tags:
V1

Retrieves the list of pattern categories, to be used as reference in other methods.

application/json

200 OK
: List of categories and the patterns they contain.

    [CategoryTechnicalDebt](#/definitions/CategoryTechnicalDebt)

400 Bad Request
: Missing authentication headers.

    [Exception](#/definitions/Exception)

401 Unauthorized
: Invalid credentials

    [Exception](#/definitions/Exception)

403 Forbidden
: Infrastructure is inactive, or the Code Quality API feature isn't licensed.

    [Exception](#/definitions/Exception)

429 Too many requests
: The customer has exceeded their request quota.

    [Exception](#/definitions/Exception)

500 Internal Server Error
: Other internal problems (customer should contact OutSystems support if the problem persists).

    [Exception](#/definitions/Exception)

### GET **/TechnicalDebt_LastAnalysisDate**

Tags:
V1

Retrieves the date and time when the last analysis was performed.

application/json

200 OK
: Infrastructure information, including the last analysis date.

    [InfrastructureInfo](#/definitions/InfrastructureInfo)

400 Bad Request
: Missing authentication headers.

    [Exception](#/definitions/Exception)

401 Unauthorized
: Invalid credentials

    [Exception](#/definitions/Exception)

403 Forbidden
: Infrastructure is inactive, or the Code Quality API feature isn't licensed.

    [Exception](#/definitions/Exception)

429 Too many requests
: The customer has exceeded their request quota.

    [Exception](#/definitions/Exception)

500 Internal Server Error
: Other internal problems (customer should contact OutSystems support if the problem persists).

    [Exception](#/definitions/Exception)

### GET **/TechnicalDebt_Level**

Tags:
V1

Retrieves the list of technical debt levels, to be used as reference in other methods.

application/json

200 OK
: List of technical debt levels.

    [TechnicalDebtLevels](#/definitions/TechnicalDebtLevels)

400 Bad Request
: Missing authentication headers.

    [Exception](#/definitions/Exception)

401 Unauthorized
: Invalid credentials

    [Exception](#/definitions/Exception)

403 Forbidden
: Infrastructure is inactive, or the Code Quality API feature isn't licensed.

    [Exception](#/definitions/Exception)

429 Too many requests
: The customer has exceeded their request quota.

    [Exception](#/definitions/Exception)

500 Internal Server Error
: Other internal problems (customer should contact OutSystems support if the problem persists).

    [Exception](#/definitions/Exception)

### GET **/TechnicalDebt_Team**

Tags:
V1

Retrieves a list of teams and their associated applications, to be used as reference in other methods.

| | | | | |
| --- | --- | --- | --- | --- |
| Team | Optional filter by team external id. | query | string | |

application/json

200 OK
: List of teams and their associated applications.

    [TeamTechnicalDebt](#/definitions/TeamTechnicalDebt)

400 Bad Request
: Missing authentication headers.

    [Exception](#/definitions/Exception)

401 Unauthorized
: Invalid credentials

    [Exception](#/definitions/Exception)

403 Forbidden
: Infrastructure is inactive, or the Code Quality API feature isn't licensed.

    [Exception](#/definitions/Exception)

429 Too many requests
: The customer has exceeded their request quota.

    [Exception](#/definitions/Exception)

500 Internal Server Error
: Other internal problems (customer should contact OutSystems support if the problem persists).

    [Exception](#/definitions/Exception)

## Schema definitions

### ApplicationDetails: object

Application details with its modules and findings.

GUID: string
: Unique application identifier.

Name: string
: Application name.

LevelGUID: string
: Unique identifier of the application's technical debt level.

Findings: object[]
: Technical debt - list of finding counts per pattern.

    [PatternFinding](#/definitions/PatternFinding)

Modules: object[]
: List of modules and their technical debt.

    [ModuleDetails](#/definitions/ModuleDetails)

### ApplicationTechnicalDebt: object

Applications, modules and their technical debt.

InfrastructureInfo: [InfrastructureInfo](#/definitions/InfrastructureInfo)

Applications: object[]
: Applications, modules and their technical debt.

    [ApplicationDetails](#/definitions/ApplicationDetails)

Page: [Page](#/definitions/Page)

### CategoryDetails: object

Category details and its patterns.

GUID: string
: Unique category identifier.

Name: string
: Category name.

Patterns: object[]
: List of patterns belonging to this category.

    [PatternDetails](#/definitions/PatternDetails)

### CategoryTechnicalDebt: object

Technical debt categories and their patterns.

InfrastructureInfo: [InfrastructureInfo](#/definitions/InfrastructureInfo)

Categories: object[]
: List of categories and their code patterns.

    [CategoryDetails](#/definitions/CategoryDetails)

### Exception: object

Exception details.

Errors: string[]
: string

    Full detail of the error

StatusCode: integer 500
: Status code raised with the error.

### InfrastructureInfo: object

Infrastructure information.

ActivationCode: string
: Activation Code.

LastAnalyzedOn: string (date-time)
: Date and time of the last analysis.

    ```
    "2014-12-31T23:59:59.938Z"
    ```

### Level: object

Technical debt level.

GUID: string
: Unique identifier of the technical debt level.

Name: string
: Name of technical debt level.

### ModuleDetails: object

Module details and its patterns.

GUID: string
: Unique identifier of the module.

Name: string
: Module name.

LevelGUID: string
: Unique identifier of the module's technical debt level.

Findings: object[]
: Technical debt - list of finding counts per pattern.

    [PatternFinding](#/definitions/PatternFinding)

### Page: object

Pagination information.

Limit: integer (int32)
: Maximum number of records returned.

Offset: integer (int32)
: Offset of the first record in this page.

NextPageOffset: integer (int32)
: Offset of the first record in the next page.

TotalResults: integer (int32)
: Total count of results in the result set.

TotalPages: integer (int32)
: Total number of pages in the result set.

### PatternDetails: object

Code pattern details.

GUID: string
: Unique pattern identifier.

Name: string
: Pattern name.

### PatternFinding: object

Technical debt of the code pattern.

CategoryGUID: string
: Unique identifier of the pattern's category.

PatternGUID: string
: Unique identifier of the pattern.

Count: integer (int64)
: Count of findings for the current pattern.

    ```
    1234567891234567
    ```

### TeamApplicationInfo: object

Unique application identifier of a team.

GUID: string
: Unique identifier of the application.

### TeamDetails: object

Team details and its applications.

ExternalId: string
: The team's external id (ID in LifeTime), which acts as a unique identifier.

Name: string
: The name of the team.

Applications: object[]
: List of applications which belong to this team.

    [TeamApplicationInfo](#/definitions/TeamApplicationInfo)

### TeamTechnicalDebt: object

List of teams and their applications.

InfrastructureInfo: [InfrastructureInfo](#/definitions/InfrastructureInfo)

Teams: object[]
: List of teams and their applications.

    [TeamDetails](#/definitions/TeamDetails)

### TechnicalDebtLevels: object

List of technical debt levels.

InfrastructureInfo: [InfrastructureInfo](#/definitions/InfrastructureInfo)

Levels: object[]
: List of technical debt levels.

    [Level](#/definitions/Level)
