# Post-1.0 Polish Audit

Live browser walkthrough and code audit of Shipper `v1.0.0` across Auth (first-run setup, load a save, sign in), Applications, New Application (Git, Container image, Database, Service Library, Manual), Application detail tabs (Overview, Deployments, Diagnose drawer, Logs, Domains, Networking, `.env`, Tasks, Backups, Catalog service console, Settings), System, and all 10 Settings sections at desktop (`1280x800`) and mobile (`390x844`).

Check off the items you want fixed and they can be solved directly on this branch.

---

## 1. Broken or Misbehaving UI & Functional Bugs

- [ ] **1. Catalog service credential "Hide" button never hides and re-fetches the secret**
  - **Where:** `web/src/components/CatalogServiceConsole.tsx:125-137, 244`
  - **What happens:** Clicking `Reveal` on a catalog service credential (for example, `n8n` password on the `n8n` tab) reveals the value and changes the button text to `Hide`, but `onClick` still calls `reveal(field)`. Clicking `Hide` sends another `POST /variables/reveal` request and leaves the secret exposed.
  - **Fix:** Toggle the key out of `revealed()` when already shown, and only call `POST /variables/reveal` when hidden.

- [ ] **2. Catalog service credential Copy button gives no button feedback and falsely triggers "Saved"**
  - **Where:** `web/src/components/CatalogServiceConsole.tsx:138-140, 245`
  - **What happens:** Clicking the copy icon next to a revealed credential sets the form-level `saved` flag instead of a per-field copied state. The copy icon never switches to a checkmark, while the `"Saved"` indicator next to `"Save and redeploy"` at the bottom of the page flashes falsely.
  - **Fix:** Track a per-field `copiedKey` signal with a short timeout and flip that button's icon from `copy` to `check`.

- [ ] **3. LogViewer and DiagnosisDrawer copy buttons stay permanently stuck on the checkmark**
  - **Where:** `web/src/components/LogViewer.tsx:77-80, 134`, `web/src/components/DiagnosisDrawer.tsx:51-59, 91`
  - **What happens:** After copying logs or a diagnosis once, `copied` stays `true` forever (even if the log search filter changes), so subsequent copy clicks show no visual feedback.
  - **Fix:** Reset `copied` back to `false` after ~1.8s (and immediately when `search()` changes).

- [ ] **4. Database Overview claims "Daily backup / Scheduled backup" when Backups tab says "No scheduled backups"**
  - **Where:** `web/src/components/DatabaseOverview.tsx:85-91`
  - **What happens:** When no backup plan exists yet (before first deploy or after deleting schedules), the Overview backup strip falls back to `"Daily backup"` with a redundant `"Scheduled backup"` subtitle. Clicking `View backups` immediately contradicts it with `"No scheduled backups"`.
  - **Fix:** Show an honest empty state (`No scheduled backups` / `Set up backups`) when `plan()` is missing, and remove the redundant `"Scheduled backup"` subtitle.

- [ ] **5. DiagnosisDrawer "Open environment" action leads to a non-existent tab on managed databases**
  - **Where:** `web/src/components/DiagnosisDrawer.tsx:72`, `web/src/pages/Application.tsx:58-73`
  - **What happens:** Managed databases do not have a `.env` tab, yet the diagnosis drawer still offers `Open environment`, which navigates to `?tab=env` and silently falls back to `Overview`.
  - **Fix:** Omit `.env` navigation actions for managed databases (or route to `Settings -> Credentials` where appropriate).

- [ ] **6. Keyboard arrow navigation in `SelectMenu` commits and fires `change` before confirmation**
  - **Where:** `web/src/components/SelectMenu.tsx:158-163`
  - **What happens:** Pressing `ArrowDown` or `ArrowUp` while a custom select listbox is open calls `commit()`, which updates `selectedIndex` and dispatches `input`/`change` immediately. On `Settings -> Users`, where changing the Role select immediately posts to the server, moving down one item with the arrow keys mutates a user's role before pressing Enter.
  - **Fix:** Move only the visual `active` highlight on arrow keys, and call `commit()` on `Enter`, `Space`, or click.

- [ ] **7. Background Docker events trigger a continuous API refetch storm**
  - **Where:** `internal/inventory/monitor.go:43-64, 91-105`, `web/src/components/Shell.tsx:85-95`
  - **What happens:** Any Docker daemon event (including unrelated containers or Docker Desktop background activity) runs `Reconcile()` and unconditionally calls `hub.Publish()`, even when Shipper's managed inventory did not change. `Shell.tsx` then invalidates `inventory`, `system`, `applications`, and `deployment-logs` on every event, causing 3 to 4 full HTTP refetches per second even while sitting idle on Settings or New Application.
  - **Fix:** Publish only when the reconciled inventory/health snapshot actually changed, and throttle/scope frontend invalidations.

- [ ] **8. Global `/` search shortcut hijacks typing inside `<select>` and `contenteditable` elements**
  - **Where:** `web/src/components/Shell.tsx:99-101`
  - **What happens:** The keydown listener only skips `HTMLInputElement` and `HTMLTextAreaElement`. Pressing `/` while focused on a `<select>` or contenteditable region navigates away to `/` and focuses application search.
  - **Fix:** Also ignore `HTMLSelectElement`, `target.isContentEditable`, and events with modifier keys (`ctrlKey`, `metaKey`, `altKey`).

---

## 2. Visual Glitches, Layout Overflows & UI Inconsistencies

- [ ] **9. Auth password reveal button overflows the bottom of the input and never toggles icon**
  - **Where:** `web/src/styles.css:11608-11624`, `web/src/pages/Auth.tsx:186`, `web/src/components/Icon.tsx:13`
  - **What happens:** `.auth-field .input` is `42px` tall, while `.auth-field.password-field .icon-button` is `40px` tall positioned at `top: 5px` (reaching `45px`, overflowing `3px` below the input border and visibly lower than the leading lock icon). Also `Icon.tsx` has no `eye-off` icon, so showing a password leaves the open-eye icon unchanged on both Auth and Service Library.
  - **Fix:** Center the reveal button inside the `42px` input (`top: 50%; transform: translateY(-50%)` or `height: 32px; width: 32px`) and add `IconEyeOff` for revealed states.

- [ ] **10. `System -> Capacity` "Not measured" text overflows past the right card border**
  - **Where:** `web/src/components/MetricChart.tsx:44-47`, `web/src/styles.css:12798-12803`
  - **What happens:** Inside the 3-column Capacity grid (`~135px` per card on desktop), the `18px` bold `"Not measured"` value wraps and spills past the right border of the Memory card (`Measuring` on CPU touches the right edge, and `836.9 GiB of 930.6 GiB` wraps awkwardly). Additionally, `Shipper data filesystem` beneath Health duplicates the Disk capacity metric right beside it.
  - **Fix:** Stack label and status value cleanly (or scale down non-numeric status labels like `Measuring` / `Not measured` to `13px`), prevent overflow, and avoid repeating disk free/total space twice side by side.

- [ ] **11. `DiagnosisDrawer` error text pierces past the Cause card border and repeats itself verbatim**
  - **Where:** `web/src/components/DiagnosisDrawer.tsx:100-110`, `web/src/styles.css:12854-12879`
  - **What happens:** `.diagnosis-cause p` lacks `overflow-wrap: anywhere`, so long container IDs or URLs overflow outside the right border of the card. Below it, `.diagnosis-evidence` repeats the exact same error string (truncated with `…`). Also the `Not measured` disclosure summary doesn't say what was not measured (for example, `Unmeasured checks`).
  - **Fix:** Add `overflow-wrap: anywhere` to `.diagnosis-cause`, deduplicate `evidence` lines that match `detail`, and give the `unknowns` disclosure a clear label.

- [ ] **12. Mixed `30px` and `40px` button heights inside the same toolbar rows**
  - **Where:**
    - `web/src/components/LogViewer.tsx:128-135`: Search (`40px`), `Wrap` (`30px`), `Details` (`30px`), `Download` (`40px`), `Copy` (`40px`).
    - `web/src/components/DiagnosisDrawer.tsx:165`: `Open runtime logs` / `Open environment` / `Retry release` (`40px`) next to `Copy for agent` (`30px`, caused by `small={next.kind === "copy"}`).
    - `web/src/components/Domains.tsx:134-136`: `Edit` (`30px`) beside `Remove` (`40px`).
    - `web/src/components/Retention.tsx:14`: `Refresh plan` (`30px`) beside `Close cleanup` (`40px`).
  - **Fix:** Standardize button heights within each action row (and add a `small` variant to `IconButton` so icon buttons can match `30px` small buttons when paired together).

- [ ] **13. Four inconsistent text input heights (`34px`, `36px`, `40px`, `42px`) across forms**
  - **Where:** `web/src/styles.css:7713` (`.rename-form .input { min-height: 34px }`), `ServiceLibrary` inputs (`36px`), standard `.input` (`40px`), `.auth-field .input` (`42px`)
  - **What happens:** `DESIGN.md` defines `40px` as the standard control height (and `42px` on auth cards), yet Application Settings General Name is `34px` and Service Library form inputs are `36px`.
  - **Fix:** Remove the `34px` override on `.rename-form .input` and align Service Library inputs to the standard `40px` control height.

- [ ] **14. Inconsistent Settings section headers, CTA heights, empty tables, and toggles**
  - **Where:** `web/src/components/Users.tsx`, `Connections.tsx`, `AccessTokens.tsx`, `Backups.tsx`, `Notifications.tsx`
  - **What happens:**
    - Header button height and heading vertical alignment vary across sibling sections: `Users` uses a `30px` `Add user` button, `Connections` uses a `40px` `Connect GitHub` button with a top-aligned heading and a `96px` empty row, `Access tokens` uses a `40px` `Create token` button with a centered heading and a `52px` empty row.
    - `Recovery` places `Scheduled backups` (headerless, borderless empty row) directly above `Retained volumes` (bordered `table-tray` with column headers). The same mismatch appears between application `Backups` and `Tasks`.
    - `Notifications` renders a bare checkbox `[ ] Enabled` on the page background (instead of a `settings-group` row + switch like `Authentication` and `Usage data`) and keeps `Save notifications` enabled even when nothing changed.
  - **Fix:** Use one shared section-header rhythm (`40px` primary CTA, centered `h2`), consistent `table-tray` empty rows, a switch inside `settings-group` for Notifications, and dirty-state tracking on `Save notifications`.

- [ ] **15. Inconsistent Save bar layout, alignment, width, and dirty-state across Application tabs**
  - **Where:** `web/src/components/Variables.tsx`, `Domains.tsx`, `ApplicationSettings.tsx`, `CatalogServiceConsole.tsx`, `web/src/styles.css:12590`
  - **What happens:** `.env` puts a left-aligned `Save and redeploy` inside a full-width bordered card; `Domains` and `Settings` use a plain top divider with a right-aligned Save button; the catalog service tab puts a left-aligned `Save and redeploy` that stays enabled even with zero edits. Content widths also jump unpredictably between `1160px` (Overview, Deployments, `.env`), `1000px` (Catalog service tab), `960px` (Settings), and `800px` (Domains, Backups editor), all left-aligned with varying empty right margins.
  - **Fix:** Unify Save bar placement/styling (`EditorActions`), disable Save on the catalog tab until dirty, and standardize tab container widths.

- [ ] **16. Catalog service tab contradicts app status (`Failed` vs `Ready`), duplicates app header, and smashes the `HTTPS` checkbox**
  - **Where:** `web/src/components/CatalogServiceConsole.tsx:212-231`
  - **What happens:** On a failed catalog app (such as `n8n`), the top app header displays a red `Failed` status while the tab body right beneath it displays a green `Ready` badge (catalog support tier), duplicates the app icon/name and a second `...` actions menu (contradicting `DESIGN.md`), and renders `[ ]HTTPS` with `0px` spacing between the checkbox and label.
  - **Fix:** Remove the duplicate header/overflow menu, rename or relocate the catalog tier badge so it cannot be mistaken for runtime health, and add proper gap + vertical alignment to the `HTTPS` checkbox.

- [ ] **17. `New application` mobile "More sources" menu overflows `125px` off-screen and desktop source chips wrap awkwardly**
  - **Where:** `web/src/pages/NewApplication.tsx:380-428`
  - **What happens:** On a `390px` mobile viewport, the `...` (`More sources`) menu opens at `left: 319px, width: 196px` (`right: 515px`, `125px` past the viewport edge). On desktop, clicking `Container image` dynamically injects a `"Repository URL"` chip into the row, pushing every button right and wrapping the chips onto two lines. The chip row (`30px`) is also top-aligned against the `40px` `Continue >` button, and the `...` trigger is `32px` instead of `30px`.
  - **Fix:** Anchor the `...` menu to the right/viewport bounds (or use `ActionMenu`), vertically center the pill row against `Continue`, standardize pill height to `30px`, and avoid shifting buttons when switching source types.

- [ ] **18. Horizontal layout jump (`5-7px`) on scrollbar appearance, unstyled light scrollbars, and uneven card/margin alignment**
  - **Where:** `web/src/styles.css`, `web/src/pages/System.tsx:86-91`, `web/src/components/ApplicationSettings.tsx:115-122`, `web/src/components/LogViewer.tsx:119-122`
  - **What happens:**
    - Switching between short and tall Settings tabs (`Account` -> `Recovery`) or Auth modes (`Begin the journey` -> `Load a save`) shifts the centered layout horizontally by `5-7px` when the scrollbar appears, and bright light-grey native Windows scrollbars stand out starkly on dark surfaces and modals (especially Service Library's dual scrollbars).
    - `System -> Instance` renders 3 cards in one row with unequal heights (`143px`, `327px`, `189px`).
    - `Database -> Settings -> General` places `Created Nov 29, 2026` flush against the `Danger zone` top border with zero spacing.
    - `LogViewer` aligns the `Diagnose` button to the top-right of the failed alert bar instead of vertically centering it, and shows an orphaned vertical pipe divider before `Nothing serving` when no actions exist beside it.
  - **Fix:** Set `color-scheme: dark` and `scrollbar-gutter: stable` on `.page-scroll` (plus dark scrollbar styling), align `Instance` cards cleanly, add spacing above `Danger zone`, and vertically center alert actions.

---

## 3. Awkward User Flows & Inline Panels That Belong in Modals / Drawers

- [ ] **19. `New application` expands an inline `role="dialog"` panel below source chips with two competing disabled buttons**
  - **Where:** `web/src/pages/NewApplication.tsx:410-422`
  - **What happens:** Clicking `Container image` or `Local files` turns the top text field into a fake dropdown trigger, expands a large inline panel (even marked `role="dialog"`) that pushes `Service Library` off the bottom of the screen, and displays both a disabled `Continue >` button in the middle and a disabled `Done` button at the bottom.
  - **Fix:** Either swap the primary input card cleanly in-place for the selected source (one single `Continue >` button, no `Done` step) or present source configuration in a proper modal dialog.

- [ ] **20. `System -> Health` `Inspect` and `Maintenance -> Review cleanup` inject panels inline below selection**
  - **Where:** `web/src/pages/System.tsx:65-74, 92-97`, `web/src/components/Retention.tsx:18`
  - **What happens:** Clicking `Inspect` on a Health row inserts a detail card beneath the entire table (and clicking `Inspect` on the same row again does not close it). Clicking `Review cleanup` hides its trigger button and drops a 440px panel below the fold, right next to `Repair proxy` which cleanly opens a modal (`ChangeReview`). Also opening `Cleanup candidates` when there are `0` items expands an empty blank area.
  - **Fix:** Show Health inspection and Cleanup review in a modal or right-hand drawer (matching `ChangeReview`, `ContainerDrawer`, and `DiagnosisDrawer`), and display an explicit `"No cleanup candidates"` empty state.

- [ ] **21. `Settings -> Account` 2FA setup, `Connections` custom connection, and `Access tokens` creation use bare inline forms instead of drawers/modals**
  - **Where:** `web/src/components/AccountSecurity.tsx:98-116`, `web/src/components/Connections.tsx`, `web/src/components/AccessTokens.tsx:52-63`
  - **What happens:** `Settings -> Users` opens a polished right-hand drawer for `Add user` and `Reset password`. By contrast, `Set up 2FA` drops an unstyled `440px` form directly onto the page background (while `Set up 2FA` stays active and does not toggle closed), `Create token` hides its button and injects a form above the table, and `Add custom connection` floats below the Connections table.
  - **Fix:** Move 2FA enrollment/policy confirmation, token creation, and custom connection forms into the shared drawer/modal pattern used by Users.

- [ ] **22. Application Settings lands on the 2nd item (`Source and build`) and neither Application Settings nor `/new` reflects sub-views in the URL**
  - **Where:** `web/src/components/ApplicationSettings.tsx:60, 101`, `web/src/pages/NewApplication.tsx`
  - **What happens:** Opening `Settings` on any inline Compose or Service Library app defaults to the 2nd sidebar item (`Source and build`) instead of `General`, and switching sidebar sections does not update `?section=` so a refresh loses your spot. On `/new`, entering `New database`, `Service Library`, `Configure manually`, or `Review` keeps the URL at `/new`, so the browser Back button leaves `/new` entirely; on `New database`, the top-left `<- Applications` link also exits `/new` while `Cancel` returns to `Deploy an application`.
  - **Fix:** Default Settings to `General` unless `?section=` is explicitly passed, sync `?section=` on click, and sync `/new` view/step state to URL query params (with a clear back link to `Deploy an application` inside `New database`).

- [ ] **23. `SelectMenu` caps dropdown width at `360px` even on full-width (`700px+`) selects**
  - **Where:** `web/src/components/SelectMenu.tsx:84`
  - **What happens:** `Math.min(Math.max(rect.width, 200), Math.min(360, window.innerWidth - 16))` forces full-width selects like `Platform` (`734px`), `Source` (`709px`), and `Engine` (`393px`) to open a narrow `360px` menu that stops halfway across the input.
  - **Fix:** Match `rect.width` (clamped to `window.innerWidth - 16`) so full-width selects open full-width menus.

- [ ] **24. Backup "New schedule" defaults to "Manually" with a blank collapsed summary, and allows mismatched DB engines on managed databases**
  - **Where:** `web/src/components/Backups.tsx:209-244`
  - **What happens:** Clicking `New schedule` on a managed PostgreSQL database lets you switch the engine to MySQL/MariaDB/MongoDB or switch to Persistent volume, hides the frequency inside a collapsed `Schedule` disclosure with no summary text (unlike `Storage and retention` and `Connection` above it), and defaults the schedule to `Manually` (`schedule: ""`). On `Settings -> Recovery`, the `New schedule` button sits at the very top of the page, four sections away from `Scheduled backups`.
  - **Fix:** Show the current schedule summary (for example, `Daily at 03:00` or `Manual`) on the `Schedule` disclosure row, default new schedules to a real schedule (or label the button `New backup`), lock/hide irrelevant engine choices on managed databases, and place `New schedule` beside `Scheduled backups` on Recovery.

---

## 4. Easy-Win Missing Features & Polish Users Notice Immediately

- [ ] **25. No "Change password" control in `Settings -> Account`**
  - **Where:** `web/src/pages/Settings.tsx:80-83`, `web/src/components/AccountSecurity.tsx`
  - **What happens:** Signed-in users (including the sole administrator) can sign out or manage 2FA, but have no UI to change their own password without using the CLI `reset-password` command.
  - **Fix:** Add a `Change password` row and modal/drawer under `Settings -> Account` (current password + new password + confirmation).

- [ ] **26. Missing password requirement hint and Setup token reveal on first-run setup, plus stale page title on "Load a save"**
  - **Where:** `web/src/pages/Auth.tsx:32, 166-188`
  - **What happens:** First-run setup enforces `minlength={12}` on the password input with no visible hint until native validation fails on submit. `Setup token` uses `type="password"` with no reveal toggle. Switching to `Load a save` leaves `document.title` stuck on `Create administrator | Shipper`.
  - **Fix:** Show a concise password requirement note (`12+ characters`), add a reveal toggle on Setup token, and update `document.title` when toggling to `Restore Shipper`.

- [ ] **27. Missing clear (`X`) button on search inputs in `LogViewer`, `RuntimeLogs`, and `ServiceLibrary`**
  - **Where:** `web/src/components/LogViewer.tsx:129`, `web/src/components/RuntimeLogs.tsx`, `web/src/components/ServiceLibrary.tsx`
  - **What happens:** The Applications search bar has an `X` clear button (`Applications.tsx:51`), whereas `Search logs` and `Search services` require manual text selection to clear.
  - **Fix:** Add the same ghost `IconButton` clear control when the search query is non-empty.

- [ ] **28. No search/filter bar in the `.env` editor**
  - **Where:** `web/src/components/Variables.tsx`
  - **What happens:** Service Library stacks and production apps regularly have 15 to 50+ environment variables, making it tedious to scan for a specific key in table view.
  - **Fix:** Add a lightweight client-side filter input next to the `Table | Editor` segmented control.

- [ ] **29. No manual Refresh button on `Applications` and no live/reconnecting indicator in the topbar**
  - **Where:** `web/src/pages/Applications.tsx`, `web/src/components/Shell.tsx:22, 115-120`
  - **What happens:** `InventoryContext` already implements `refresh()`, `refreshing()`, and `live()`, and `DESIGN.md` specifies connection status in the topbar, yet neither a subtle reconnecting indicator (when SSE drops) nor a manual refresh action is shown. Also, when the list has 0 applications, the table renders both `"No applications"` and a redundant `"0 applications"` footer row.
  - **Fix:** Surface a subtle reconnecting indicator when `!live()`, expose a refresh icon button on Applications, and omit the `"0 applications"` footer row when empty.

- [ ] **30. Unclear disabled/interactive states across Database, Domain, and User screens**
  - **Where:**
    - `web/src/components/DatabaseOverview.tsx:81`: `Public access: None` is a clickable button to jump to Networking, but looks identical to static text (`PostgreSQL 18`). Give it clear interactive styling (underline or trailing chevron).
    - `web/src/components/DatabaseOperations.tsx:56`: `Open terminal` stays enabled on a failed/undeployed database while `Create from dump` beside it is disabled, and the 3-column grid with 2 buttons leaves an empty right-column gap.
    - `web/src/components/ApplicationNetworking.tsx`: Database `Public domain` input has no visible label above it and hides its Save action until typed into.
    - `web/src/components/ApplicationSettings.tsx:119, 173`: `DeleteDialog` says `"Delete application"` even when deleting a managed database.
    - `web/src/components/Domains.tsx:37-39, 92`: Before a Compose app's first successful deploy, `Domains` shows `"No HTTP port configured"` and hides the add-domain input even when domains are already configured on the app's services.
    - `web/src/components/ServiceLibrary.tsx` & `CatalogServiceConsole.tsx`: Disabled `HTTPS` checkboxes give no tooltip explaining why (`.localhost` domain or missing ACME email in Dashboard settings).
    - `web/src/components/Users.tsx`: The sole admin's own Role dropdown stays enabled and only errors after attempting a change.
    - `web/src/components/DatabaseResource.tsx`: Database engines use generic icons (`database`, `layers`, `bolt`, `code`) instead of recognizable engine marks, and `NewApplication.tsx` hardcodes `"300+ services"` on the Service Library card instead of showing the live catalog count (`365 services`).

- [ ] **31. DX & dev startup speed: `@tabler/icons-solidjs` barrel import loads/transforms 6,406 modules**
  - **Where:** `web/src/components/Icon.tsx:3-7`
  - **What happens:** Importing ~50 icons from the root `@tabler/icons-solidjs` barrel causes `npm run dev` to request thousands of unused icon modules over HTTP (stalling cold dev page load past 60s) and forces `vite build` to transform 6,406 modules (3.7s in `plugin solid transform` alone).
  - **Fix:** Import icons directly from `@tabler/icons-solidjs/icons/<IconName>` (or alias them in `web/vite.config.ts`) so dev and prod only touch the ~50 icons actually used.
