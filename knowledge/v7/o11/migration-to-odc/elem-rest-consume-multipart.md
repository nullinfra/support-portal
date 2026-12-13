---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/asset_consuming_rest_api_with_multipart_request/"}]
---

# Asset consuming REST API with multipart request

Currently, ODC doesn't support consuming REST APIs with a multipart/form-data request format. If your ODC asset is mapped to O11 apps that [consume a REST API with a multipart or form data method](../integrations/consume-multipart-form-data.md), you can't proceed with the conversion of that asset.

## How to solve

If you want to convert the ODC asset, you must delete this pattern in O11 before proceeding with the code conversion to ODC.

### Solve in O11

To proceed with the conversion of the ODC asset, remove the consumed REST API call that uses a multipart request from your O11 app.

If you want to keep the same REST integration after converting your app to ODC, implement an alternative way to consume the REST API. ODC doesn't yet support the multipart/form-data request format.

In ODC, you can create the body of a multipart/form-data message using the Forge components [Multipart/form-data (ODC)](https://www.outsystems.com/forge/component-overview/16944/multipart-form-data-odc) and [MultipartFormDataParser (ODC)](https://www.outsystems.com/forge/component-overview/16945/multipartformdataparser-odc). Please note that these components are not supported by OutSystems.
