---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/integration_with_external_systems/artificial_intelligence/the_azure_resources_reference/"}]
---

# The Azure resources reference

This document lists the Azure resources you need for OutSystems AI components and connectors. The number of resources depends on the use case.

## Components

The list of the OutSystems AI components and the Azure resources they use.

### Chatbot

The chatbot component uses the following components:

* Bot Service (Web App Bot)
* Bot Framework
* QnA Maker Service
* QnA Maker Knowledge Base

## Connectors

The list of the OutSystems AI connectors and the Azure resources they use.

### Language Analysis

* Requires a **Cognitive Services** resource.

### Azure Bot Framework Connector

* Requires **Web App Bot**.

### Azure Cognitive Services Connector

* Requires **Cognitive Services**.

### Azure LUIS Connector

* Requires **Language Understanding**.
* Requires **Language Understanding app** created in the LUIS.ai portal.

### Azure QnA Maker Connector

* Requires **QnA Maker**.
* Requires **QnA Knowledge Base** created in QnA Maker portal.

### Azure ML Connector

* Requires a **Predictive Experiment** created in Azure ML Studio.
