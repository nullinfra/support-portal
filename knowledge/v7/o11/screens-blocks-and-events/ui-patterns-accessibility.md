---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/building_apps/user_interface/accessibility/ui_patterns_accessibility/"}]
---

# UI patterns accessibility

Most OutSystems UI patterns and widgets are **WCAG 2.2 AA** compliant by default. However, a few of them rely on complex interactions that assistive technologies don't always interpret correctly, so they need additional configuration to stay accessible.

## Known issues {#known-issues}

This section indicates the UI patterns and widgets that might require manual effort to be fully compliant with WCAG 2.2 AA, according to your version of **OutSystems UI** and **Platform Server**.

### OutSystems UI patterns

The table below lists the UI patterns that might require manual effort to be compliant with WCAG 2.2 AA, depending on your OutSystems UI version. Follow the documentation link in the **UI pattern** column to see the detailed accessibility guidelines for each pattern.

Patterns not listed in this table are compliant by default since **OutSystems UI 2.24.0**.

If you're upgrading OutSystems UI to a version that includes WCAG 2.2 AA compliance for a pattern, you must remove any manual workaround from that pattern before upgrading. See the pattern's accessibility guidelines for specific details.

| UI pattern | WCAG 2.2 AA compliant by default? | Compliant since OutSystems UI version |
| --- | --- | --- |
| Accordion | Yes | 2.29.0 |
| [Action Sheet](../outsystems-ui-patterns/actionsheet.md#accessibility) | Yes | 2.29.0 |
| Animated Label | No
 (requires manual effort) | - |
| Badge | No
 (requires manual effort) | - |
| Blank Slate | Yes | 2.29.0 |
| Card Background | No
 (requires manual effort) | - |
| Carousel | Yes | 2.29.0 |
| Counter | No
 (requires manual effort) | - |
| [Inline SVG](../outsystems-ui-patterns/inlinesvg.md#accessibility) | Yes | 2.30.0 |
| [Lightbox](../outsystems-ui-patterns/lightboximage--product-interaction.md#accessibility) | No
 (requires manual effort) | - |
| [Master Detail](../outsystems-ui-patterns/masterdetail.md#accessibility) | No
 (requires manual effort) | - |
| [Notification](../outsystems-ui-patterns/notification--product-interaction.md#accessibility) | No
 (requires manual effort) | - |
| Progress circle | No
 (requires manual effort) | - |
| Range Slider Interval | No
 (requires manual effort) | - |
| [Submenu](../outsystems-ui-patterns/submenu.md#accessibility) | Yes, optional improvements recommended | 2.24.0 |
| Tabs | Yes | 2.29.0 |
| Tag | No
 (requires manual effort) | - |
| Tooltip | No
 (requires manual effort) | - |
| [User Avatar](../outsystems-ui-patterns/useravatar.md#accessibility) | Yes | 2.29.0 |
| Wizard | No
 (requires manual effort) | - |

The following components are built on top of external libraries, thus OutSystems hasn't assessed them for WCAG 2.2 AA compliance:

* [OutSystems Data Grid](../outsystems-ui-patterns/intro--product-data-grid.md)
* [OutSystems Maps](../outsystems-ui-patterns/intro--product-map.md)
* [OutSystems Charts](https://charts.outsystems.com/)

### Widgets

From Platform Server 11.43.0, you can [enable built-in WCAG 2.2 AA compliance](intro--product-accessibility.md#enable-widgets) for the widgets that weren't yet built-in compliant.

The table below lists the widgets that might require manual effort to be compliant with WCAG 2.2 AA, depending on your [Platform Server version](https://www.outsystems.com/tk/redirect?g=98a6a460-e03e-4610-ab03-d9e1eda2239c). Follow the documentation link in the **Widget** column to see the detailed accessibility guidelines for each widget.

Widgets not listed in this table are WCAG 2.2 compliant by default.

When upgrading to Platform Server 11.43.0 or higher, if you enable built-in WCAG 2.2 AA compliance, you must remove any manual workaround from that widget before upgrading. See the widget's accessibility guidelines for specific details.

| Widget | Compliant since Platform Server version |
| --- | --- |
| [Button](servicestudio-plugin-nrwidgets-button.md#accessibility) | 11.43.0, optional improvements recommended |
| [Checkbox](servicestudio-plugin-nrwidgets-checkbox.md#accessibility) | 11.43.0 |
| Dropdown | 11.43.0 |
| [Input](servicestudio-plugin-nrwidgets-input.md#accessibility) | 11.43.0 |
| [Link](servicestudio-plugin-nrwidgets-link.md#accessibility) | 11.43.0 |
| List | 11.43.0 |
| [List item](servicestudio-plugin-nrwidgets-listitem.md#accessibility) | 11.43.0 |
| [Popover menu](servicestudio-plugin-nrwidgets-popover.md#accessibility) | 11.43.0 |
| [Popup](servicestudio-plugin-nrwidgets-popup.md#accessibility) | 11.43.0 |
| [Radio button](servicestudio-plugin-nrwidgets-radiobutton.md#accessibility) | 11.43.0 |
| [Radio group](servicestudio-plugin-nrwidgets-radiogroup.md#accessibility) | 11.43.0 |
| Switch | 11.43.0 |
| [Table](servicestudio-plugin-nrwidgets-tablerecords.md#accessibility) | 11.43.0 |
| [Upload](servicestudio-plugin-nrwidgets-upload.md#accessibility) | 11.43.0 |
