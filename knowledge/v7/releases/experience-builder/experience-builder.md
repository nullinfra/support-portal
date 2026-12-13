---
type: Release Note
sources: [{resource: "https://success.outsystems.com/support/release_notes/experience_builder/"}]
---

# Experience Builder

## Experience Builder 1.7.0

Released on May 24, 2021

### New in Experience Builder 1.7.0

- Added 5 new flows related to the recovery of user credentials.
- Experience Builder now lets you enable accessibility features for a generated app, making it compliant with [Web Content Accessibility Guidelines](https://www.w3.org/TR/WCAG21 "https://www.w3.org/TR/WCAG21").
- Released a new Experience Builder Components package (version 1.4.0).
- Improved the error handling by adding self-service error codes.

## Experience Builder 1.6.0

Released on May 10, 2021

### New in Experience Builder 1.6.0

- Now Experience Builder checks if the name of a template already exists in your environment. If the name already exists, Experience Builder renames the template.
- If your environment uses Platform Server 11.11.1 or later, Experience Builder automatically sets the PWA manifest in the extensibility configurations of generated apps.
- Released a new Experience Builder Components package (version 1.3.1).
- Raised the recommended version of the Forge components Speech Recognition and Camera plugins to the latest available version.
- From now on, generated apps use the OutSystems Maps dependency instead of Google Maps Library.

## Experience Builder 1.5.1

Released on Apr 19, 2021

### New in Experience Builder 1.5.1

- You can now upload an image to use in an empty screen.
- Released a new Experience Builder Components package (version 1.2.1).
- Raised the recommended version of Forge component Social Sharing plugin to the latest available version.

### Bug fixing

- Fixed a UI issue that occurred in empty screens of generated apps when there wasn't any image set for the empty screens.
- Fixed an issue with generated apps that used flows from the Product Catalog app type that caused a runtime error if you didn't run the bootstrap timer for the OutSystems Sample Data.

## Experience Builder 1.5.0

Released on Apr 05, 2021

### New in Experience Builder 1.5.0

- Improved the experience of editing an already imported flow.
- Added new login and sign-up flows.
- It's now possible to replace onboarding, sign-up, and login flows by other flows of the same type while reusing endpoint connections.
- The Product Catalog app type was reviewed and improved in order to use the new OutSystems Sample Data version 1.2.0 that brings new sample data more accurate for this use case. Since this version brought some breaking changes we're now validating the OutSystems Sample Data version 1.2.0 as being the minimum supported version.
- Released a new Experience Builder Components package (version 1.2.0). The new components package includes several new patterns and functionalities to support the newly release flows.
- Raised the recommended version of Forge components File, File Transfer and File Viewer plugins to the latest available version.

## Experience Builder 1.4.0

Released on Mar 15, 2021

### New in Experience Builder 1.4.0

- You can now import your flows (with your own UX/UI, data, integrations, and embedded best practices) so that they can be reused by other Experience Builder users in your OutSystems environment.
- Raised the recommended version of Forge component Google Login plugin to the latest available version.

## Experience Builder 1.3.2

Released on Feb 23, 2021

### New in Experience Builder 1.3.2

- Released a new Experience Builder Components package (version 1.1.3). The new components package includes under the hood improvements.
- Made some under the hood improvements to Experience Builder regarding security.

### Bug Fixing

- Fixed an issue on the payment list and claims list flows from the Customer Insurance templates.
- Fixed an issue on the agenda and health invoices list flows from the Patient Healthcare templates.

## Experience Builder 1.3.1

Released on Feb 8, 2021

### New in Experience Builder 1.3.1

- Released a new Experience Builder Components package (version 1.1.2). The new components package includes under the hood improvements.
- Raised the recommended version of Forge components to the latest available versions.

### Bug Fixing

- Fixed an issue on the "ListItem" pattern on Experience Builder Components.

## Experience Builder 1.3.0

Released on Jan 22, 2021

### New in Experience Builder 1.3.0

- Fixed some minor issues that occurred when adding multiple exit points to empty screens.
- Fixed some issues with the list pagination in the My Apps screen.
- Improved the accessibility on the login screens in generated apps.
- Released a new Experience Builder Components package (version 1.1.1). The new components package includes under the hood improvements.
- Raised the recommended version of Forge components to the latest available versions.

## Experience Builder 1.2.0

Released on Dec 14, 2020

### New in Experience Builder 1.2.0

- It's now possible to add multiple exit points to empty screens.
- It's now possible to see bottom sheets/action sheets in flows (e.g., ShopBagAndCheckout flow).
- Improved the canvas' experience by preventing the overlaying of flows.
- Improved the consistency and accessibility of UI patterns in generated apps.
- Released a new Experience Builder Components package (version 1.1.0). The new components package includes a new password validation pattern and other under the hood improvements.
- Raised the recommended version of Forge components to the latest available versions.

## Experience Builder 1.1.0

Released on Nov 16, 2020

### New in Experience Builder 1.1.0

- Now, Experience Builder validates the published version of OutSystems UI during the publishing process and when you access the Settings screen.
- Released a new Experience Builder Components package (version 1.0.3). The new components package includes an input mask for zip codes.
- The Checkout flow of the Product and Catalog app type now includes the new zip code mask.
- Improved the visual theme of the Experience Builder.
- Now, if your environment uses Platform Server version 11.7.2 or later, Experience Builder automatically installs the Experience Builder Components package in your environment.
- Added demo videos for each of the app template shown on the selection screen.

### Bug Fixing

- Fixed an issue in generated apps that caused back navigation to stop working correctly after using the back button several times.

## Experience Builder 1.0.2

Released on Nov 2, 2020

### New in Experience Builder 1.0.2

- Apps generated by Experience Builder now support right to left (RTL) text.
- Improved the error messages shown when a problem occurs while publishing apps.
- Improved the performance of app generation by ensuring that Experience Builder only checks for dependencies needed by the flows included in the app.
- Selecting "Fix it now" in a blocker or warning now centers the view on the relevant flow.
- Improved the validation of Forge components dependencies, now changing the name of a Forge component dependency doesn't trigger a false missing dependency error.
- Experience Builder Components package version 1.0.2 is now available. Update your dependencies to the latest version in the Settings screen.

## Experience Builder 1.0.1

Released on Sep 14, 2020

### New in Experience Builder 1.0.1

- Now, when you publish an app you can open it as a Progressive Web App (PWA), without going to Service Studio.
- You can now use the Settings screen to check and install the newest versions of dependencies (Experience Builder package and Forge components).
- You can now use the About screen to check what is the newest version of Experience Builder, its release date and release notes.
- Now, every Experience Builder app complies with AA Web Content Accessibility Guidelines (WCAG) standards.
- You can now use the OutSystems hub to navigate to other OutSystems tools, like LifeTime or Users.

## Experience Builder 1.0.0

Released on Aug 24, 2020

### New in Experience Builder 1.0.0

- Create fully functional frontend prototypes with UX/UI, architecture, and code best practices.
- Leverage more than 40 flows, 150 screens, and 20 plugins that vary from authentication and authorization to industry-specific flows to build your application.
- Create beautiful, native mobile experiences with production-ready OutSystems code in minutes.
- Start an app from a blank canvas or choose one of our four application templates to get you started (Mobile Banking, Customer Insurance, Retail, and Patient Healthcare).
- Quickly create and try out an application in your mobile device (either as a native build or as a PWA) or in your browser.
- Never start a mobile application from scratch again, always start with a sound and scalable baseline to speed up your development times.
- Use our visual business concepts to improve the collaboration between IT and Business and shorten your discovery cycle.

# Experience Builder
