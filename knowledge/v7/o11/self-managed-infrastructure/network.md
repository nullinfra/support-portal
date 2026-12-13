---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/configuration_tool/network_tab/"}]
---

# Network tab

The **Network** taballows you to clear the current internal network settings, and allows you to define the IP address the front-end server registers in the deployment controller service.

## Internal network section

When developing your applications, you can set resources such as web flows (groups of screens), and web services to be available only within your internal network. This configuration is [defined in Service Center](../identity-users-security/configure-internal-network.md).

However, you may inadvertently define an Internal Network configuration that blocks you from accessing Service Center altogether. In that case, use the **Clear Internal Network Settings** button to clear all internal network settings currently defined.

**Warning:** When you clear your internal network settings, your internal applications are accessible from any origin.

## Front-end registration

You can configure the IP address that the front-end server registers in the deployment controller service. This setting is useful for servers with multiple network adapters, allowing you to select on which network the OutSystems services communicate with each other.

| Configuration | Description | Default value |
| --- | --- | --- |
| Local IP Address | The list displays all IPs available for the front-end server you are configuring. | `(automatic)` |
