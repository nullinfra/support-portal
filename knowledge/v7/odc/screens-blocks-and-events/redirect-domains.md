---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/seo_best_practices/redirect_domains/"}]
---

# Redirect domains

To set an app as the entry point for a custom domain root URL without a reverse proxy or CDN, refer to [Default app for a custom domain](../deployment-and-lifetime/default-app-for-domain.md).

This page provides a suggestion on how to achieve improved SEO performance with ODC Applications using third party tools as a workaround and isn't an official supported product offering.

Please be aware of existing [Platform Limits](../deployment-and-lifetime/system-requirements.md#platform-limits) and that Platform changes can subject unsupported workarounds to breaking changes without warning.

For SEO purposes and end-user friendliness, allow an end-user to navigate to a root domain and access a default ODC app.

Achieve this by using a reverse proxy or CDN.

Due to technical limitations you can't use **Amazon CloudFront** for this workaround.

Refer to [Improve SEO with prerendering](improve-seo-prerendering.md#domain) which outlines how to configure the reverse proxy Nginx in front of ODC.

Using a reverse proxy or CDN, you can redirect a root domain or other subdomain, e.g., example.com to a default ODC app located at `www.example.com/appx/home` (`{domain}/{app}/{screen}`).

The following snippet is an example of how to achieve this using Nginx reverse proxy:

Modify the file `nginx/sites-available/default`

Add a new or edit an existing `server {...}` section

```
server {
    server_name example.com;
    listen 443 ssl;
    rewrite ^ $scheme://www.example.com/appx/home;
}
```

To redirect the root domain URL to the default ODC app URL with a 302 HTTP status code, follow this approach.

For example, to redirect `www.example.com` to `www.example.com/appx/home`, use the following configuration snippet:

```
location = / {
    return 302 /appx/home;
}
```

Add this configuration to the `nginx/sites-available/default` file by editing the `location = / {...}` section.

This method is useful when you need to redirect from the root of a domain to a specific route on the same domain, such as the path to a default ODC app.
