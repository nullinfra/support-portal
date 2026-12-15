# Web app: SupportPortalTesttestapp

Created by ODC from the **Test agent in an app** link after publishing SupportPortalTest. It is a Reactive Web App with one screen, `Chat` (MainFlow, home screen, anonymous access), and its only app dependency is `SupportPortalTest` (`CallSupportPortalTest`). Its structure, as Mentor reported it on 15 Dec 2026, is below.

## Structure

- **Data:** the screen's local `Conversation` (`GUID` Text, `ChatHistory` list of `{Content, DateTime, IsUser}`) and `IsWaitingForResponse` (Boolean). Kept in memory only, so a page refresh starts a new conversation. No entities.
- **Blocks:**
  - `ChatInputQuestion`: `TextArea_Question` and a Send button. Enter sends, Shift+Enter doesn't. Raises `OnSendQuestion`.
  - `ChatMessage`: one message.
  - `DisplayHTML`: writes the text with `innerHTML` in OnReady.
  - `AIDisclaimer`.
  - Layout: `LayoutTopMenu`.
- **Send flow** (`Chat.OnSendMessage`):
  1. Sets `IsWaitingForResponse` (input disabled, typing dots shown).
  2. Appends the user message and scrolls.
  3. Calls server action `GenerateAgentResponse`, which calls `CallSupportPortalTest(UserInput = last message, SessionId = Conversation.GUID)`.
  4. Appends `Response`, scrolls, and clears `IsWaitingForResponse`.

  This was the original flow; since W2, `GenerateAgentResponse` creates the GUID itself (see Changes made).
- **Errors:** CommunicationException and AllExceptions handlers add "Something went wrong trying to answer your question. Could you ask again?" plus an error toast.
- **Unused template leftovers:** `ChatException`, the layouts `LayoutChat`, `ChatWithSidebar`, `LayoutBase`, `LayoutBaseSection`, `LayoutBlank` and `LayoutSideMenu`, `ApplicationTitle` and `MenuIcon`, and a hidden dummy If in `DisplayHTML`.

## Changes made

| Element | Change | How |
|---|---|---|
| `Chat.OnSendMessage` › `GenerateAgentResponse` call | Server Request Timeout set to 60 s (was the platform default) | Mentor prompt W1 |
| `GenerateAgentResponse` › `CallSupportPortalTest` call | Timeout set to 60 s (was the default) | Mentor prompt W1 |
| `GenerateAgentResponse` | New output `SessionId`; an Assign before the call sets it to `GenerateGuid()` when `Conversation.GUID` is empty, otherwise to `Conversation.GUID`; the call now passes `SessionId` | Mentor prompt W2 |
| `Chat.OnSendMessage` | `Generate_SessionId` call and the old GUID Assign removed; new Assign after `GenerateAgentResponse`: `Conversation.GUID = GenerateAgentResponse.SessionId` | Mentor prompt W2 |
| `Generate_SessionId` server action | Deleted | Mentor prompt W2 |
| `DisplayHTML.OnReady` › `InjectHTML` | Old `\n`→`<br>` innerHTML code replaced with an escaping Markdown renderer (bold, code, headings, lists, https links in a new tab); input `WidgetId` renamed `ElementId`. Old code is in mentor-log.md | Mentor prompt W3 |
| `DisplayHTML.OnParametersChanged` (new) | Runs the same renderer when `Value` changes | Mentor prompt W3 |
| Both `InjectHTML` nodes | Also add the CSS class `font-size-base` after rendering, as the old code did | Mentor prompt W3b |

## Known issues

| Issue | Planned fix |
|---|---|
| Numbered-list rendering not explicitly confirmed (bold, links and escaping confirmed) | Check visually |
| Chat screen is anonymous (security warning) | Require login before sharing |
| Titles still read "SupportPortalTest test app" and "Agent" | Prompt W4 (optional) |

## Tests in the published app

| Date | Message | Result | Server call |
|---|---|---|---|
| 15 Dec 00:14 | `What does OS-APPS-40017 mean in ODC?` | Correct answer, "Missing library dependency", with symptoms, causes, resolution steps and the incident model link. Bold renders | Yes, 3.0 s, new context `7426a4b0…` created by `GenerateAgentResponse` (W2) |
| 15 Dec 00:14 | Source link | Opens in a new tab (confirmed by user). Numbered list not confirmed | |
| 15 Dec 00:15 | `And how do I fix it` | Correct steps, with the link | None: answered from the ODC agent's chat memory |
| 15 Dec | `<i>this should not be italic</i>` (escaping) | Passed: shown as plain text, not italic (confirmed by user) | None (not an OutSystems question) |
