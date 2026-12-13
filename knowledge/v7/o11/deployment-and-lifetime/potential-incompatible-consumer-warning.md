---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/warnings/potential_incompatible_consumer_warning/"}]
---

# Potential Incompatible Consumer Warning

Message
: `Consumer module '<module>' may have incompatible dependencies. Republish module to validate compatibility and avoid runtime errors.`

Cause
: You changed a module that exposes functionality used by other module (consumer). You performed changes in the signature of exposed elements that may be incompatible with the consumer module and cause runtime errors.

Recommendation
: The consumer module must be republished in Service Studio or Service Center in order to validate the compatibility of your changes. If your changes are compatible, the consumer has no need to refresh the dependency to your producer module. On the other hand, if your changes are incompatible, the consumer module needs to [refresh the dependency](handle-changes.md#refresh-dependencies) to your producer module in Service Studio, adapt the logic to your changes, and be republished.
