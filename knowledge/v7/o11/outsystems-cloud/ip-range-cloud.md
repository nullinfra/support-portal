---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/setup_outsystems_infrastructure_and_platform/setting_up_outsystems/outsystems_11_network_requirements/find_out_internal_ip_address_range_of_your_outsystems_cloud/"}]
---

# Find out internal IP address range of your OutSystems Cloud

The internal IP address range of your OutSystems Cloud is an IPv4 address range with `a.b.c.0/24` format.
The network part of the internal IP address range, `a.b.c`, can be obtained from the IP address of a front end Server in one of your environments.
Follow these steps:

1. Open Service Center for one of the environments in your OutSystems Cloud.

1. In the **Monitoring** tab, select **Environment Health** and check the **IP Address** of one of your **Front-end Servers**.

    The internal IP address range of your OutSystems Cloud is `a.b.c.0/24`, where `a.b.c` are the first three parts of the IP address of the front end server.

Example
: If the IP address of your front end server is `10.8.2.111`, your OutSystems Cloud internal IP range is `10.8.2.0/24`.
