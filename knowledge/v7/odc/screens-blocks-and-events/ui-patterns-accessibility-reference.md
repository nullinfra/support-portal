---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/user_interface/accessibility/ui_patterns_accessibility/"}]
---

# UI patterns accessibility

Most OutSystems UI patterns and widgets are **WCAG 2.2 AA** compliant by default. However, a few of them rely on complex interactions that assistive technologies don't always interpret correctly, so they need additional configuration to stay accessible.

## Known issues {#known-issues}

This section indicates the UI patterns and widgets that might require manual effort to be fully compliant with WCAG 2.2 AA.

### OutSystems UI patterns

The table below lists the UI patterns that might require manual effort to be fully compliant with WCAG 2.2 AA, depending on your **OutSystems UI** version. Follow the documentation link in the **UI pattern** column to see the detailed accessibility guidelines for each pattern.

Patterns not listed in this table are compliant by default since **OutSystems UI 2.24.0**.

If you're upgrading OutSystems UI to a version that includes WCAG 2.2 AA compliance for a pattern, you must remove any manual workaround from that pattern before upgrading. Refer to the pattern documentation for specific details.

| UI pattern | WCAG 2.2 AA compliant by default? | Compliant since OutSystems UI version |
| --- | --- | --- |
| [Accordion](../outsystems-ui-patterns/accordion.md#accessibility) | Yes | 2.29.0 |
| [Action Sheet](../outsystems-ui-patterns/actionsheet.md#accessibility) | Yes | 2.29.0 |
| [Animated Label](../outsystems-ui-patterns/animatedlabel.md#accessibility) | No
 (requires manual effort) | - |
| [Badge](../outsystems-ui-patterns/badge.md#accessibility) | No
 (requires manual effort) | - |
| [Blank Slate](../outsystems-ui-patterns/blankslate.md#accessibility) | Yes | 2.29.0 |
| [Card Background](../outsystems-ui-patterns/cardbackground.md#accessibility) | No
 (requires manual effort) | - |
| [Carousel](../outsystems-ui-patterns/carousel.md#accessibility) | Yes | 2.29.0 |
| [Counter](../outsystems-ui-patterns/counter.md#accessibility) | No
 (requires manual effort) | - |
| [Inline SVG](../outsystems-ui-patterns/inlinesvg.md#accessibility) | Yes | 2.30.0 |
| [Lightbox](../outsystems-ui-patterns/lightboximage.md#accessibility) | No
 (requires manual effort) | - |
| [Master Detail](../outsystems-ui-patterns/masterdetail.md#accessibility) | No
 (requires manual effort) | - |
| [Notification](../outsystems-ui-patterns/notification.md#accessibility) | No
 (requires manual effort) | - |
| [Progress circle](../outsystems-ui-patterns/progresscircle.md#accessibility) | No
 (requires manual effort) | - |
| [Range Slider Interval](../outsystems-ui-patterns/rangesliderinterval.md#accessibility) | No
 (requires manual effort) | - |
| [Submenu](../outsystems-ui-patterns/submenu.md#accessibility) | Yes, optional improvements recommended | 2.24.0 |
| [Tabs](../outsystems-ui-patterns/tabs.md#accessibility) | Yes | 2.29.0 |
| [Tag](../outsystems-ui-patterns/tag.md#accessibility) | No
 (requires manual effort) | - |
| [Tooltip](../outsystems-ui-patterns/tooltip.md#accessibility) | No
 (requires manual effort) | - |
| [User Avatar](../outsystems-ui-patterns/useravatar.md#accessibility) | Yes | 2.29.0 |
| [Wizard](../outsystems-ui-patterns/wizard.md#accessibility) | No
 (requires manual effort) | - |

The following components are built on top of external libraries, thus OutSystems hasn't assessed them for WCAG 2.2 AA compliance:

* [OutSystems Data Grid](../outsystems-ui-patterns/data-grid-overview.md)
* [OutSystems Maps](../outsystems-ui-patterns/intro--odc-map.md)
* [OutSystems Charts](https://charts.outsystems.com/)

### Widgets

The built-in widgets listed below require manual effort to be fully compliant with WCAG 2.2 AA. Widgets not listed are compliant by default.

For the detailed accessibility guidelines, refer to the page for each widget:

* [Button](button.md#accessibility)
* [Dropdown](dropdown.md#accessibility)
* [List](list.md#accessibility)
* [Popover menu](popover-menu.md#accessibility)
* [Popup](popup.md#accessibility)
* [Switch](switch.md#accessibility)
* [Upload](upload.md#accessibility)
