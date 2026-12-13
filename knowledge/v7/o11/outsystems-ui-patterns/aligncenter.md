---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/traditional_web/web_interfaces/patterns/align_center_reference/"}]
---

# Align Center Reference

Applies only to Traditional Web Apps.

## Layout and classes

## CSS Selectors

| **Element** | **CSS Class** | **Description** |
| --- | --- | --- |
| .center-align | .center-align.flex-direction-row | When Orientation parameter is Horizontal |
| .center-align | .center-align.flex-direction-column | When Orientation parameter is Vertical |

## Advanced use case

### Set vertical align with custom content

1. Drag the AlignCenter pattern into the preview.

1. Set the Orientation parameter to Vertical.

1. Drag an image into the Align Center placeholder and add the `border-radius-circle` class.

1. Drag a container into AlignCenter placeholder and set the horizontal alignment to Center.

1. In the container, add a Text widget with the text "Scott Ritchie" and have its Style Class set to `heading-4`.

1. Add another Text widget with the text "Marketing Communications Manager" and enclose it in a container.

1. Drag a container into the AlignCenter placeholder and add a Text widget.

1. Type the text "02 Jan" and have its Style Class set to `font-size-xs text-neutral-6`.

1. Publish and test.
