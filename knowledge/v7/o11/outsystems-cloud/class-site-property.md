---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/data/handling_data/site_property/"}]
---

# Site property

A site property is a global variable that has a constant value, or a value that doesn't change often.

By design, site property values have a limit of 2000 characters. The usable number of characters of a site property value can be less than 2000 characters depending on different scenarios:

* It's set as a secret site property.
* The encoding of the value.
* The platform's database character encoding configuration.

## Secret site property

To avail of the secret site property functionality, the following is required:

* LifeTime 11.20.1
* Platform Server 11.25.0
* Service Studio 11.54.35

If you're storing sensitive information, such as passwords or an access token, set the **Is secret** property to **True**. For secret site properties, the length of the data may increase due to the encryption.

When changing a site property from secret to non-secret or vice-versa, the effective value is cleared. Thus, the new value must be set in Service Studio or in Service Center.

## How to use site properties {#how-to-use}

### Example 1 - Define the max records of an aggregate {#example-1}

In this example, there's a screen with an aggregate named **GetEmployees**. This aggregate retrieves records from an Employee entity, with a default maximum records. The maximum records is defined by a site property named MaxRecords.

1. On the **Data** tab, right-click **Site Properties** and select **Add Site Property**.

1. Set the site property's **Name** to `MaxRecords` and its **Data Type** to `Integer`. On the **Default Value** property, enter `10`.

1. Select the **GetEmployees** aggregate and set the **Max. Records** to `Site.MaxRecords`.

1. Click the **1-Click Publish** button to publish your app, and then click **Open in browser**.

1. Open a screen that uses the **GetEmployees** aggregate. Check that the retrieved records are 10 or less.

1. In **Service Studio**, click **Module Management in Service Center...**.

1. In **Service Center**, make sure you're on the correct module. If you're not, click **Factory** and then **Modules**, and select your module.

1. Click **Site Properties** and check that it lists the **MaxRecords** site property.

1. Click **MaxRecords**, then change its **Effective Value** to `5`. By doing this, you're changing the MaxRecords' value at runtime and the aggregate now retrieves 5 records instead of the default 10.

1. Click **Apply** and then refresh your app's page. The MaxRecords displayed must adopt the new value.

### Example 2 - Store the credentials of a service {#example-2}

In this example, there's an integration with an external service, where the service credentials, such as password, must be protected.

1. On the **Data** tab, right-click **Site Properties** and select **Add Site Property**.

1. Set the site property's **Name** to **ServicePassword** and the **Data Type** to **String**.

1. Set the **Is Secret** property to **Yes**.

1. Use the **ServicePassword** site property in your integration logic.

1. In Service Studio, click **Module Management in Service Center....**

1. In Service Center, ensure you are on the correct module. If you're not, go to **Factory** -> **Modules** and select your module.

1. Click **Site Properties** and check that it lists the **ServicePassword** site property.

1. Click **ServicePassword** and change the **Effective Value** to the service password.

    By doing this, you enforce the password value for that site property. No other users can see the value.

1. Click **Apply** and then test your integration implementation.

### Example 3 - Store a long private key {#example-3}

In this example, there's a RSA private key that must be protected. As secret site properties are encrypted before being stored, the length of the data may increase and hit the 2000 character limit. Thus, using them to store long private keys is **not recommended**.

To store private keys for use within your applications, follow this general guideline:

1. Create a Key Encryption Key (KEK).
    * A standard size for a KEK is 256 bits using the AES algorithm, which comfortably fits into a secret site property.
1. Use the KEK to encrypt the long private key.
1. Store the KEK as a secret site property.
1. Store the encrypted long private key in an appropriately sized database column.

This ensures the secret site property stays below the character limit.

## Properties

| Name | Description | Mandatory | Default value | Observations |
| --- | --- | --- | --- | --- |
| Name | Identifies an element in the scope where it is defined, like a screen, action, or module | Yes | | |
| Description | Text that documents the element | No | | Useful for documentation purposes. The maximum size of this property is 2000 characters. |
| Data Type | The data type of the site property | Yes | | |
| Is Secret | Encrypts the value at rest and masks it in management consoles. Once set, the value can't be retrieved or displayed. Use this for passwords, tokens, and other sensitive configuration values. | | No | A site property with the Is Secret property enabled doesn't have a default value. When a secret site property is published for the first time, its effective value is empty and must be set in Service Center. |
| Default Value | Initial value of this element. If undefined, the default value of the data type is used. | No | | Does not apply to site properties that have the Is Secret property enabled. |
| Is Multi-tenant | Set to Yes to enable multi-tenancy for this specific element. Overrides the multi-tenancy definitions inherited from the module. | No | | |
