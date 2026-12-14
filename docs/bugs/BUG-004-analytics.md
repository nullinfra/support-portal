# O11 analytics and rejected replies

The original failed turn was unavailable. Synthetic replays reproduced the same error when the provider returned invalid draft fields twice. A separate replay returned findings as an array and recovered on review. Valid replies could still suggest obsolete Technical Preview steps because the bundled pages described the preview.

## Repeat the checks

Run `npm test` for offline regression coverage. The tests check expanded platform labels, refreshed evidence, release prerequisites, draft and findings corrections, and rejection of unread citations and invented quotes. Run the [browser tests](../../README.md#verification) against an isolated mock server to check that a failed selection leaves the prior guide visible and Retry resends the selection.

To compare live answers, set up the [live provider](../../README.md#try-a-conversation) first. These opt-in commands use synthetic data, call DeepSeek and incur provider usage. They do not read or write the conversation database.

```sh
node --env-file=.env tests/analytics-live.mjs journey
node --env-file=.env tests/analytics-live.mjs unresolved traditional reactive mobile mixed unknown current preview
```

The journey starts without saved evidence. Other scenarios start with the same three O11 documents loaded. Repeat any scenario name to sample variability. Review the printed answer, page, citations and validation checks for each run. A passing run checks selected properties only.

* After “Still broken”, look for one diagnostic question. The user has not confirmed any particular configuration change.
* For Reactive Web, Mobile or mixed apps without versions, check for a question before release-specific setup. For an unknown app type, look for a common check.
* For the standard release, check for applied settings and republishing. For an existing preview app with paused monitoring, expect Resume Monitoring. See [OutSystems environment analytics](https://success.outsystems.com/documentation/11/monitoring_and_troubleshooting_apps/enable_analytics_for_an_environment/).

## Diagnose a rejected reply

Use the reference in the alert to find the matching `Portal validation failed` server log. The checks describe the initial answer and the single correction. No raw reply or customer message is logged. The failed turn is not committed and will not appear among completed runs.

When replacing bundled documentation, update `bundleRevision` in `backend/model.ts` and restart the service. This invalidates cached evidence for future turns. Previously displayed answers remain in history.
