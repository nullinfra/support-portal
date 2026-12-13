---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/setup_outsystems_infrastructure_and_platform/setting_up_outsystems/cache_invalidation_in_outsystems_11/install_and_configure_rabbitmq_using_the_command_line/"}]
---

# Install and configure RabbitMQ using the command-line

You can install and configure RabbitMQ via command-line instead of using Configuration Tool.

Do the following:

1. Ensure that your `server.hsconf` has a valid `CacheInvalidationConfiguration` section;

1. _(Optional)_ If you are installing RabbitMQ for the first time, you can create the `%ALLUSERSPROFILE%\RabbitMQ\advanced.config` configuration file before proceeding with the service installation in the next step. This is useful if you want to [enable TLS communications](enable-tls.md).

1. Open a command-line console (run as Administrator) and change to the OutSystems platform installation folder (by default, `C:\Program Files\OutSystems\Platform Server`).

1. Run the following command:
    `ConfigurationTool.exe /CreateUpgradeCacheInvalidationService`
