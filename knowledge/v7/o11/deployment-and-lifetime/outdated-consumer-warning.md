---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/warnings/outdated_consumer_info/"}]
---

# Outdated Consumer Info

Message
: `Consumer module '<module>' is outdated.`

Cause
: You changed a module that exposes functionality used by other module (consumer). The changes you performed are compatible with the consumer, but the consumer is now running an outdated version of your module. This situation applies only to [strong dependencies](../architecture-and-quality/strong-weak-dependencies.md#strong-dependencies). For [weak dependencies](../architecture-and-quality/strong-weak-dependencies.md#weak-dependencies), changes in the producer implementation take immediate effect in the consumer.

Recommendation
: To start using the latest implementation of your producer module, the consumer module must be republished, otherwise the consumer will keep using the previous version. The consumer has no need to refresh the producer dependencies.
