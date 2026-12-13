---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/monitoring_and_troubleshooting_apps/manage_technical_debt/how_to_use_a_proxy_to_connect_to_code_quality/"}]
---

# How to use a proxy to connect to Code Quality

AI Mentor Studio is now Code Quality.

The Code Quality plugin can use a forward proxy while connecting to the Code Quality Software as a Service (SaaS).

## Prerequisites

Before configuring the proxy in Code Quality, make sure that the following requirements are met:

* Your infrastructure uses **version 4.0 or higher** of the **Code Quality probes**.

## Configure the forward proxy

To configure the proxy, follow these steps:

1. Go to the Code Quality LifeTime plugin (`https://<lifetime_environment>/CodeQualityProbe/`) and select **Configuration**.

1. In the **Configuration** screen, turn on the **Proxy authentication** toggle.

1. In the **Proxy configuration** section, enter the proxy URL and the credentials.

1. Select **Save and update**.

After these steps the Code Quality plugin uses the proxy you configured when connecting to the Code Quality SaaS.
