## 18.0.0 (2026-12-23)
> [!NOTE]
> First stable release for **Angular 18**. This entry summarizes the changes since version `15.9.2`; the detail of each pre-release is kept below, from `18.0.0-next.0` to `18.0.0-next.21`.
> It includes the bug fixes of versions [15.9.1](#1591-2026-05-15) and [15.9.2](#1592-2026-10-27).

> [!IMPORTANT]
> This version contains breaking changes. Read the migration guide before updating from version 15:
> 👉 [MIGRATION_GUIDE.md](https://github.com/OntimizeWeb/ontimize-web-ngx/blob/18.x.x/MIGRATION_GUIDE.md)
>
> The Ontimize Web add-ons must also be updated to their Angular 18 version.

### Features
* **Angular 18**: Migration to Angular 18.2, Angular Material 18.2 and TypeScript 5.5 ([#2110](https://github.com/OntimizeWeb/ontimize-web-ngx/pull/2110), [#2111](https://github.com/OntimizeWeb/ontimize-web-ngx/pull/2111), [#2112](https://github.com/OntimizeWeb/ontimize-web-ngx/pull/2112))
* **standalone**:
  * All the components, directives and pipes are now standalone and can be imported directly.
  * New `provideOntimizeWeb()` function to configure the framework in applications started with `bootstrapApplication()`.
  * New functional guards `authGuard`, `permissionsGuard` and `canActivateFormLayoutChildGuard`.
* **theming**:
  * Native Material 3 theming. `o-mat-light-theme` and `o-mat-dark-theme` generate all the Material tokens from the palettes of the application, and accept `primary`, `tertiary`, `neutral`, `typography` and `density`.
  * New `oxygen` theme.
  * New `--o-*` CSS custom properties for foreground, background and font family, which can be overridden at runtime.
  * New mixins `ontimize-theme-density`, `ontimize-theme-density-extended` (density scales from 0 to -5) and `ontimize-neutral-surfaces`.
  * New CSS utility classes `o-flex-*`, `o-flex-col-*`, `o-layout-align-*` and `o-gap-*`, which replace flex-layout.
* **icons**: Migration from Material Icons to Material Symbols Outlined.
* **dates**: [Luxon](https://moment.github.io/luxon/) is now the default date engine. New `LuxonService`, `oLuxon` pipe and `OntimizeLuxonDateAdapter`. Use `provideODateAdapter('moment')` to keep using moment.js, in the whole application or in part of it.
* **Actions appearance**:
  * **o-button**: New inputs `variant`, `importance` and `aria-label`.
  * **o-form, o-table, o-list, o-grid, o-tree**: New input `action-styles` to configure the variant, importance and label of the built-in actions.
  * New injection token `O_ACTION_STYLES_CONFIG` and `provideOActionStyles()` function to configure them for the whole application.
* **inputs**:
  * The input components can be used outside `o-form`, with `[formControl]` or `ngModel`.
  * New `subscriptSizing` option in `O_INPUTS_OPTIONS` to configure it for the whole application.
* **o-form**:
  * New inputs `insert-function`, `update-function`, `delete-function` and `query-function` to replace the data service call of each operation.
  * New outputs `onLoadError`, `onInsertError`, `onUpdateError` and `onDeleteError`. The default error dialog is not shown when the corresponding output has a listener.
  * New input `show-back-button` to control the visibility of the back button in the toolbar.
* **o-combo, o-list-picker, o-radio**: New input `initial-filter-function`.
* **o-table, o-list, o-grid**: New input `no-results-message` and new `#noResultsTemplate` template to customize the message shown when there are no results.
* **o-table, o-form**: `show-buttons-text` and `show-header-actions-text` can be configured globally with `O_TABLE_GLOBAL_CONFIG` and `O_FORM_GLOBAL_CONFIG`. Both tokens also accept an `Observable`, to change the configuration at runtime.
* **o-list**: New input `scroll-to-top-button`. Closes [#2121](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2121)
* **o-list, o-grid**: The skeleton is only shown when loading takes more than 300ms, as in `o-table`. Closes [#2120](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2120)
* **o-list, o-grid**: New `O_LIST_GLOBAL_CONFIG` and `O_GRID_GLOBAL_CONFIG` injection tokens to configure the loading skeleton for the whole application, as `O_TABLE_GLOBAL_CONFIG` already did for `o-table`: `loading.threshold` is the time in milliseconds before the skeleton appears and `loading.minVisible` the minimum time it stays visible.
* **o-filter-builder**: The `target` input can change at runtime.
* **o-app-layout, o-app-sidenav**: New `MenuSection` menu entry (`type: 'section'`) to group root menu entries under a title.
* **testing**: New input `data-testid` in inputs, buttons, data components and menus, to identify the elements in E2E tests. By default it takes the value of `attr`.

### Bug Fixes
* **o-form**: Fixed the confirmation to discard changes being shown when closing the detail after a successful update.
* **o-text-input, o-hour-input, o-time-input**: Fixed the components not being unregistered from the form when they are destroyed.
* **o-date-input**: Fixed the previous date still being displayed after setting the value to `null` or `undefined`.
* **o-file-input**: Fixed the file selector opening twice when clicking on the label.
* **o-table**:
  * Fixed the sort indicators being lost when virtual scroll is enabled or disabled at runtime.
  * Fixed an error when changing page while the previous page is still loading.
  * The `empty-cell` class is now applied according to the displayed content instead of the raw value.
* **accessibility**:
  * **o-card-menu-item**: Cards without button text can be focused and activated with Enter and Space.
  * **o-table**: The edit and detail cells (`editButtonInRow` / `detailButtonInRow`) are native buttons, so they can be used with the keyboard. The quick filter and the inputs of the time cell editor have an accessible name.
  * **o-date-input**: With the text input disabled, Enter opens the calendar.
* Fixes for applications already using `18.0.0-next.21`:
  * **LuxonService**: `parseDate()` now accepts `Date` and Luxon `DateTime` values, and no longer fails with empty values.
  * **report-on-demand**: Restored the background color of the collapsible panel headers in the report on demand dialog.

### Breaking Changes
* **dependencies**:
  * Angular 18.2 and Node.js 20 or higher are required.
  * `@angular/flex-layout` is no longer a dependency. Replace the `fxLayout`, `fxFlex`, `fxLayoutAlign`... attributes with the `o-flex-*` and `o-layout-align-*` CSS classes, or install the library in your application.
  * `@angular/material-luxon-adapter` and `luxon` are new peer dependencies.
* **theming**:
  * `o-mat-light-theme` and `o-mat-dark-theme` receive a single configuration map with Material 3 palettes. The `$accent` and `$warn` parameters have been removed.

    **Before**:
    ```scss
    $theme: ontimize-style.o-mat-light-theme($primary, $accent, $warn);
    ```

    **Now**:
    ```scss
    $theme: ontimize-style.o-mat-light-theme((
      primary: mat.$azure-palette,
      tertiary: mat.$blue-palette,
      density: -2
    ));
    ```
  * Removed `ontimize-style-v8.scss` and the themes `ontimize.scss`, `fashion.scss` and `ontimize-black-yellow.scss`. Use `ontimize-style.scss` with the `oxygen` or `ontimize-blue` theme, or with your own palette.
  * The default font is now Noto Sans instead of Poppins.
* **icons**:
  * The application must load the Material Symbols Outlined font in `index.html`.
  * Most of the `ontimize:*` SVG icons have been removed. Replace `<mat-icon svgIcon="ontimize:menu">` with `<mat-icon>menu</mat-icon>`. Only `CSV`, `EXCEL`, `HTML`, `ILS`, `KRW`, `LIR`, `PDF` and `sort_by_alpha*` are kept.
* **dates**: Custom date formats must use Luxon tokens (for example, `dd/MM/yyyy` instead of `DD/MM/YYYY`), and `date-class` functions receive a Luxon `DateTime`, unless `provideODateAdapter('moment')` is used.
* **o-daterange-legacy-input**: Removed. Use `o-daterange-input` instead.
* **o-date-input**: `getValue()` returns the stored value. It no longer converts `Date` values to a timestamp.
* **o-form**:
  * `editable-detail` no longer forces the form to stay in the record after an update, so by default the detail is closed. Set `stay-in-record-after-edit="yes"` to keep the previous behaviour.
  * `query-fallback-function` is also called when the service returns an unsuccessful response, not only on HTTP errors.
* **o-table, o-list, o-grid**: The `row-height` input has no effect. Use the `density` of the theme instead.
* **Custom components**: The constructors of `OFormDataComponent`, `OFormServiceComponent` and `OBooleanFormDataComponent` no longer receive the form. Replace `super(form, elRef, injector)` with `super(elRef, injector)`.

### Deprecations
* **modules**: The component modules (`OFormModule`, `OTableModule`...) are deprecated. Import the standalone components instead.
* **o-button**: The `type` and `color` inputs are deprecated. Use `variant` and `importance` instead.
* **dates**: `MomentService`, the `oMoment` pipe and `OntimizeMomentDateAdapter` are deprecated. Use their Luxon equivalents.

## 18.0.0-next.21 (2026-09-24)

### Features
* **o-app-layout / o-app-sidenav**: New `MenuSection` menu entry type for the application menu configuration (`type: 'section'`). It groups a set of root menu entries under a non collapsable title, it is hidden through the `menu` permissions like any other menu option and it is hidden automatically when all of the entries it contains are hidden. Menu sections are only supported at the root level of the menu configuration.

### Bug Fixes
* **o-text-input / o-hour-input / o-time-input**: Fixed the components never unregistering from their `<o-form>` on destroy, because their `ngOnDestroy` did not chain to the base one. Inside a repeater, every removed row left behind a registered `FormControl` that kept the form invalid and was still sent in the insert payload.

## 18.0.0-next.20 (2026-09-04)

* **o-app-sidenav**: Fixed the menu options sticking to the top edge of the screen when the sidenav is opened in mobile layout mode (`o-app-layout mode="mobile"`).

## 18.0.0-next.19 (2026-09-03)

* **o-list**: Fixed list scrolling, keeping the scroll within the list container and ensuring floating buttons, loading overlay, and infinite scroll work correctly.
## 18.0.0-next.18 (2026-09-03)
### Features
* **o-list**: New `scroll-to-top-button` input (default `no`). Shows a floating button, positioned to avoid the insert FAB when both are present, once the list is scrolled past a threshold. Its appearance is configurable through the existing `action-styles` input, keyed by `scroll-top`. Closes [#2121](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2121)
* **o-list / o-grid**: The loading skeleton now waits the same 300ms threshold before appearing and stays visible for the same 300ms minimum once shown as `o-table`'s already did. Closes [#2120](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2120)
### Bug Fixes

* **o-list / o-grid**: Infinite-scroll pagination (`onScroll` / `loadMore`) could send `NaN` as the next query offset.

## 18.0.0-next.17 (2026-09-02)
### Features
* **o-filter-builder**: `target` now supports a value that changes at runtime (e.g. a `@ViewChild` behind `@if`/`@else`) — `targetCmp` registers on every assignment, not just once in `ngOnInit`.

## 18.0.0-next.16 (2026-08-26)
### Features
* **o-table / o-form**: `show-buttons-text` (`o-table`) and `show-header-actions-text` (`o-form`) can now be configured app-wide through their existing injection tokens, alongside the other fields already resolved that way — new `showButtonsText` on `O_TABLE_GLOBAL_CONFIG` (`OTableGlobalConfig`, next to `autoAdjust`/`rowHeight`/etc.) and new `showHeaderActionsText` on `O_FORM_GLOBAL_CONFIG` (`OFormGlobalConfig`, next to `headerActions`). An explicit per-instance `show-buttons-text` / `show-header-actions-text` input still takes precedence when set; the token only supplies the default for components that don't override it.
* **o-table / o-form**: `O_TABLE_GLOBAL_CONFIG` and `O_FORM_GLOBAL_CONFIG` now also accept an `Observable<OTableGlobalConfig>` / `Observable<OFormGlobalConfig>`, in addition to a plain value. A plain config still applies once, at each component's construction, as before; providing an Observable instead re-applies the config on every emission to every already-constructed `o-table` / `o-form`, so an app can flip a global default (e.g. `showButtonsText`) at runtime and have it take effect everywhere without recreating any component. Backwards compatible — existing `useValue: {...}` providers are unaffected.
### Bug Fixes
* **o-app-sidenav**: `id` (in addition to the existing `data-testid`) is now set on `o-app-sidenav-menu-item`'s collapsed/rail-state elements, and on `o-app-sidenav-menu-group`'s root element in both open and collapsed states — none of them ever had `id`, only `data-testid`. `data-testid` was documented (`18.0.0-next.13`) as reusing each item's existing `id`, but that premise only held for `menu-item`'s open state; everywhere else `id` was simply never set on that element.

## 18.0.0-next.15 (2026-08-24)
### Bug Fixes
* **o-table**: `show-buttons-text` (and the underlying `showButtonsText`) had no effect when changed after the table's initial render — only a value already set at mount time actually applied. `o-table-button` and its wrapper `o-table-buttons` (which renders the built-in insert/refresh/delete buttons) are both `ChangeDetectionStrategy.OnPush`, and `o-table-button`'s template read `table.showButtonsText` directly off the injected table instance rather than from one of its own `@Input`s — under `OnPush`, Angular only re-checks a component when one of its own inputs changes, an event fires from within it, or it's explicitly marked dirty, none of which happens when only the table's `show-buttons-text` changes elsewhere. `OTableComponent` now exposes a `showButtonsTextChange` observable alongside the existing `showButtonsText`; `o-table-button` subscribes to it and calls `markForCheck()` on every emission, so both the built-in buttons and any custom `o-table-button` projected into `<o-table>` now correctly switch between text and icon-only when toggled at runtime.
* **o-date-input**: `getValue()` no longer special-cases a `Date` instance into a timestamp. That conversion (added in `18.0.0-next.14`, `1b5cb16c`) ran unconditionally whenever the stored value happened to be a native `Date`, ignoring `value-type` entirely — so e.g. `value-type="date"` silently got back a raw timestamp number instead of the Date-like value callers expect for that type. `ODateInputComponent` no longer overrides `getValue()` at all, falling through to `OFormDataComponent`'s own passthrough (return whatever is stored, untouched) — consistent with what `hasComponentChanged()` already compares against, and with every other `value-type` (string/timestamp/ISO), which were never coerced.

## 18.0.0-next.14 (2026-08-20)
### Bug Fixes
* **o-date-input**: Clearing a date field and saving could wrongly show "nothing to update". Cause: the form's change-detection cache is populated via each field's `getValue()`, but the live "did it change" check compares against the raw `FormControl.value` instead — normalized vs. raw is a fragile comparison for a type with as many representations as a date. `getValue()` also returned `undefined` for a backend-supplied date **string** under `value-type="date"` (only a `Date` instance was ever recognized), and extending it to accept strings there turned out to corrupt the datepicker's own displayed text (it reuses the same normalization). Fix: `getValue()` is reverted to its pre-`c7818c51` behaviour — return the raw stored value as-is, only converting a `Date` instance to a timestamp — matching what the change-detection check already compares against.
* **o-data-toolbar**: Now wraps onto extra lines (`flex-wrap: wrap` + `gap: 8px`) instead of overflowing a single row when its content — title, quickfilter, buttons, menu — doesn't fit. `o-table`/`o-list`/`o-grid`'s toolbar (`.o-data-toolbar`, `display: flex; flex-direction: row`) had no `flex-wrap`, so on narrow screens the excess just overflowed the toolbar's own box; if an ancestor happened to clip overflow (e.g. an app wrapping the table in a rounded card via `overflow: hidden`), part of the toolbar — potentially an entire button or the options menu — became invisible and unreachable, with no scrollbar to get to it either. The `gap` avoids wrapped items (e.g. the quickfilter and the buttons) touching each other with no spacing, both within a wrapped row and between wrapped lines.
* **o-form**: `.fill-form` used `height: 100%`, which always claims its full parent's height regardless of any sibling also taking up space in the same `flex-direction: column` container (e.g. a page header sitting above the form) — the combined demand silently overflowed the parent by exactly the sibling's height. Now also sets `flex: 1; min-height: 0;`: when the parent is a flex container, `flex-basis: 0%` (from `flex: 1`) takes precedence over `height` for sizing, so `<o-form class="fill-form">` fills whatever space is actually left instead of an unconditional 100%; `height: 100%` remains as the fallback for non-flex parents, where `flex` has no effect. This was the last piece of a chain of very similar `min-height: auto`/"always claims 100%, ignores siblings" bugs found today across `.o-flex-grow` (this same file's `.o-flex-grow` sibling utility, `flex-layout.scss`) and an app's own page-chrome CSS — each one only became visible once a table without virtual scroll (e.g. grouped) had enough real content to expose the slack.
* **o-table**: Grouping (or ungrouping) a column could leave the loading skeleton stuck forever. Changing the grouped columns flips `enabledVirtualScroll`, which recreates the whole `<table>` — and with it, a brand-new `DefaultOTableDataSource` — on the next change-detection pass; the pending `groupByColumnChange` emission that was supposed to trigger `executeDataProcessing` and clear the skeleton got silently dropped when the old `dataSource.connect()` subscription tore down before that (`observeOn(asyncScheduler)`-delayed) event was delivered. `connect()`'s own bootstrap guard (skip processing when nothing has been queried yet) couldn't help either: it keyed off the new `DefaultOTableDataSource` instance's own `renderedData`, always `null` right after any rebuild, so it couldn't tell a genuinely-never-queried table apart from one being rebuilt with real data already sitting in `_database`. `OTableDao` now tracks `hasLoadedOnce` (survives rebuilds, unlike `renderedData`), so `connect()` correctly runs a full processing pass on the fresh `dataSource`'s first `dataChange` replay whenever the table already had data — which reliably fires because `dataChange` is a `BehaviorSubject`, replayed to whoever subscribes regardless of timing, unlike the plain `Subject` `groupByColumnChange` emission that could be missed.
* **theming**: `.o-flex-grow` (`flex-layout.scss`) now sets `min-height: 0; min-width: 0;`, matching the sibling `.o-flex` utility. Flex items default to `min-height`/`min-width: auto` — never shrink below their content's natural size — and that auto value only resolves to 0 when the item's own `overflow` isn't `visible`; `.o-flex-grow` set neither, so a `.o-flex-grow` wrapping an unbounded child (e.g. a table) inside a `flex-direction: column` ancestor ignored the space that ancestor actually had and grew to fit the child instead. Concretely: with `o-table`'s `fixed-header="true"`, grouping a column disables virtual scroll ([o-table.component.ts:3710](projects/ontimize-web-ngx/src/lib/components/table/o-table.component.ts#L3710)) and switches from `cdk-virtual-scroll-viewport` (which only ever renders its visible row window, so it never demanded much height) to rendering every row — and if the app's own layout happens to wrap the table in a `.o-flex-grow`, that's what stopped the table from respecting its container's height once it had all those real rows to size against.
* **o-table**: Toggling virtual scroll on/off at runtime (e.g. dynamically enabling/disabling `groupable`, or the `virtual-scroll` input itself) while a sort was active reset the sort arrow indicators on the column headers, even though the data stayed correctly sorted. The `@if`/`@else` switch that swaps between the virtual-scroll and plain-scroll templates recreates the whole `<table>`, including a brand-new `OMatSort` instance with no active sort — `registerSortListener()` only re-subscribed to its change events and forgot to restore `sortColArray` onto it. Compounding this, `registerTableHeaders()` skipped registering a header when one with the same `attr` was already present, so after the rebuild it kept referencing the old, destroyed header instances instead of the new ones, meaning even an explicit `refreshSortHeaders()` call would have refreshed nothing. Both are fixed: the current sort is now reapplied to a freshly-connected `OMatSort`, and re-registering a header now replaces its stale entry instead of being dropped.
* **o-table**: Sorting or paginating a `pageable` table stopped showing the loading skeleton and instead flashed the previous, stale rows before the new ones appeared. `queryData()` hid the skeleton (by forwarding `loadingSubject`'s `false` to `OTableLoadingService`) as soon as the HTTP response arrived, but the table's own pipeline that turns that response into rendered rows (`executeDataProcessing`: filtering/sorting/pagination-slicing/virtual-scroll windowing) runs asynchronously afterwards — so the skeleton always disappeared before the rows it was covering were actually ready to paint. `executeDataProcessing`'s own `setLoading(false)` call, meant to be the real "done" signal, always lost that race and was dead code in practice. A new `awaitingTableRender` flag now suppresses the premature signal for the duration of a query, letting `executeDataProcessing` be the one that actually hides the skeleton; it falls back to the previous immediate behaviour when the query can't reach the data service at all (missing `dataService`/`entity`), so a misconfigured table doesn't get stuck showing the skeleton forever. Client-side sort/pagination on a non-`pageable` table was not affected by this race (it never goes through `loadingSubject`) and keeps working as before.
* **o-table**: `onChangePage` no longer passes a Material `PageEvent` to `OTableLoadingService.handleProtected()`. That method expects a `MouseEvent` and calls `preventDefault()`/`stopPropagation()` on it when a click is blocked (e.g. a second page change while a previous one is still loading) — `PageEvent` has neither method, so a blocked page change threw a `TypeError` instead of being silently ignored.

## 18.0.0-next.13 (2026-08-06)
### Features
* **testing**: New `data-testid` input, for E2E testing (Playwright/Cypress), forwarded to the actual native element the user interacts with — never to the Angular component's own host tag, unless the host *is* that element. Optional, no effect on existing behaviour when unset.
  * **Form inputs** (`o-text-input`, `o-integer-input`, `o-real-input`, `o-percent-input`, `o-currency-input`, `o-email-input`, `o-phone-input`, `o-nif-input`, `o-password-input`, `o-textarea-input`, `o-date-input`, `o-daterange-input`, `o-hour-input`, `o-checkbox`, `o-slide-toggle`, `o-slider`, `o-combo`, `o-radio`, `o-listpicker`, `o-html-input`, `o-image`, `o-file-input`, `o-button-toggle`): new `data-testid` defined once on the shared `DEFAULT_INPUTS_O_FORM_DATA_COMPONENT` (`OFormDataComponent`), so every one of them gets it without per-component duplication, mirroring how `[id]="getAttribute()"` already reaches the same native element today. `o-file-input` exposes two ids off the same value — `data-testid` on the visible field, `${data-testid}-file-input` on the hidden native `<input type="file">` — mirroring its existing `id`/`id + '-file-input'` split. `o-listpicker` and `o-radio` route it to their real interactive element (the visible search input / the `mat-radio-group`) rather than the hidden proxy `<input>` used only for label/error display.
  * **o-button**: new `data-testid`, applied to whichever native `<button>` variant actually renders (basic/raised/stroked/flat/icon/fab/mini-fab).
  * **o-table / o-list / o-grid / o-tree**: new shared `data-testid` on `AbstractOServiceBaseComponent`, used as a *prefix* for the built-in controls rather than applied verbatim, since there is no single native element at that level: the quick-filter input gets `${data-testid}-quick-filter` (`o-table`'s own `OTableQuickfilterComponent`; `o-search-input`, reused by `o-list`/`o-grid`/`o-tree`, also gained its own `data-testid` input for this), and the insert/refresh/delete buttons get `${data-testid}-insert` / `-refresh` / `-delete` — via `o-table-button`'s own `dataTestId` getter for `o-table`, and via a new shared `getDataTestId(attr)` helper on `AbstractOServiceComponent` for `o-list` / `o-grid`'s own inline buttons (text, icon-only and floating-FAB variants alike).
  * **o-app-sidenav**: the toggle icon (`sidenav-menu`), every menu item/group (`o-app-sidenav-menu-item` / `-menu-group`, both open and closed/rail state) keyed by the item's own `menuItem.id` / `menuGroup.id` (already used for `id` — same value, same duplicate-if-app-reuses-it caveat), and the group's expand/collapse arrow icon.
  * **o-user-info**: the menu trigger (`user-info-trigger`) and the settings/logout menu items (`menu-settings` / `menu-logout`).
  * **o-bar-menu**: new `data-testid` input, independent of its internal `id` (always an auto-generated random value, not consumer-settable) — applied to the toggle icon. Its menu items (`o-bar-menu-group`, `o-bar-menu-item`, `o-locale-bar-menu-item`) gained the same input via a new shared `DEFAULT_INPUTS_O_BASE_MENU_ITEM` entry on `OBaseMenuItemClass`.
  * **Dialogs**: the shared alert/confirm dialogs (`o-dialog`, internal variant) and all 13 built-in dialogs (table export/apply-configuration/store-configuration/visible-columns/group-by-columns/filter-by-column, load/store-filter, list-picker, fullscreen image, form-layout close/fullscreen) now expose their action buttons via static `data-testid`s (`dialog-cancel` / `dialog-accept` / `dialog-ok` / `dialog-delete` / `dialog-clear`), since only one modal dialog is normally open at a time.
  * **Per-row content**: new `getRowDataTestId(row)` on `AbstractOServiceComponent`, composing this component's `data-testid` with the row's key value(s) (via the existing `extractKeysFromRecord`) — `${data-testid}-row-${keyValues.join('-')}`, or `null` when either isn't set. `o-table` wires it directly onto its own `<tr>` rows, the selection checkbox (`-checkbox` suffix) and the built-in `editButtonInRow`/`detailButtonInRow` cell (`-editButtonInRow` / `-detailButtonInRow` suffix). `o-list` / `o-grid` don't render row markup themselves (it's projected from the consumer's own template via `<ng-content>` / `item.template`), so there's nothing for the framework to wire there — `getRowDataTestId(row)` is public precisely so a consumer's own row template can call it directly (e.g. `[attr.data-testid]="pendingReviewsList.getRowDataTestId(row)"`).
  * **Table cell editors** (text/integer/real/email/date/time/boolean): new `dataTestId` getter on `OBaseTableCellEditor`, composing `getRowDataTestId()` with the column's `attr` — independent of the existing `cellEditorId`, which stays a `Util.randomNumber()`-based internal id (used for `document.getElementById` focus lookups) and was never meant to be a stable test selector.
  * **`o-radio`**: each `mat-radio-button` option now also gets `${data-testid}-option-${index}`, independent of its `id` (which stays `groupId`-based — `groupId` is a `crypto.randomUUID()` regenerated on every component instance, so unlike the option's index it was never usable as a stable test selector).
  * **Fallback to `attr`**: `data-testid` now falls back to the component's own `attr` when not explicitly set — on every component built on `OFormDataComponent` (form inputs), `AbstractOServiceBaseComponent` (`o-table`/`o-list`/`o-grid`/`o-tree`), `o-button`, `o-button-toggle` and `OBaseMenuItemClass` (`o-bar-menu`'s menu items). `attr` is already a stable, meaningful identifier on these components (it's what `[id]="getAttribute()"` already uses), so most components now get a sensible test id for free without setting both `attr` and `data-testid`. Implemented as a getter/setter pair (`dataTestId ?? attr`), so it composes transparently with `getDataTestId(attr)` / `getRowDataTestId(row)`. `o-bar-menu` itself and `o-search-input` have no `attr` input, so they keep no fallback (stay `undefined` when unset).
### Bug Fixes
* **o-form**: Removed `stayInRecordAfterEdit = stayInRecordAfterEdit || isEditableDetail()` from `determinateFormMode()`. Since `editable-detail` defaults to `true`, this silently forced `stayInRecordAfterEdit` to `true` on virtually every form (regardless of the explicit `stay-in-record-after-edit` input, which defaults to `false` and is asserted as such in `o-form.component.spec.ts`), making `update()` skip `closeDetail()` and never navigate back — the two concerns (staying in a directly-editable detail view vs. explicitly opting into "stay after edit") were unrelated and shouldn't have been coupled.
* **o-form**: `update()`'s `closeDetail()` call now passes `{ exitWithoutConfirmation: true }`, matching the existing `insert()` (`_clearAndCloseFormAfterInsert`) and `deleteData()` (`canDiscardChanges = true`) success paths. Previously, closing the detail right after a *successful* update could still trigger the "discard unsaved changes?" confirmation dialog.

## 18.0.0-next.12
### Features
* **o-table / o-list / o-grid**: New shared input `no-results-message`, defined on `AbstractOServiceComponent`, to override the default "no results" empty-state message (`TABLE.EMPTY` on `o-table` / `o-list`, `GRID.EMPTY` on `o-grid`). Accepts plain text, an i18n key (resolved with the translate service), or an HTML string — sanitized before being rendered, so markup like `<b>`/`<br>`/`<a>` is allowed while `<script>`/event-handler attributes are stripped. `o-list` / `o-grid` bind it through `[innerHTML]` (sanitized automatically by Angular); `o-table`'s message row is built imperatively by `OTableExpandedFooterDirective`, which now sanitizes it explicitly via `DomSanitizer.sanitize(SecurityContext.HTML, ...)` before assigning `innerHTML`. When set, it replaces the whole default message (including the `*_USING_FILTER` suffix).
* **o-table / o-list / o-grid**: New shared content-projection slot `<ng-template #noResultsTemplate>`, also defined on `AbstractOServiceComponent` (mirrors `o-tree`'s `leafNodeTemplate` / `parentNodeTemplate`), for a fully custom empty-state — e.g. an icon alongside the text — which `no-results-message` alone can't render since Angular's sanitizer strips non-standard elements like `<mat-icon>` from HTML strings. Takes precedence over `no-results-message`, which in turn takes precedence over the default translated message. `o-list` / `o-grid` render it declaratively via `*ngTemplateOutlet`; `o-table`'s `OTableExpandedFooterDirective` creates the embedded view through its `ViewContainerRef` and relocates its root nodes into the message `<td>` (the same technique the CDK's `TemplatePortal` uses), since that row is built imperatively rather than through the component's own template.

## 18.0.0-next.11
### Bug Fixes
* **o-button**: Fixed the icon/label spacing when `icon-position="right"`. Material's own icon margin (`.mat-mdc-button > .mat-icon`) always assumes a leading icon — `margin-right` for the gap, `margin-left: 0` — so with the icon placed after the label that gap ended up on the wrong side and the icon rendered touching/overlapping the label. A new `o-button-icon-position-right` host class (mirroring the existing `-top` / `-bottom` classes, previously missing for `right`) mirrors the margins for this position only (`margin-left: var(--mat-text-button-icon-spacing, 8px)`, `margin-right: 0`).
* **o-list**: Removed a stray `background-color` (`--o-bg-level-08`) and `border-radius` on `.o-list-skeleton-item`. Real `mat-list-item`s render with a transparent background, but the skeleton placeholder gave each row its own darker card-like background while its inner loader bars used the much lighter `--o-bg-level-04` — the bars rendered lighter than their own container, an inverted, mismatched look not shared by `o-table` / `o-grid`'s skeletons (which stay transparent). The list skeleton now matches the others.

## 18.0.0-next.10
* **o-table / o-list / o-grid**: The `row-height` input (`small | medium | large`) no longer has any visual effect, and neither does the legacy `dense` attribute of `mat-list` / `mat-selection-list` (dropped by Material's MDC-based components). Row heights are now driven by the theme's **density**: set the `density` parameter of the theme factory (`o-mat-light-theme((density: -4))`) for the whole app, apply `ontimize-theme-density-extended(<scale>)` to a specific scope, or use Material's per-component density mixins (e.g. `mat.list-density(-3)`). The `row-height` input remains in the API so existing templates keep compiling, but it is inert and should be removed. See the migration guide (section 3.5).

### Bug Fixes
* **o-app-sidenav**: Nested menu items (open state) now render their label text a size smaller than the root items, giving the level-1/level-2 hierarchy a visual cue beyond row height and indentation. `--mdc-list-list-item-label-text-size` is set to `var(--mat-sys-body-medium-size)` (0.875rem) for both nesting levels — level-1 and level-2 share this step, since Material's M3 type scale has no distinct token between it and the root's `body-large`; the two levels remain visually distinct via row height (36px / 32px), icon size (24px / 20px) and indentation. Being `rem`-relative, it also scales with the density-driven root font-size (14px at density 0/-1/-2, ~12px at -3/-4/-5) instead of a fixed pixel value. Previously both levels inherited Material's `body-large` list-item default — the same size as the root items, with no text-size distinction at all. Also added `padding-right: 8px` to every open-state nav-list item.
* **o-form-toolbar**: The confirm/accept button now consistently shows a save icon and the `'SAVE'` label in **both** INSERT and UPDATE mode, instead of a hardcoded checkmark icon with a label that always read `'INSERT'` regardless of mode. The button's `attr` HTML attribute still switches between `insert` / `update` per mode (used for CSS/e2e hooks and to resolve its importance/colour, `primary` in both modes via the component's auto-rules) — only the icon and visible text are now unified to `getActionLabel('update')`, so a custom `action-styles` override on `update` (e.g. renaming `'SAVE'`) applies to this button in both modes, while one on `insert` no longer affects it.
* **o-button**: The icon (`icon` / `svg-icon` / `image`) now renders in Material's own before/after-label slot, as a sibling of `.mdc-button__label`, instead of nested inside it — matching `o-form-toolbar`'s buttons. Angular Material assigns a button's content-projection slots once, synchronously, based on what is physically present in the DOM at that moment; the previous template rendered the icon through a shared `<ng-template>` reused via `*ngTemplateOutlet`, which only exists as an empty placeholder at that moment regardless of `*ngIf`/`@if`, so the icon always fell back to the default slot inside `.mdc-button__label`. Every icon/image element is now unconditionally present in the template, with visibility toggled via `[style.display]` instead of being added/removed from the DOM, so Material can correctly bucket it. If your application's CSS specifically targeted `.mdc-button__label mat-icon` (or `.o-button-icon`/`.o-button-image` as label descendants) to style `o-button`'s icon, target it as a sibling of `.mdc-button__label` instead.

### Features
* **action-hierarchy**: `OActionStyle` (and `action-styles` / `O_ACTION_STYLES_CONFIG`) gained a new optional `label` field, so an action's **text** can be configured through the same mechanism as its `variant` / `importance` — resolved by `resolveActionStyle()` with the same precedence (instance `action-styles[attr]` → global `actions[attr]` → component auto-rule → global `default` → framework default). `o-form`, `o-form-toolbar`, `o-table`, `o-list`, `o-grid` and `o-tree` expose a new `getActionLabel(attr)` (mirroring `getActionVariant` / `getActionImportanceClass`) and now resolve every built-in button's text through it instead of a hardcoded translation key, each with its previous text as the per-`attr` auto-rule default (e.g. `o-form-toolbar`'s `undo` / `refresh` / `insert` / `edit` / `delete` / `update` / `cancel` default to `'UNDO'` / `'REFRESH'` / `'ADD'` / `'EDIT'` / `'DELETE'` / `'SAVE'` / `'CANCEL'`; `o-table` / `o-list` / `o-grid` default their create action to `'ADD'`, `o-tree`'s to `'INSERT'`), so existing apps see no change unless they opt in. Set `label` in a component's `action-styles` (a literal string or a translation key, resolved with `oTranslate`) to override one button's text, or in `O_ACTION_STYLES_CONFIG` to rename an action's text app-wide. `o-button` and `o-table-button` also resolve a new `effectiveLabel` (explicit `label` input → host/global resolved label → icon-only) when projected inside one of these components or configured through `O_ACTION_STYLES_CONFIG`, so a custom action button can likewise skip the `label` input and inherit its text from the host.
* **dates**: [Luxon](https://moment.github.io/luxon/) is now the framework's **default** date engine, replacing moment.js. New building blocks: `LuxonService` (mirrors `MomentService`'s API), `OLuxonPipe` / `oLuxon` (mirrors `OMomentPipe`), and `OntimizeLuxonDateAdapter` (extends `@angular/material-luxon-adapter`'s `LuxonDateAdapter`, mirrors `OntimizeMomentDateAdapter`). `o-date-input`, `o-daterange-input`, `o-hour-input`, `o-time-input`, `o-table-cell-editor-date` / `-time`, `o-table-filter-by-column-data-dialog` and the date/time table/combo/list-picker renderers now use Luxon internally, as does `Util.parseByValueType` and `o-table`'s year/month grouping. The default date format changed from moment's locale tokens `'L'`/`'LL'` to Luxon's equivalent macro tokens `'D'`/`'DD'` — if you pass a custom `format`/`value-format` built from moment tokens (e.g. `'DD/MM/YYYY'`), update it to Luxon's casing (`'dd/MM/yyyy'`; day and year are lowercase in Luxon, month stays `'MM'`). `DateCustomClassFunction` (the `[date-class]` input of `o-date-input` / `o-daterange-input`) now types its parameter as `any` instead of `Moment`, since it receives a Luxon `DateTime` by default or a `Moment` when the deprecated adapter is provided explicitly — existing callbacks typed against `Moment` keep compiling unchanged.
* **`custom.material.module.ts`**: `MatLuxonDateModule` / `OntimizeLuxonDateAdapter` are now the module's default `DateAdapter` / `MAT_DATE_FORMATS` wiring, replacing `MatMomentDateModule`.
* **dates**: New `O_DATE_ADAPTER` injection token (`'luxon' | 'moment'`) and `provideODateAdapter(...)` helper to choose the date adapter used by the framework's date components — app-wide (`bootstrapApplication` / `AppModule` providers) or scoped (a route's or any ancestor component's `providers`). `o-date-input`, `o-daterange-input`, `o-time-input`, `o-table-cell-editor-date` / `-time`, the filter-by-column dialog and the date/time renderers resolve their `DateAdapter` / `MAT_DATE_FORMATS` / date pipe (`oLuxon` vs `oMoment`) from it, and their internals were rewritten against the generic `DateAdapter` API so they behave identically under either adapter (default formats become `'L'`/`'LL'` under `'moment'`; `format`-like inputs are interpreted by the active adapter and `[date-class]` receives the matching date object). Not provided → Luxon.

### Deprecations
* **dates**: `MomentService`, `OMomentPipe` / `oMoment` and `OntimizeMomentDateAdapter` (with its paired `OntimizeMatDateFormats` / `dateFormatFactory`) are deprecated in favour of `LuxonService`, `OLuxonPipe` / `oLuxon` and `OntimizeLuxonDateAdapter`, but **not removed** — they keep working exactly as before and moment.js remains a real dependency for apps that provide them explicitly (e.g. `{ provide: DateAdapter, useClass: OntimizeMomentDateAdapter, deps: [MAT_DATE_LOCALE] }` alongside `dateFormatFactory`). See the migration guide (section on Luxon vs. moment.js) for how to opt back into moment.js on a raw Material datepicker.

### Breaking Changes
* **`date-range-legacy`**: The already-deprecated `o-daterange-legacy-input` component (`ODateRangeLegacyInputComponent`, `ODateRangeLegacyInputModule`, the legacy directive/config) has been removed from the framework. Use `o-daterange-input` instead.
* **icons** (retroactive note — the change itself shipped in `18.0.0-next.0`, it just wasn't called out): the Material Symbols Outlined migration shrank `assets/svg/ontimize-icon-set.svg` from ~45 icons down to 10 (`CSV`, `EXCEL`, `HTML`, `ILS`, `KRW`, `LIR`, `PDF`, `sort_by_alpha*`). Any app using `<mat-icon svgIcon="ontimize:X">` with one of the ~35 removed names (`menu`, `close`, `add`, `search`, `settings`, `delete`, `edit`, `save`, currency codes, etc.) silently renders an empty icon since `next.0`. Most removed names match a Material Symbols Outlined icon 1:1 — replace `svgIcon="ontimize:X"` with the default font icon (`<mat-icon>X</mat-icon>`). See the migration guide (section 3.2.bis) for the full list and the handful without a direct equivalent.

## 18.0.0-next.9 (2026-07-03)
### Bug Fixes
* **mat-button-toggle / o-table-export-dialog**: The selected button-toggle now shows just the checkmark instead of a filled box, and its background no longer spills past the group's rounded corners. The shared `mat-pseudo-checkbox` theme rules filled *every* checked pseudo-checkbox with a box background, which also hit the button-toggle's `appearance="minimal"` selection indicator (meant to render only a checkmark). Those box rules are now scoped to the `full` appearance (`.mat-pseudo-checkbox-full` — multi-select panels, selection lists), so the `minimal` variant falls back to Material's defaults and renders the plain checkmark. Separately, the export dialog's `.type_toggle_group` overrode the group's default `overflow: hidden` with `overflow: visible`, so the selected toggle's square background escaped the rounded border — the override was removed. So the toggles are never clipped by that `overflow: hidden` when they don't fit the dialog width, the group is now `display: flex` (filling the dialog instead of growing past it) and each toggle can shrink (`min-width: 0`), truncating long labels with an ellipsis; it also keeps its natural height (`flex-shrink: 0`) so the dialog's column layout can no longer squash it vertically when space is tight.
* **action-hierarchy / o-button**: A disabled button's **icon** is now greyed out too. The importance colour classes (`o-button--importance-*`) scoped only the label `color` to `:not(:disabled)`, but the icon colour tokens (`--mat-icon-color`, etc.) were applied unconditionally, so a disabled action kept its coloured icon. All colour overrides in `o-action-importance-color` are now scoped to `:not(:disabled)`, so a disabled button falls back to Material's disabled colours for both label and icon.
* **o-table**: The table is now transparent so it shows the parent container's background (e.g. a white card) instead of Material's opaque surface colour. The sticky header (fixed-header is on by default) keeps an opaque, theme-aware background via `var(--o-table-background, var(--o-bg-card))` so scrolled rows do not show through it; override `--o-table-background` to match a differently-coloured container.

### Features
* **o-app-sidenav**: The app-layout menu (open state) is now built on Material's `mat-nav-list` / `mat-list-item` instead of custom `ul > li > a[mat-button]` markup. Each item/group header renders as `a[mat-list-item]` with the `matListItemIcon` / `matListItemTitle` / `matListItemMeta` slots (built-in ellipsis, keyboard navigation and ARIA roles). The **appearance is unchanged**: the M3 list tokens are pinned to the legacy metrics (40/36/32px rows, 14/12/11px type, 24/20px icons, 16px icon-text gap, 8px rounded rows), the M3 hover/focus state layers are disabled in favour of the legacy `--o-sidenav-hover-bg` / `--o-sidenav-selected-bg` backgrounds and hover-primary colours (bridged into the list label/icon tokens), selection keeps using the `o-app-sidenav-viewer-sidenav-item-selected` class, and the level-1 children guide line is reproduced per item (as a background gradient at the label's old position, recolouring on hover/selection). The closed state (icon rail) keeps the previous icon-only `mat-button` markup. Apps styling the open-state menu through `.mdc-button__label` or `a.mat-mdc-button` selectors must adapt to the new list DOM.
* **theming**: `mat-button-toggle` now has the **same height as the buttons** at every density scale. `$_extended-density-tokens` documented a `--mat-standard-button-toggle-height` override that was never actually included, so the toggle followed Material's own scale (48/44/40/36/24px), never matching the button heights. The token is now emitted per scale aligned with `--mdc-*-button-container-height`: 40px at scale 0 (M3 default button height), 36px at -1/-2 and 32px at -3/-4/-5. Applies when using `ontimize-theme-density-extended()`.
* **theming**: Filled form fields now keep their floating label visible at **every** density scale. Material hides the filled label whenever the container height drops below 52px (scales -2 → -5); the theme already forced it back at -2 and now also at -3/-4/-5 via `--mat-form-field-filled-label-display: block` in `$_extended-density-tokens`, with the with-label paddings derived from Material's own formula (spec top 24 / bottom 8 minus `(56px - height) / 2`, clamped at 0): -3 → 18/2, -4 → 16/0, -5 → 14/0. Applies when using `ontimize-theme-density-extended()`.
* **o-button**: Icon-only buttons are now accessible to screen readers. A new `aria-label` input sets the button's accessible name; when it is not provided the name mirrors the `label` and, for icon-only buttons (no `label`), falls back to the `attr` and finally the icon name, so every `o-button` is announced. The value is translated with `oTranslate` and bound to the native `<button>` via `[attr.aria-label]` on every variant (basic/raised/stroked/flat/icon/fab/mini-fab).

### Breaking Changes
* **action-hierarchy / o-button**: The shared importance CSS classes were renamed from `o-action--importance-{primary,warn,default}` to `o-button--importance-{primary,warn,default}` (defined in `o-button-theme.scss` and applied by `o-button`, `o-table-button`, the `o-form` toolbar, `o-service-component` and the framework dialogs). Apps that reference the old class names in their own stylesheets or templates must rename them. The unrelated `o-action--filled-default` class is unchanged. See the migration guide (section 18.7).

---

## 18.0.0-next.8 (2026-07-03)
### Bug Fixes
* **o-date-input**: `getValue()` now returns the value according to the configured `value-type` instead of always returning a timestamp. Previously any `Date` held internally was coerced to a numeric timestamp, so `value-type="date"` (and, indirectly, the other types) did not round-trip its declared type. The current value is now normalized through a moment and `Util.parseByValueType`, so `getValue()` returns a `number` for `timestamp`, a `Date` for `date`, an ISO string for `iso-8601` and a formatted string for `string`. It also returns `undefined` when the field holds an invalid/incomplete date (e.g. while a digit is being deleted), so subscribers to `valueChanges` no longer receive the previous value for a non-valid entry.
* **o-table**: The `empty-cell` class is now applied based on the cell's *displayed* content instead of the raw `row[column.name]` value. A new `OColumn.isEmptyCell(row)` drives the binding: action columns (`action` / `editButtonInRow` / `detailButtonInRow`) — which render a button/icon rather than a field — and columns not bound to a data field (no `name`, or the row has no such property, e.g. custom renderers that render from row data) are never marked empty; for data-backed columns with a renderer the emptiness is evaluated over the formatted value (`renderer.getCellData`), so a value formatted to blank counts as empty and a non-blank rendering of an empty raw value does not.
* **o-date-input**: The displayed date is now cleared when the value is set to `null`/`undefined` (e.g. via `[ngModel]` or a reactive `patchValue`). `ensureODateValueType` returned early for a non-defined value without resetting the internal `dateValue`, so the `<input>` (bound to `[value]="getValueAsDate()"`) kept showing the previous date; only `clearValue()` reset it. It now resets `dateValue` on the not-defined branch too.
* **inputs**: Fixed an `ExpressionChangedAfterItHasBeenCheckedError` (NG0100) on the `subscriptSizing` binding of input components (visible on `o-date-input`). `oInputsOptions` — read by the `subscriptSizing` getter — was resolved in `ngAfterViewInit`, i.e. after the component template had already been checked, so the bound value flipped from `'fixed'` to `'dynamic'` after the first pass. It is now resolved in the constructor (alongside `selectAllOnClick`), while the DOM-dependent `Util.parseOInputsOptions` call stays in `ngAfterViewInit`.

---

## 18.0.0-next.7 (2026-06-11)
### Features
* **action-hierarchy**: New unified visual-hierarchy system for actions, decoupled from Angular Material button types. A new `OActionStyle` model (`{ variant?: 'outline' | 'flat' | 'basic' | 'raised'; importance?: 'primary' | 'warn' | 'default' }`) describes an action semantically; `importance` colours the label and icon (primary → `--mat-sys-primary`, warn → `--mat-sys-error`, default → the Ontimize foreground tokens `--o-fg-text` / `--o-fg-icon`) via the shared CSS classes `.o-action--importance-{primary,warn,default}` defined in `o-button-theme.scss`. On the shapes with a light/transparent container (`outline`, `basic`, `icon` and the elevated `raised`) the importance colours the label and icon; on the truly filled shapes (`flat`, `fab`, `mini-fab`) it instead drives the container colour through Material's palette (e.g. a `flat` + `warn` button gets a warn background), so the label keeps its legible on-container colour. Precedence is resolved by the pure `resolveActionStyle(attr, actionStyles, autoRules, default)` util: explicit configuration → component auto-rules → global default (`outline + default`).
* **o-form / o-table / o-grid / o-list / o-tree**: New optional input `action-styles` (`Record<string, OActionStyle>`, keyed by the action `attr`) to configure the appearance of the built-in actions without relying on `o-button`. By default every action renders as `outline + default`, and the **create** action is highlighted as the single primary action automatically: `o-form` makes the confirm action primary in INSERT mode (`attr=insert`) and in UPDATE mode (`attr=update`); `o-table` / `o-grid` / `o-list` / `o-tree` make the create action (`attr=add` on the table; `insert` on the others) primary. Other actions (refresh, edit, delete…) are `default`. Keys in `action-styles` are the action's exact internal `attr`. Custom action buttons resolve their style by `attr` too: a projected `o-table-button` resolves from its `o-table`, and a projected `o-button` resolves from the surrounding `o-table` / `o-grid` / `o-list` / `o-tree` / `o-form` (exposed through the new `OActionStyleProvider` DI token), so a custom button defaults to `outline` + `default` and automatically honours any `action-styles` keyed by its `attr` — explicit `variant`/`importance` on the button still win.
* **o-button**: New inputs `variant` (`outline` | `flat` | `basic` | `raised` | `icon` | `fab` | `mini-fab`) and `importance` (`primary` | `warn` | `default`), aligning `o-button` with the same semantic API as the components' built-in actions. `variant` maps to the Material button directive (outline → stroked, flat → flat, basic → basic, raised → raised, icon → icon, fab → fab, mini-fab → mini-fab); `importance` colours the text and icon on the light/transparent shapes (`outline`, `basic`, `icon`, `raised`), and the container colour on the filled shapes (`flat`, `fab`, `mini-fab`) so the label stays legible.
* **action-hierarchy**: New application-wide configuration via the `O_ACTION_STYLES_CONFIG` injection token (with a `provideOActionStyles(config)` helper from the public API). `OActionStylesConfig` exposes `default` (baseline `OActionStyle` applied to every action, replacing `outline + default`) and `actions` (per-`attr` overrides applied app-wide), so an app can set default variants/importances once instead of repeating `action-styles` on each component. The `resolveActionStyle` util now folds it into a per-field precedence (highest first): instance `action-styles[attr]` → global `actions[attr]` → component auto-rules → global `default` → framework default (`outline + default`). Therefore a per-instance `action-styles` still wins for that instance, the global per-`attr` config can override even the automatic primary highlight of the create action, and the global `default` stays below the auto-rules. Resolved by the built-in actions of `o-form` / `o-table` / `o-grid` / `o-list` / `o-tree`, by `o-table-button`, and by `o-button` (including standalone usage outside any host).
* **o-list / o-grid**: The built-in toolbar buttons (insert, refresh, and delete on `o-list` — `o-grid` has no delete button) now honour the `variant` from `action-styles` — not only the `importance`. In text mode (`show-buttons-text`) the button renders with the matching Material directive (outline → stroked, flat → flat, basic → basic, raised → raised) via a per-variant `@switch`; the filled variants (`flat`) route the importance to the container colour while the text/outline/raised variants colour the label, mirroring `o-button`. The floating insert FAB also routes `primary` / `warn` importance to its container colour. A new `getActionImportanceClassForVariant(attr)` helper on `AbstractOServiceComponent` returns the importance class only for the text-coloured variants. (In icon-only mode the toolbar buttons stay `mat-icon-button`.)
* **o-form-toolbar**: The built-in toolbar buttons (undo, refresh, insert, edit, delete, save, cancel and the confirm button) now honour the `variant` from `action-styles` / the global config too — not only the `importance` — in text mode (`show-header-actions-text`), via a per-variant `@switch` (outline → stroked, flat → flat, basic → basic, raised → raised). Filled variants route the importance to the container colour; icon-only mode keeps `mat-icon-button`. The toolbar gained `getActionVariant` / `getActionColor` / `getActionImportanceClassForVariant` helpers mirroring `AbstractOServiceComponent`. With this, every built-in action across `o-form` / `o-table` / `o-grid` / `o-list` supports both `variant` and `importance` (`o-tree`'s built-in buttons still honour `importance` only).
* **action-hierarchy**: A `flat` action with `default` importance now renders as a neutral **dark** solid button (charcoal `#2C2A29` container with white label/icon by default) **kept dark in both light and dark themes**, instead of Material M3's default filled colour (which is the primary tone). The styling is applied through a dedicated `.o-action--filled-default` class and is recolourable via two CSS custom properties — `--o-action-filled-default-bg` and `--o-action-filled-default-fg` — set once at `:root` (they survive the dark theme, which re-emits the class under `.o-dark` with higher specificity; a direct `--mdc-filled-button-container-color` override would not). Only `flat` is neutralised: `fab` / `mini-fab` variants keep Material's default container, and the built-in floating insert FAB of `o-list` / `o-grid` keeps Material's default background too (its icon is still tinted by the action importance).
* **inputs**: New `subscriptSizing` input on the input components (defined on `OFormDataComponent`, so available on `o-text-input`, `o-integer-input`, `o-real-input`, `o-date-input`, `o-combo`, `o-listpicker`, `o-currency-input`, `o-password-input`, `o-textarea-input`, etc.) and a matching `subscriptSizing` key in `OInputsOptions`. It maps to Angular Material's form-field `subscriptSizing`: `'fixed'` always reserves the vertical space for the hint/error line (default), while `'dynamic'` only occupies that space when a message is actually shown (useful for denser layouts). Resolution precedence: the per-input `subscriptSizing` value → `oInputsOptions.subscriptSizing` (e.g. provided globally) → default, which is `'dynamic'` when the input's `error-options` type is `lite` and `'fixed'` otherwise.
* **o-form**: New output `onLoadError`, emitted with the raw error or the unsuccessful `ServiceResponse` when the query of the form data fails. The default error dialog is only shown when there is neither a listener for `onLoadError` nor a `query-fallback-function`.
* **o-form**: New protected methods `postCorrectQuery(data)` and `postIncorrectQuery(result)`, which can be overridden to customise what the form does with the query result.
* **o-form**: `query-fallback-function` is now also executed when the service answers with an unsuccessful response, not only on HTTP errors.

### Bug Fixes
* **o-form-toolbar**: Fixed a malformed CSS class on the icon-only edit button (`o-form-toolbar-button-o-form-toolbar-button-edit` → `o-form-toolbar-button o-form-toolbar-button-edit`).

### Deprecations
* **o-button**: Inputs `type` and `color` are deprecated in favour of `variant` and `importance` respectively. They remain fully functional for backwards compatibility; when both are set, the new inputs win. Every legacy `type` now has a `variant` equivalent (including `icon` → `icon`, `fab` → `fab`, `mini-fab` → `mini-fab`); `color="accent"` has no `importance` equivalent and keeps working via the legacy input.

---

## 18.0.0-next.6 (2026-06-01)
### Features
* **o-form-service**: New input `initial-filter-function` on `OFormServiceComponent` (and all components that extend it: `o-combo`, `o-listpicker`, `o-radio`, etc.). Accepts a callback `() => { [key: string]: any }` whose return value is merged into the query filter on every data request, after parent-keys resolution. Mirrors the existing `initial-filter-function` already present on `AbstractOServiceComponent` (table, list, grid).

### Bug Fixes
* **o-form**: `CanDeactivateFormGuard` is now provided in `OFormComponent`'s own `providers` array. Previously it was only declared in the deprecated `OFormModule`, causing a `NullInjectorError` when the standalone component is used without that module.
* **o-date-input**: `MAT_DATE_FORMATS` is now provided in `ODateInputComponent`'s own `providers` alongside `DateAdapter`. `MatDatepickerInput` requires both tokens; omitting `MAT_DATE_FORMATS` threw `createMissingDateImplError` when `o-date-input` was used standalone without `OCustomMaterialModule`.
* **o-table**: `OTableFilterByColumnService` is now provided in `OTableFilterByColumnDataDialogComponent`'s own `providers`. The service was only declared in `OTableComponent`, but `MatDialog` creates dialogs under the application-level injector, so it was not visible inside the dialog and caused a `NullInjectorError`.

---

## 18.0.0-next.5 (2026-05-27)
### Features
* **o-form**: New outputs `onInsertError`, `onUpdateError`, `onDeleteError` emitted when the corresponding persistence operation fails (complement to the existing `onInsert` / `onUpdate` / `onDelete` which fire on success). Each event emits the raw error value (`any`). The framework's default error dialog acts as a **fallback**: it is only shown when no listener is subscribed to the corresponding output (`EventEmitter.observed === false`), preserving existing 15.x behaviour for forms that do not handle these events.
* **o-form**: New inputs `insert-function`, `update-function`, `delete-function` and `query-function` on `OFormComponent` that override the data-service call for each persistence/read operation. When the corresponding function is provided, the form invokes it instead of `dataService[insertMethod|updateMethod|deleteMethod|queryMethod]`; when absent, behaviour is unchanged. Each function must return `Observable<ServiceResponse>`, so the form's existing pipeline (validation, `onBefore*` events, loader, response unwrapping, `postCorrect*`/`postIncorrect*`, form cache and `closeDetail`) keeps working untouched. Signatures mirror the data-service methods so they are drop-in: `insertFunction(values, entity, sqlTypes?)`, `updateFunction(filter, values, entity, sqlTypes?)`, `deleteFunction(filter, entity, sqlTypes?)`, `queryFunction(queryParams: OQueryParams)`. This enables use cases such as uploading files (e.g. `forkJoin([...uploads])`) before persisting and injecting the resulting codes into the record, while the form still drives validation and post-processing. Provide the functions via property binding (`[insert-function]="fn"`) or by assigning them on the component instance (`@ViewChild(OFormComponent)`). Notes: `query-function` bypasses the service's response parser / name-convention, so the emitted `ServiceResponse.data` must already match the form field names; errors thrown by a custom function reach `postIncorrect*` (and the `onInsertError`/`onUpdateError`/`onDeleteError` outputs) as whatever the returned `Observable` errors with (typically an `HttpErrorResponse`).
* **o-form**: New input `show-back-button` on `OFormComponent` that controls the visibility of the toolbar back-arrow button. Accepted values: `'auto'` (default — visible when the form is rendered as a detail, matching previous behaviour), `'yes'` / `'true'` / `'all'` (always visible), `'no'` / `'false'` (never visible), or a list of mode codes separated by `;` reusing the `header-actions` vocabulary: `R` (INITIAL mode), `I` (INSERT mode), `U` (UPDATE mode). Examples: `show-back-button="I;U"` (visible only while editing/creating), `show-back-button="R"` (visible only while viewing a record). The input is propagated from `OFormComponent` to `OFormToolbarComponent`; the existing `isDetail` check is preserved as the fallback when the input is not set, so all current forms continue to render the back button exactly as before.
* **theming**: Form-field placeholders are now attenuated via `--o-fg-hint`. The token resolves to `rgba(0, 0, 0, 0.38)` in light themes and `rgba(255, 255, 255, 0.38)` in dark themes (foreground `hint-text` role), automatically adapting per theme. Applied to both `--mdc-filled-text-field-input-text-placeholder-color` and `--mdc-outlined-text-field-input-text-placeholder-color` in `o-apply-tokens`. Consumers can override `--o-fg-hint` to customise all hint/placeholder colours in one place.
* **theming**: Form-field borders are now aligned with `--mat-sys-outline-variant` (applied by `ontimize-neutral-surfaces`). Both the outlined text-field border (`--mdc-outlined-text-field-outline-color`) and the filled text-field bottom indicator (`--mdc-filled-text-field-active-indicator-color`) reference the same neutral divider colour, giving a coherent visual hierarchy across inputs, dividers and table rows.
* **theming**: `--mat-sys-outline` is now overridden to `var(--mat-sys-outline-variant)` inside `ontimize-neutral-surfaces`, so chips, expansion panels, button toggles, switches and steppers share the same subtle neutral border colour as form fields.
* **theming**: Filled `mat-form-field` label is now visible at density `-2` (`--mat-form-field-filled-label-display: block`) with tuned vertical paddings (`--mat-form-field-filled-with-label-container-padding-top: 20px`, `…-bottom: 4px`). Density `-4` adds `--mat-form-field-container-vertical-padding: 9px` for better breathing room. Material's default at scale `-3+` was hiding the floating label inside filled fields.
* **theming**: Density `-1` and `-2` button heights updated from 32 px → 36 px to follow Material's intermediate density progression. Scales `-3` to `-5` remain at 32 px.
* **theming**: Font-size per density is now driven by `$_extended-density-tokens`. The table emits `font-size` on the root element (16 px for scales 0 → -2, 14 px for -3 → -5) so all rem-based components — including Material's hardcoded `1rem` floating labels — scale uniformly with the chosen density.

### Bug Fixes
* **file-input**: The native file-selector dialog no longer opens twice when the floating `<mat-label>` is clicked. Clicking a labeled input causes the browser to dispatch both the label's click and a synthetic click on the input — both previously bubbled up to `<mat-form-field>` and triggered `inputFile.click()` two times. A new `openFileSelector()` method on `OFileInputComponent` collapses duplicate clicks within a 200 ms window.
* **input validation**: `markAsTouched` is no longer called when the parent form is not yet available, preventing a `null` reference when inputs are used outside `<o-form>`.
* **o-app-layout**: Sidenav background and text colours corrected in dark mode.
* **o-data-toolbar**: Added vertical padding so the toolbar matches the Ontimize toolbar spacing pattern.
* **o-tree**: Background colour now matches the underlying `mat-tree` default, avoiding a visible mismatch when the tree is placed inside a card.
* **o-form-service**: Static-data combos no longer trigger an unnecessary refresh on initialization.
* **theming**: Multiple formatting and consistency fixes in `ontimize-base-style.scss` (no functional changes).

---

## 18.0.0-next.4 (2026-05-21)
### Features
* Integrated changes from versions **15.9.1**
* **theming**: Added `ontimize-neutral-surfaces($theme)` mixin to the public API (`ontimize-style.scss`). Calling it after `ontimize-theme-styles()` enables "Clear SaSS" surface overrides: removes the primary-colour tint from elevated surfaces (`--mat-sys-surface-tint: transparent`), flattens elevated card shadows (`--mdc-elevated-card-container-elevation: 0`), sets neutral opacity-based dividers via `--mat-sys-outline-variant`, and fixes the slider inactive track so it stays visible without primary tint.
* **theming**: Global scrollbar styles replaced with a Clear SaSS implementation. Track is transparent; thumb uses `--o-scroll-thumb` (primary colour at 30% opacity, compiled to a static `rgba` at SCSS build time so it resolves inside `::-webkit-scrollbar` pseudo-elements). Modern `scrollbar-width: thin` / `scrollbar-color` added for Firefox and Chrome 121+.
* **theming**: Oxygen neutral palette extended with custom tones (`85`, `93`, `97` for light surfaces; `13`, `15`, `19` for dark surfaces) that map directly to each background level. `o-mat-light-theme` / `o-mat-dark-theme` now accept an optional `neutral` key in the config map; when provided, `ontimize-light/dark-theme-background()` derives all levels from palette tones instead of hardcoded hex values.
* **inputs**: Input components (`o-text-input`, `o-integer-input`, `o-date-input`, `o-combo`, `o-checkbox`, `o-currency-input`, `o-daterange-input`, and all other Ontimize inputs) can now be used **outside of `o-form`** with native Angular reactive forms. Bind any input directly via `[formControl]="myControl"` or `ngModel` without wrapping it in an `<o-form>`. Each component implements `ControlValueAccessor` and registers itself as `NG_VALUE_ACCESSOR`. An `IOFormParent` interface and `O_FORM_CONTEXT` injection token replace the previous hard dependency on `OFormComponent` in the constructor — components inject the token optionally, so they degrade gracefully when no parent form is present.

### BREAKING CHANGES
* **inputs**: All Ontimize input components no longer accept `OFormComponent` as a constructor parameter. If you have custom components that extend `OFormDataComponent`, `OFormServiceComponent`, or `OBooleanFormDataComponent` and pass a `form` parameter via `super(form, elRef, injector)`, update the call to `super(elRef, injector)` and remove the `@Optional() @Inject(forwardRef(() => OFormComponent))` parameter. The form context is now resolved automatically via `inject(O_FORM_CONTEXT, { optional: true })`.
* **theming**: `oxygen` theme no longer sets custom font sizes or weights. All type scale now inherits from Material M3 system tokens. The `--o-font-<level>-size/line-height/weight` tokens are no longer emitted — replace any remaining references with the equivalent `--mat-sys-*` token.
* **theming**: `--o-input-icon-size` token removed. Input prefix/suffix icon size is now hardcoded to `20px` in the component styles.
* **theming**: `html { font-size }` override removed from `typography.scss`. The base font size is no longer forced to `14px` — Material and the browser manage the type scale.
* **theming**: `font-family` on `html` is now driven exclusively by `--o-font-family`, which is emitted dynamically from the `font-family` defined in the theme's typography config passed to `o-mat-light-theme` / `o-mat-dark-theme`. The hardcoded `'Noto Sans'` fallback is replaced by `system-ui, sans-serif`.

## 18.0.0-next.3  (2026-05-18)
### Features
* **theming**: Updated oxygen theme color palettes.

### Bug Fixes
* **guards**: `CanDeactivateFormGuard` and `CanActivateFormLayoutChildGuard` no longer throw `NullInjectorError` in Angular 14+. The router resolves `canDeactivate`/`canActivateChild` guard classes from the environment injector (root level), not from the component injector. Pushing the guard class directly onto the route array made it invisible to the router. Both guards are now registered as arrow function wrappers that capture the already-resolved instance from the component injector, so the router does not need to resolve them itself.
* **theming**: Button heights for density scales −1 to −5 are now fixed at 32 px via `--mdc-text/filled/protected/outlined-button-container-height` in `$_extended-density-tokens`. Density 0 uses Material's default (40 px).
* **theming**: Quickfilter form-field height (`o-table`, `o-list`, `o-tree`, `o-grid`) now respects the configured density instead of being hardcoded to 32 px.
* **theming**: Hardcoded heights removed from `o-form-toolbar`, `o-data-toolbar`, and `o-search-input` — these components now follow the density scale.
* **theming**: Form toolbar background set to transparent.
* **theming**: Button hover override styles reset to Material defaults.

### BREAKING CHANGES
* **theming**: `--o-button-height` token removed. Button heights are now controlled exclusively by Material's native density tokens (`--mdc-text-button-container-height`, `--mdc-filled-button-container-height`, `--mdc-protected-button-container-height`, `--mdc-outlined-button-container-height`). Remove any custom SCSS that reads `--o-button-height` and use the corresponding MDC token directly.
* **theming**: Per-level typography tokens removed (`--o-font-<level>-size`, `--o-font-<level>-line-height`, `--o-font-<level>-weight`). Font sizes and weights now inherit from Material M3 system tokens (`--mat-sys-*`). Only `--o-font-family` is still emitted. Replace any SCSS that consumed `--o-font-*-size` / `--o-font-*-weight` with the corresponding `--mat-sys-*` token (see migration guide for equivalences).


---

## 18.0.0-next.2 (2026-05-12)

### BREAKING CHANGES
* **theming**: `o-mat-light-theme` and `o-mat-dark-theme` now follow Material 3's native API. The factory accepts a single config map (M3 shape) instead of positional `$primary`/`$accent`/`$warn`/`$typography`/`$density` arguments. Custom palettes built with `mat.m2-define-palette` are no longer accepted — pass a Material 3 palette: a predefined one (`mat.$azure-palette`, `mat.$rose-palette`, etc.) or one generated via `ng generate @angular/material:m3-theme`. The `$accent` and `$warn` parameters are removed (M3 has no `accent`; `warn` is auto-derived as `error`). New optional `tertiary` parameter follows M3 semantics.

  Before (`18.0.0-next.1`):
  ```scss
  $primary: mat.m2-define-palette($my-palette);
  $accent:  mat.m2-define-palette($my-palette);
  $theme: ontimize-style.o-mat-light-theme($primary, $accent, $warn, $typography, -2);
  ```

  After (`18.0.0-next.2`):
  ```scss
  $theme: ontimize-style.o-mat-light-theme((
    primary:    mat.$azure-palette,           // M3 palette (predefined or generated via CLI)
    tertiary:   mat.$blue-palette,            // optional
    typography: my-typography.$typography,
    density:    -2,
  ));
  ```

* **theming**: `--o-primary-{50..900,A100..A700}`, `--o-primary-contrast-*`, `--o-accent-*`, `--o-accent-contrast-*`, `--o-warn-*` and `--o-warn-contrast-*` CSS custom properties are no longer emitted. Custom SCSS that read these tokens must migrate to Material 3 system tokens:

  | Old `--o-*` token | New M3 token |
  |---|---|
  | `--o-primary-500` | `--mat-sys-primary` |
  | `--o-primary-contrast-500` | `--mat-sys-on-primary` |
  | `--o-primary-50` / `-100` (tints) | `--mat-sys-primary-container` or `color-mix(in srgb, var(--mat-sys-primary) X%, transparent)` |
  | `--o-primary-800` (deep tone) | `--mat-sys-on-primary-container` |
  | `--o-accent-500` | `--mat-sys-tertiary` |
  | `--o-accent-contrast-500` | `--mat-sys-on-tertiary` |
  | `--o-accent-100` | `--mat-sys-tertiary-container` |
  | `--o-warn-500` | `--mat-sys-error` |
  | `--o-warn-contrast-500` | `--mat-sys-on-error` |

  All other `--o-*` tokens (`--o-bg-*`, `--o-fg-*`, `--o-font-*`, `--o-button-height`, `--o-input-icon-size`) are unchanged.

### Features
* **theming**: Material 3-native theming. Material's M3 token set is now generated from the consumer's primary palette (instead of the previous hardcoded `mat.$azure-palette` + `mat.$blue-palette`), so all `--mdc-*` and `--mat-sys-*` tokens emit the consumer's brand colour automatically — including `--mdc-filled-button-container-color`, slider/checkbox accents, ripples, focus indicators, etc. Previously these tokens leaked Material's default azure/blue colour regardless of the consumer's primary.
* **theming**: Optional `tertiary` parameter (M3 role). When omitted, Material derives `tertiary` from `primary` automatically.

### Bug Fixes
* **theming**: fix `--mdc-filled-button-container-color` and other branded MDC tokens picking the hardcoded azure palette instead of the consumer's primary.
* **table**: `o-table-no-results` row is now shown/hidden by toggling `display` instead of removing/re-appending the `<span>` — fixes message duplication on repeated filter changes. The row also gets the `mat-mdc-row` class for consistent styling.
* **combo**: `o-combo` no longer renders taller than other inputs — fixed by resetting `--mat-select-trigger-text-line-height: normal` (was inheriting M3 `body-large-line-height: 1.5`) and setting `.mat-mdc-select-arrow-wrapper { height: 100% }` so the arrow wrapper does not force a fixed 24 px height.
* **theming**: `--mat-select-trigger-text-line-height: normal` added to all density scales in `$_extended-density-tokens` so the select height stays aligned with native inputs at every density.
* **theming**: quickfilter icon-button: add `padding: 0` to reset the MDC hardcoded padding when `--mdc-icon-button-state-layer-size` is reduced to 20 px; add `--mat-icon-button-touch-target-display: none` to suppress the 48 px touch-target pseudo-element that was offsetting the icon.

---

## 18.0.0-next.1 (2026-05-06)

### Features
* **pagination**: improved pagination styles
* **theming**: extended density system — new `ontimize-theme-density($scale)` and `ontimize-theme-density-extended($scale)` mixins exported from `ontimize-style.scss`. The extended mixin fills the gaps in Angular Material's density token table for scales `-4` and `-5` (`mat-form-field`, `mat-paginator`) and keeps `--o-button-height` in sync with the density scale (40/36/32/28/28/24px from 0 to -5). `ontimize-theme-styles` applies these overrides automatically when `$density` is set in the theme. Material's default of hiding the floating filled label from scale `-3` onwards is overridden — `--mat-form-field-filled-label-display: block` is forced on every scale, with reduced label `font-size` (12px / 11px) at deeper scales for legibility

### Bug Fixes
* **flex-layout**: add `o-flex-col-*` variants (`o-flex-col-20/45/50/80/100`) for column-direction flex containers — percentage classes use `max-height` instead of `max-width`, which is correct when the parent has `flex-direction: column`
* **flex-layout**: add `box-sizing: border-box` to `o-flex-fill`, `o-flex-50/20/80/45/100` and `o-flex-50px` to prevent padding overflow
* **theming**: restore `color` input support (`mat-primary` / `mat-accent` / `mat-warn`) for `mat-toolbar` and `mat-icon` with M3 theme via `_mat-color-input-backwards-compatibility()` mixin; add `mat.color-variants-backwards-compatibility()` for buttons, checkboxes and progress-bar
* **theming**: updated `--mat-divider-color` and `--mat-outline` tokens
* **table**: fix `NgTemplateOutlet` in dialogs, padding and `box-sizing` in `o-table-container`
* **sidenav**: improved `o-app-sidenav` styles
* **form-layout**: fix close icon in form-layout tabgroup; fix form layout manager styles
* **form-layout**: replace `ontimize:close` SVG icon with standard `close` Material icon
* **dialog**: fix dialog title styles
* **tabs**: remove border in `.mat-mdc-tab-label-container`; improve tabgroup tab styles
* **a11y**: add `aria-hidden="false"` to `mat-icon` with `matBadge`
* **styles**: fix `o-grid` overflow — remove `padding-bottom` from `mat-grid-list`; add `display: flex` to `mat-tab-label-container` in `ontimize.scss`
* **build**: add `compilationMode: "partial"` to `tsconfig.lib.json` (required for Angular 18 library publishing)

### Miscellaneous
* **migration**: document row vs column class selection (`o-flex-*` vs `o-flex-col-*`) in `MIGRATION_GUIDE.md`
* **migration**: rewrite section 3.5 of `MIGRATION_GUIDE.md` to document the extended density system, with token tables for all scales and four override options (factory, scope override, `map.merge`, per-component)

---

## 18.0.0-next.0 (2026-04-29)

### Features
* **theming**: Material 3 theming via `mat.define-theme()` with configurable `$density`, `$typography`, and `$warn` params in `o-mat-light-theme` / `o-mat-dark-theme` factory
* **theming**: expose `--o-*` CSS custom properties (primary, accent, warn palettes, foreground, background, typography levels) for runtime theming
* **theming**: versioned SCSS entry points — `ontimize-style.scss` (v18 / M3) and `ontimize-style-v15.scss` (legacy M2)
* **theming**: dark mode tokens — M3 surface/background tokens adapt automatically to `$dark-theme`
* **standalone**: add `provideOntimizeWeb()` to support `bootstrapApplication()` standalone bootstrap
* **icons**: migrate from Material Icons (ligatura) to Material Symbols Outlined
* **standalone**: all components, directives and pipes are standalone and can be imported directly
* **guards**: functional guards `authGuard`, `permissionsGuard` and `canActivateFormLayoutChildGuard`
* **forms**: typed forms, `FormGroup` / `FormControl` instead of `UntypedFormGroup` / `UntypedFormControl`
* **templates**: migrate all templates to the Angular control flow syntax (`@if` / `@for` / `@switch`)

### BREAKING CHANGES
* **angular**: requires Angular 18.2
* **layout**: `@angular/flex-layout` is no longer a dependency. Replace its attributes (`fxLayout`, `fxFlex`…) with the `o-flex-*` and `o-layout-align-*` CSS classes

### Deprecations
* **modules**: `OntimizeWebModule` and the module of each component (`OFormModule`, `OTableModule`…) are deprecated. They still work as wrappers of the standalone components

### Bug Fixes
* **o-button**: vertically center `mdc-button__label` content
* **o-container**: `layoutAlignStyles` now returns empty styles when `layout-align` input is not set, avoiding unintended overrides of CSS defaults
* **inputs**: replace custom SVG ontimize icons with standard Material icons for percent and currency suffix icons; resize prefix/suffix and quickfilter icons to 20px
* **theming**: fix `input` typography level separate from `body-1` to allow independent `font-size` control for `mat-form-field`
* **theming**: fix token emission order — `o-apply-tokens` emits after `mat.all-component-themes()` so `--mat-*` / `--mdc-*` overrides always win
* **theming**: set global button height to 32px via `--o-button-height` and derived MDC tokens
* **sidenav**: fix horizontal scroll and refactor v15/v18 styles
* **deps**: bump `ngx-material-timepicker` to 13.1.1 for luxon 3.x compatibility
* **types**: widen boolean inputs to `boolean | string` for ng-packagr partial compilation

### Miscellaneous
* **migration**: add `MIGRATION_GUIDE.md` for consumers upgrading from Angular 15 to 18

---

## 15.9.0 (2026-03-16)
### Features
* **o-form-layout-dialog**: add fullscreen toggle button option ([91c453b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/91c453bf623f3ec58ba214d63e27150eeb1665fb)) Closes [#2074](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2074)
* **o-form-layout-manager**: add new `sidenav` mode with configurable inputs `sidenav-position`, `sidenav-width` and `sidenav-backdrop` ([3b9b558](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3b9b55888558390190c7fc7a409d19716c085df4)) Closes [#2025](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2025)
* **o-service-component**: add new input `filter-builder-function` to resolve `OFilterBuilderComponent` dynamically at query time ([699563c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/699563ceb0cd5a1a1920ca2417c50d59252985ba)) Closes [#2101](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2101)
* **o-table**: add new inputs `tooltip` and `tooltip-icon` in `o-table-column` to display a tooltip and an optional SVG icon in table header ([cb166e4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cb166e4adb3393b4e99e7bffcca2efdf80922609)) Closes [#2090](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2090)
* **o-table-columns-filter-column**: add new inputs `date-format`, `date-value-type` and `mode` ([ce6aba4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ce6aba49ec1d553ac91601e0c1924167da7b9c53)) Closes [#2088](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2088)
* **o-table-cell-renderer-currency**: add new input `currency-symbol-column` to support dynamic currency symbol from row data ([9cebb10](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9cebb103d6c9bb4bb9551ad434ac379135b82e49)) Closes [#2058](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2058)

### Bug Fixes
* **o-grid**: move and unify common quickfilter styles to fix toolbar height and padding to match `o-table` toolbar ([7a41946](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7a41946a8a401776d161ac9059cb68d58e0b4e91)) Closes [#2067](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2067)
* **o-table**:
  * Fix group row background color not applied to last column when row selection is enabled ([11a9112](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/11a91121a09419e6ceb7d2e4c13c63fcb6834c62)) Closes [#2093](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2093)
  * Fix vertical scroll position resetting to top after editing a cell value ([067d127](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/067d127c49e3b08b97416105cae23556af1e1521))([1365feb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1365feb)) Closes [#2005](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2005)
  * Fix `reinitialize` method not hiding the skeleton and not restoring the data pipeline
  when `query-on-init` is `false` or `static-data` is set.([c52f391](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c52f391)) Closes [#2106](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2106)

### Miscellaneous
* **deps**: update dependencies to latest compatible versions, replace `observer.next()` with meaningful emission values for RxJS ~7.8.0 compatibility ([beec3c2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/beec3c27fed26fe9e3a33d5df5f50d118b10cea3)) Closes [#2081](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2081)

## 15.8.3 (2026-02-18)
### Features
* `BaseRequestArgument` now has access to `PaginationContextService` to retrieve the current pagination state during request argument parsing. This enables custom request argument adapters to access pagination context directly.([e440c5d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e440c5d)) Closes [#2075](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2075)
* **o-table**: new input `initial-filter-function` , allowing a callback `() => Expression | { [key: string]: any }` that returns an initial filter to be applied on **every query**.([58770bc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/58770bc)) Closes [#2073](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2073)


## 15.8.2 (2026-02-04)
### Bug Fixes
* **o-table**:
  * Fixed `quick-filter-placeholder` input not working ([024a85a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/024a85a)) Closes [#2057](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2057)
  * Fixed the column filter icon state is not updated when all columns are disabled ([c3928d0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c3928d0)) Closes [#2069](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2069)
  * Fixed that in *Show/Hide Columns* modal does not respect the original columns order ([9748a2a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9748a2a)) Closes [#2059](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2059)

## 15.8.1 (2026-01-22)
### Bug Fixes
* **o-table**:
  * Fixed a regression introduced in version **15.8.0** that caused vertical scrollbars to disappear ([0b1cae0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0b1cae0)) Closes [#2050](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2050)
  * Fixed preserved vertical scroll position in `o-table` after editing cell values.([89d174e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/89d174e)) Closes [#2005](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2005)
* **o-radio**: Fixed incorrect radio label behavior when multiple `o-radio` components were used in the same view due to duplicated input IDs.([83cbfb9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/83cbfb9)) Closes [#2048](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2048)

## 15.8.0 (2026-01-16)
### Features
* **o-table**:
  * Add new events: ([91c5093](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/91c5093)) Closes [#2029](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2029)
    * `onFilterByColummChange`:  Emitted when column filters change
    * `onSearch`:Emitted when quick filter changes
    * `OnSortChange`: Emitted when sorting changes
  * Now `updateStateStorage` method is public ([7fac51d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7fac51d)) Closes [#2030](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2030)
  * New cell renderers:
    * `o-table-cell-renderer-list` ([767b7c2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/767b7c2)) Closes [#2028](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2028)
    * `o-table-cell-renderer-chip` ([a65a6fd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a65a6fd)) Closes [#2027](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2027)
  * Extended `O_TABLE_GLOBAL_CONFIG` injection token with new properties:
    * `selectionOnRowClick`: Control row selection behavior on click ([5207991](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5207991)) Closes [#2043](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2043)
    * `horizontalScroll`: Enable horizontal scrolling globally ([36dacb9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/36dacb9)) Closes [#2039](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2024)


### Bug Fixes
* **o-table**:
  * Fixed `horizontal-scroll` not working when virtual-scroll is enabled ([36dacb9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/36dacb9)) Closes [#2039](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2024)
  * Fixed missing `onClick` event when `detail-mode="none"` and `selection-mode="no"` ([5207991](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5207991)) Closes [#2037](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2037)
  * Fixed unwanted horizontal scroll in column filter dialog ([7b595b4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7b595b4)) Closes [#2031](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2031)
* **o-table-colum**: Fixed `value-base` not working with `type=percentage` ([2e1e01b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2e1e01b)) Closes [#2034](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2034)


## 15.7.1 (2025-11-27)
### Features
* **o-hour-input**: Improved time input formatting ([db78c7b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/db78c7b))([8c82f97](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8c82f97)) Closes [#2007](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2007)
* **o-table**:Added skeleton loader support for sorting and pagination when pageable="no".([3b6b93b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3b6b93b)) Closes [#2001](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2001)
* **o-table-column-aggregate**: The `aggregate-function` callback now receives two additional optional parameters: the column attribute (columnAttr) and a reference to the table instance ([2bb94c8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2bb94c8)) Closes [#2013](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2013)

### Bug Fixes
* **o-table**:
  * Fixed text misalignment in columns that are neither sortable nor filterable ([7348394](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7348394)) Closes [#2004](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2004)
  * Fixed the new columns were not visible after updating both columns and visible-columns ([cfd0245](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cfd0245)) Closes [#2012](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2012)
* **o-table-cell-editor-time**: Fixed focus timing after the time picker closes ([20215c5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/20215c5)) Closes [#2009](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2009)
* **o-table-column-aggregate**:
  * Fixed the `count` operation failed when the source column used a custom renderer (e.g., date, service, and other formatted values). ([3b0a746](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3b0a746)) Closes [#2015](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2015)

### Breaking changes
* **o-table-column-aggregate**: Renamed `function-aggregate` to `aggregate-function`.([2bb94c8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2bb94c8)) Closes [#2013](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/2013)


> [!NOTE]
Passing function calls directly to static-data (e.g. `[static-data]="getData()"`) is a bad practice that causes continuous re-evaluation and leads to malfunctioning behavior in components such as o-list, mat-table, o-grid and o-tree.
Always pass a static reference instead (e.g. `[static-data]="data"`).

## 15.7.0 (2025-10-22)
> [!NOTE]
> In this version, the features and bugfixes of versions [15.5.9](#1559-2025-09-02) were integrated

### Features
* **o-table**: Updated `reinitialize` method to accept new optional parameters `data` of type `ServiceResponse` and `paginationData` of type `PaginationData`, allowing table and pagination reinitialization without a new query ([071b13a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/071b13a)) Closes [#1990](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1990).


* **o-table-columns-filter-column**:
  * Allow configuration of a custom service, service-type or entity for advanced or customized data retrieval. ([520cae7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/520cae7)) Closes [#1989](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1989).
  * Add support to disable filter icon and show a configurable info message on click ([0509fc7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0509fc7)) Closes [#1986](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1986).
  * Allow configuration of visible columns in the modal when `filter-values-in-data="all-data"`.([28937f0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/28937f0)) Closes [#1988](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1988).

### Bug Fixes
* **o-table**: Fixed issue where scrolling was not displayed in "Show/Hide Columns" mode when there were too many columns.([0a109ce](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0a109ce)) Closes [#1991](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1991).

## 15.6.2 (2025-09-24)
### Features
* **o-table**: Added new method `updateColumnTitles`([ebf5186](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ebf5186)) Closes [#1978](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1978)

### Bug Fixes
* **o-table**: Fixed an error that occurred when deleting records from the `o-table` component.([4082102](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4082102)) Closes [#1979](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1979)
* **o-list**: Fixed an issue where the delete button was not enabled when items were selected.([97e8a60](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/97e8a60)) Closes [#1981](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1981)

## 15.6.1 (2025-08-20)
### Bug Fixes
* Fixed `serviceResponseAdapterFactory` returning `JSONAPIServiceResponseAdapter` for services extending `OntimizeService`.([0daad3a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0daad3a)) Closes [#1959](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1959)

## 15.6.0 (2025-08-06)
> [!NOTE]
> Official migration guide for updating to version `15.6.0`:
  👉 [https://ontimizeweb.github.io/docs/migration-15.x.x-to-15.6.0/](https://ontimizeweb.github.io/docs/migration-15.x.x-to-15.6.0/)

  ### Add-ons Compatibility with `ontimize-web-ngx@15.6.0`

  The following add-ons require `ontimize-web-ngx@15.6.0` to function correctly:

  |  Add-on Name                        | Add-on Version | Required `ontimize-web-ngx` Version |
  |--------------------------------------|-------------------|----------------------------------------|
  | `ontimize-web-ngx-chart`             | `15.1.0`          | `15.6.0`                               |
  | `ontimize-web-ngx-report`            | `15.2.0`          | `15.6.0`                               |
  | `ontimize-web-ngx-filemanager`       | `15.1.0`          | `15.6.0`                               |


### Feature
* Full adaptation to [JSON:API](https://jsonapi.org/) specification for improved interoperability. ([da5e1a5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/da5e1a5)) Closes [#1525](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/#1525)
* Support for for **multiple keys** adaptation in CRUD operations, enhancing compatibility and flexibility in data handling to the [JSON:API](https://jsonapi.org/) Closes[#20](https://github.com/OntimizeWeb/northwind-jsonapi/issues/20)
* New injection token `O_REQUEST_ADAPTER` to allow request customization.
* Implemented a **naming convention** for data access, enforcing consistent **uppercase/lowercase** usage.
* **o-table, o-grid, o-list, o-tree, o-form, o-table-cell-renderer-service,o-file-input, o-combo, o-list-picker, o-radio**: New input `configure-service-args` to allow configure service

### Breaking changes
> [!NOTE]
>  The library has been fully adapted to [JSON:API](https://jsonapi.org/), which requires updates to both API request/response formats and certain APIs within the library.

* `OntimizeBaseService` is **now** an abstract class and must be subclassed. You can replace by OntimizeService, OntimizeEEService and JSONApiService
* Renamed `OntimizeQueryArgumentsAdapter` to `OntimizeRequestArgumentsAdapter`
* **Config**: `servicesConfiguration` property type has changed from `Object` to  `OntimizeServiceConfig` or `JSONAPIServiceConfig`

  **Before**:

  ```ts
   servicesConfiguration?: Object
  ```

  **Now**:
  ```ts
  servicesConfiguration?:  OntimizeServiceConfig | JSONAPIServiceConfig
  ```

* **o-table**:
  * **`getQueryArguments(filter: object, ovrrArgs?: any): any[]`**
    * The parameter `ovrrArgs` is **now** of type `OQueryDataArgs` instead of `any`.
    * The method now returns an `OQueryParams` instead of `any[]`.
    * **Impact:** Any code relying on the previous type of `ovrrArgs` or expecting an array as output will need to be updated.

    **Before:**
    ```ts
    getQueryArguments(filter: object, ovrrArgs?: any): any[]
    ```

    **Now**
    ```ts
    getQueryArguments(filter: object, ovrrArgs?: OQueryDataArgs): OQueryParams
    ```

 * Response adapters previously implemented `ServiceResponseAdapter`, but now they must implement `IServiceResponseAdapter`.

    **Before:**
    ```ts
    export class MyAdapter implements ServiceResponseAdapter<BaseServiceResponse>  { ... }
    ```

    **Now:**
    ```ts
    export class MyAdapter implements IServiceResponseAdapter<BaseServiceResponse>  { ... }

## 15.6.0-next.11 (2025-08-05)
* Fixed error to extend JSONAPIService ([3470753](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3470753))

## 15.6.0-next.10 (2025-07-31)
* **o-table**: Fixed empty values in `Filter by column` modal ([cd71bb4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cd71bb4))

## 15.6.0-next.9 (2025-07-29)
* Improved `serviceConfiguration` type in `config.type.ts` ([81c938b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/81c938b))

## 15.6.0-next.8 (2025-07-29)
* Resolved import cycles ([ecabcdb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ecabcdb))

## 15.6.0-next.7 (2025-07-09)
### Features
*  Added support for **multiple keys** adaptation in CRUD operations, enhancing compatibility and flexibility in data handling to the [JSON:API](https://jsonapi.org/) Closes[#20](https://github.com/OntimizeWeb/northwind-jsonapi/issues/20)

## 15.6.0-next.6 (2025-06-13)
### Bug fixes
* **o-table-filter-by-column**: Fixed an issue with the request argument adaptation for the *get all data* operation.

## 15.6.0-next.5 (2025-05-23)
### Features
* New injection token `O_REQUEST_ADAPTER`

## 15.6.0-next.4 (2025-05-08)
### Bug fixes
* Fixed navigation issues in an *o-form-layout* dialog using an o-table component with `pageable="yes"` enabled. Closes[#22](https://github.com/OntimizeWeb/northwind-jsonapi/issues/22)

## 15.6.0-next.3 (2025-04-30)
### Features
* Improved JSONResponse interface
* Renamed IBaseQueryArgumnent to IBaseRequestArgument
* Renamed OntimizeQueryArgumentsAdapter to OntimizeRequestArgumentsAdapter
* Renamed JSONAPIQueryArgumentsAdapter to JSONAPIRequestArgumentsAdapter
* Added new method getIdFromFilter in JSONAPIRequestArgumentsAdapter

## 15.6.0-next.2 (2025-04-16)
* Fixed bug in preference mapping

## 15.6.0-next.1 (2025-04-10)
### Bugfix
* Fixed several bug with preferences adapter

## 15.6.0-next.0 (2025-03-25)

### Features
* Integrated changes from versions **15.1.3** to **15.5.1**.
* Introduced new services: `JSONAPIPreferencesService` and `OntimizePreferencesService`.
* Added **preferences adapter** and **query argument services** to `OntimizeReportService`.
* Added support for **CRUD operations**, **sorting**, and **complex filtering** in **JSON API**.
* Implemented **value parsing based on SQL type** and added **naming convention** support.
* Improved table cell rendering.
* Fixed columns now properly sent as array ([#1672](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1672)).

### Bugfixes
* Fixed preference saving in `JSONAPIPreferencesService` and `OntimizePreferencesService`.
* Removed unwanted space in filters.

### Breaking Changes
* Replaced `ServiceResponseAdapter` with `IServiceResponseAdapter`.
  * **Before:**
    ```ts
    export class MyAdapter implements ServiceResponseAdapter<BaseServiceResponse> { ... }
    ```
  * **Now:**
    ```ts
    export class MyAdapter implements IServiceResponseAdapter<BaseServiceResponse> { ... }
    ```
* `OntimizeBaseService` is now an abstract class.
  * You must subclass it using one of: `OntimizeService`, `OntimizeEEService`, or `JSONApiService`.
* `servicesConfiguration` type updated in `Config`:
  * **Before:**
    ```ts
    servicesConfiguration?: Object;
    ```
  * **Now:**
    ```ts
    servicesConfiguration?: ServiceConfigType;
    ```
* `o-table.getQueryArguments` method updated:
  * `ovrrArgs` type changed from `any` to `OQueryDataArgs`.
  * Return type changed from `any[]` to `OQueryParams`.
  * **Before:**
    ```ts
    getQueryArguments(filter: object, ovrrArgs?: any): any[];
    ```
  * **Now:**
    ```ts
    getQueryArguments(filter: object, ovrrArgs?: OQueryDataArgs): OQueryParams;
    ```

## 15.5.9 (2025-09-02)
### Features
* **o-tree**: Added pagination controls for improved data navigation (`pageable=yes` only) ([3c5c689](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3c5c689)) Closes [#1966](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1966)

### Bug Fixes
* **o-tree**:
  * Fixed an issue where the parameters `offset`, `pageSize`, and `orderBy` were not being sent correctly to the server when `pageable="yes"`. ([6c206f9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6c206f9)) Closes [#1963](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1963)
  * Fixed an issue where the parameter `kv` was not being sent correctly to the server when `pageable="yes"`. ([940d150](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/940d150)) Closes [#1965](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1965)
  * Fixed a request failure when expanding a recursive node, which caused broken navigation in trees with recursive references. ([05345a5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/05345a5)) Closes [#1970](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1970)

## 15.5.8 (2025-07-15)
### Bug Fixes
* **o-tree**: Fixed `getSelectedItems` method returning selected nodes as expected ([d311a4d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d311a4d)) Closes [#1942](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1942)

## 15.5.7 (2025-06-30)
### Bug Fixes
* **o-checkbox:** fixed value emission when using `boolean-type="string"`. The checkbox now correctly emits `"S"` and `"N"` as defined by `true-value`/`false-value`, instead of `true`/`false`. ([9f8033b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9f8033b)) Closes [#1929](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1929)

## 15.5.6 (2025-06-06)
### Bug fixes
* **o-table**:
  * Added a null-check in OTableComponent.projectContentChanged to prevent a TypeError when invoking clear on an undefined reference. ([fe75c53](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fe75c53)) Closes [#1919](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1919)
  * Resolved an issue where the filter modal in o-table would reset selected filters on the second open when filter-values-in-data="all-data".([8affb83](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8affb83)) Closes [#1918](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1918)

## 15.5.5 (2025-05-30)
### Features
* **o-table**: The expandable state of rows is now preserved after reloading the table or changing paths ([826908e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/826908e)) Closes [#1906](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1906)

### Bug fixes
* **o-table**: Fixed an issue when using with both the `o-table-row-expandable` the `select-all-checkbox="true"` attribute, a misleading “No results found” message appeared in the checkbox column. This issue only occurred when both features were used together, and has now been resolved.([ab0e9f9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ab0e9f9)) Closes [#1901](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1901)
* **o-table-insertable-row**: Fixed input fields in the insertable row are now visually aligned with those in editable rows ([d7b4048](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d7b4048)) Closes [#1905](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1905)
* **o-table-cell-editor-real**: Fixed an issue where any value other than 0 could not be inserted, incorrectly displaying a "Maximum value:" message. ([66078a1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/66078a1)) Closes [#1904](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1904)
* **validators**: Validation error message now shows min/max values even when the input value is 0 ([cdbe047](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cdbe047)) Closes [#1911](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1911)

## 15.5.4 (2025-05-13)
### Features
* **o-app-layout**: new inputs `tooltip-display-mode` and `show-ellipsis-menu` ([fa6d517](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fa6d517)) Closes [#1892](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1892)

### Bug fixes
* **o-table-row-expandable**: Resolved an issue where actions performed with the last table row expanded resulted in duplicate component instantiation on page reload.
([14ac630](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/14ac630)) Closes [#1897](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1897)

## 15.5.3 (2025-05-06)
### Bug fixes
* **o-list**: Fixed scroll reset when showing skeleton ([6e552d0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6e552d0)) Closes [#1888](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1888)
* **o-grid**: Fixed scroll reset when showing skeleton ([6e552d0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6e552d0)) Closes [#1888](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1888)

## 15.5.2 (2025-04-16)
### Features
* **o-list**: Add new `onItemSelected` and `onItemDeselected` outputs ([58f5d68](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/58f5d68)) Closes [#1877](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1877)

### Bug fixes
* **o-list**: Fixed an issue where `getSelectedItems` always returned an empty array([2138305](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2138305)) Closes [#1875](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1875)

## 15.5.1 (2025-03-12)
### Bug fixes
* **o-table**: Fixed after calling the `reinitialize()` method, sorting no longer works as expected([0ab326a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0ab326a)) Closes [#1866](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1866)

## 15.5.0 (2025-02-26)
### Features
* **o-app-layout**: ([f3e67f3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f3e67f3)) Closes [#1856](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1856)
  * New input `store-state`
  * When an option is selected in a submenu, refreshing the page (F5) caused the menu to collapse, making it unclear which option was selected. Now, the menu remains expanded to indicate the active selection.

### Bug fixes
* **o-button**: Fixed that when the text is too long it shows ellipsis instead of line break ([ebbed6f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ebbed6f)) Closes [#1855](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1855)
* **o-table-columns-filter, o-table-columns-filter-column**: Fixed that *All pages* does not work if there is a previously selected option ([d1cd95b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d1cd95b)) Closes [#1849](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1849)


## 15.4.4 (2025-02-12)
### Bug fixes
**o-table**:
* Fixed that the export data stopped working ([6fd089e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6fd089e)) Closes [#1841](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1841)
* Fixed `toggleRowExpandable` method not working ([ee26acc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ee26acc)) Closes [#1834](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1834)
* New method `toggleRowExpandableByRowIndex` ([ee26acc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ee26acc)) Closes [#1834](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1834)

### Breaking changes
* Renamed `toogleRowExpandable` to `toggleRowExpandable`.
* The `toggleRowExpandable` signature has changed: it now accepts (item: any, event?: Event) instead of (item: any, rowIndex: number, event?: Event).

  **Before**
  ```ts
  toggleRowExpandable(item, rowIndex, event);
  ```

  **After**
  ```ts
  toggleRowExpandable(item, event);
  ```

## 15.4.3 (2025-02-12)
### Bug fixes
***o-table**:
* Fixed bug that did not show the column filter icon by default when the column is type='date' ([7b27082](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7b27082)) Closes [#1830](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1830)
* **o-table-columns-filter**:
  * Fixed empty values ​​not being displayed in the modal column filter when the column type is other than string.([d7e0e84](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d7e0e84)) Closes [#1832](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1830)
  * Fixed the 'empty value' message being displayed several times in the column filtering modal.([d7e0e84](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d7e0e84)) Closes [#1832](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1830)

## 15.4.2 (2025-02-05)
### Feature
* **o-form**: new input `form-data-validation-function` to execute the validation data callback into insert and update operations ([a4e6201](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a4e6201)) Closes [#1819](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1819)
* **o-table-export-button**: new input `export-function`, which allows defining a custom function to be executed when the export button is clicked ([bdb242e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/bdb242e)) Closes [#1824](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1824)
* **o-table**: Fixed local pagination not working with `pageable='no'` ([11b70e9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/11b70e9)) Closes [#1826](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1826)
### Bug fixes
* **o-table-export-button**: Fixed issue where the `onClick` output was not working properly. ([bdb242e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/bdb242e)) Closes [#1824](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1824)


## 15.4.1 (2025-01-30)
### Bug fixes
* **OFormNavigationClass**: Fixed the issue of double confirmation when exiting without inserting a record in the insertion form when the form is not included in `o-form-layout-manager`. ([ab8589a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ab8589a)) Closes [#1801](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1801)
* **o-table**: Fixed that the scroll would be displayed when the table skeleton was displayed when data requests were executed ([ae248b6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ae248b6)) Closes [#1812](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1812)


## 15.4.0 (2025-01-23)
### Features
* New component `o-daterange-input` based in Angular Material ([7bd8c47](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7bd8c47)) Closes [#1789](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1789)
* **o-form-layout-manager**: The method `reloadMainComponents()` has been changed from private to public ([75544c7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/75544c7)) Closes [#1735](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1735)
* **BaseService**: new methods `setPaginationContext, getPaginationContext, reinitializePaginationContext` to manage the pagination context. ([31917ef](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/31917ef)) Closes [#1804](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1804)

### Breaking changes
* Component Renamed (Legacy):
  The `ODateRangeInputComponent` has been renamed to `ODateRangeLegacyInputComponent` and marked as deprecated.

  * **Deprecation Notice**: The `ODateRangeLegacyInputComponent` is now considered a legacy component and will be removed in a future version. We recommend migrating to `ODateRangeInputComponent` as soon as possible to avoid breaking changes.
  * **Migration Guide**:
  Update all instances of <o-daterange-input> in your templates to <o-daterange-legacy-input>.
  If imported directly in your TypeScript files, replace `ODateRangeInputComponent` with `ODateRangeLegacyInputComponent`.
    * Before (using ODateRangeInputComponent):
    ```html
    <o-daterange-input></o-daterange-input>
    ```
    * After (using ODateRangeLegacyInputComponent):
    ```html
    <o-daterange-legacy-input></o-daterange-legacy-input>
    ```


## 15.3.5 (2025-01-08)
### Bug fixes
* **o-table**:Fixed error `ObjectUnsubscribedErrorImpl {stack: 'Error\n at _super (http://...)\n at http://.../vendor.js:48762:42', name: 'ObjectUnsubscribedError', message: 'object unsubscribed'}` being displayed in the console ([9e9c147](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9e9c147)) Closes [#1796](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1796)

## 15.3.4 (2024-12-19)
### Bug fixes
* **o-table**: Fixed that in **non-pageable** table all different values ​​are shown by default in the column filtering modal ([e01ff67](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e01ff67)) Closes [#264](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/264)
* **o-combo**: Fixed in **read-only** state not having the same appearance as disabled state ([96e50a6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/96e50a6)) Closes [#1786](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1786)
* **o-search-input**: Fixed when you press enter in the input, the dropdown opens to select columns ([f9f6ce3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f9f6ce3)) Closes [#1785](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1785)

## 15.3.3 (2024-12-11)
### Bug fixes
* **o-table**:
  * Prevent multiple clicks in table details ([113cc7b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/113cc7b)) Closes [#1766](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1766)
  * Improved CSS styles in the export modal window ([f8d7e7c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f8d7e7c)) Closes [#1771](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1781)
  * sqltypes sent in responses were overwritten with the value **1111** if the o-table-column did not have sql-type defined ([5b463b9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5b463b9)) Closes [#1778](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1778)
  * `filter-values-in-data` input with values ​**​'current-page'** and **'all-data'** was not working on non-pageable o-table([4865154](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4865154)) Closes [#264](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/264)

* **o-radio**: Fixed that the o-radio does not mark the value when changing tabs in a `o-form-layout-manager`([d80528b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d80528b)) Closes [#1760](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1760)

* **PermissionsService**: Fixed permissionsService warning when user has all permissions ([c958f8e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c958f8e)) Closes [#1775](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1775)

* Exported all abstract Base classes as OTableBase, OFormBase to remove circular dependencies and allow component overwriting ([7ec64ac](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7ec64ac)) Closes [#1773](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1773)



## 15.3.2 (2024-11-26)
### Bug fixes
* **o-table**: Fixed pageSize='' being saved in localstorage ([643108c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/643108c)) Closes [#1758](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1758)
* **o-radio**: Fixed that the o-radio does not mark the value when changing tabs in a `o-form-layout-manager`([88f7c6c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/88f7c6c)) Closes [#1760](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1760)

## 15.3.1 (2024-11-21)
### Bug fixes
* **o-table**:
  * Fixed the following error being displayed in the console `Error TypeError: Cannot read properties of undefined (reading 'getSortColumns')` ([6735c84](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6735c84)) Closes [#1752](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1752)
  * Fixed the input `showChartsOnDemandOption` does not work in injection token `O_TABLE_GLOBAL_CONFIG` ([cc95f04](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cc95f04)) Closes [#1749](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1749)
* **o-form-layout-tabgroup**: Fixed that pressing f5 did not load a component that would have been created by code ([6639d21](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6639d21)) Closes [#1750](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1750)

## 15.3.0 (2024-11-18)
### Features
* **o-tree**: Now it works with `o-form-layout-manager` ([c6c24a8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c6c24a8)) Closes [#1564](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1564)
* **o-table**:
  * Added new input `showChartsOnDemandOption` and `showReportOnDemandOption` in injection token `O_TABLE_GLOBAL_CONFIG` ([40c08bd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/40c08bd)) Closes [#1731](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1731)
  * New methods `setSelectedByKeys`, `setSelectedByMultipleKeys` and `setSelectedByRowIds` ([26c88c7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/26c88c7)) Closes [#1737](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1737)
  * New state `read-only` ([21cd395](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/21cd395)) Closes [#1732](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1732)

### Bug fixes
* **o-tree**: Fixed that o-tree with nodes with different service does not load data ([d3637ec](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d3637ec)) Closes [#1723](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1723)
* **o-table**:
  * Fixed that it is not possible to search by value of o-table-column type='date' in o-table pageable ([f9245ea](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f9245ea)) Closes [#1723](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1723)
  * Fixed that the method `selectedRow` method does not work after refresh the otable ([26c88c7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/26c88c7)) Closes [#1737](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1737)


## 15.2.2 (2024-10-24)
### Features
* **o-table**: Modified export dialog that allows to select the columns, file name and orientation ([c934baa](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c934baa)) Closes [#1715](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1715)
* **o-text-input**: New attribute `regulate-pattern` to restrict input ([2bdc22c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2bdc22c)) Closes [#1704](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1704)

### Bug fixes
* **o-integer-input, o-real-input, o-percent-input, o-currency-input**: Fixed not working min and max validators ([2bdc22c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2bdc22c)) Closes [#1705](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1705)
* **o-table**: Column renderer numeric not working `decimal-separator` and `thousand-separator` inputs ([785023d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/785023d)) Closes [#1711](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1711)
* **o-form**: Fixed a new form form with `after-insert-mode= 'close'` not working ([1c6a5db](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1c6a5db)) Closes [#1712](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1712)

## 15.2.1(2024-10-02)
### Features
* **o-table**: Filter column feature can now filter by current page or all data in the table([dcb9fbf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dcb9fbf7c83217608903e351bc31811f0fde6d74)) Closes [#264](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/264)

### Bug fixes
* **o-list-picker**:
  * Fixed an unknown error being displayed when focusing out ([56561af](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/56561af)) Closes [#1685](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1685)
  * Fixed horizontal scroll showing in the modal because the text is very long ([c3db0f3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c3db0f3)) Closes [#1695](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1695)
  * Fixed not emitting the `onDataLoaded` event ([fbdf1ac](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fbdf1ac)) Closes [#1693](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1693)
  * Fixed `visible-columns` input not working ([4b0ae2f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4b0ae2f)) Closes [#1691](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1691)
* **o-text-input**: Fixed not detecting changes with string-case="uppercase" or "lowercase" in detail form ([2306170](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2306170)) Closes [#1692](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1692)
* **o-radio**: Fixed label covering the radios when there is no default value ([1625d0d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1625d0d)) Closes [#1670](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1670)
* **o-table**: Fixed `parentHeight is not defined` error being displayed in the console ([1323e7f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1323e7f)) Closes [#1697](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1697)

## 15.2.0 (2024-09-16)
### Features
* **LocalStorageService** ([5689c19](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5689c19)) Closes [#1682](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1682)
  * New injection token `O_LOCALSTORAGE_SERVICE` for allowing LocalStorageService extension
  * New method `removeStoredData()`
* **o-text-input, o-textarea, o-email, o-nif, o-password** ([7e11ed3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7e11ed3)) Closes [#1674](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1674)
  * New input `string-case` to shows the characters always in *lowercase* or *uppercase*
  * New property `stringCase` in `O_INPUTS_OPTIONS` injection token that can be used to set input string-case in inputs
* **o-html-input, o-text-input, o-textarea, o-email, o-nif, o-password**
  * Truncate the text with `max-length` input ([b40059e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b40059e)) Closes [#1675](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1675)

### Bug fixes
* **o-table**:
  * Fixed bug with exportation with parent keys ([d6d91cc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d6d91cc)) Closes [#1673](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1673)
  * Fixed translation of value `TABLE_CONTEXT_MENU.COPY_ROW` in the spanish bundle ([9829fe4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9829fe4)) Closes [#1665](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1665)


## 15.1.3 (2024-07-19)
### Bug fixes
* **o-table**: Fixed onRowSelected and onRowDeselect events are not emitted with `select-all-checkbox-visible ="yes"` ([a2ac0da](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a2ac0da)) Closes [#1658](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1658)

## 15.1.2 (2024-07-18)
### Bug fixes
* **o-table**: Fixed onRowSelected and onRowDeselect events are not emitted ([4d605be](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4d605be)) Closes [#1654](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1654)

## 15.1.1 (2024-07-12)
### Features
* **o-radio**: New input `label-gap` ([27ab61d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/27ab61d)) Closes [#1643](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1643)

### Bug fixes
* **o-table**: Fixed problem that allows selecting all with `selection-mode='simple'` ([f02ee98](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f02ee98)) Closes [#1642](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1642)
* **o-date-input**: Fixed `getValueAsDate()` method that stills maintaining the value after calling clearValue() method
([f875a30](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f875a30)) Closes [#1649](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1649)

## 15.1.0 (2024-06-20)
> [!NOTE]
> In this version, the features and bugfixes of versions [8.14.14](#81414-2024-05-02), [8.14.15](#81415-2024-06-06) and [8.14.16](#81416-2024-06-10) were integrated

### Features
* **o-form**: New input `set-value-order`([1db9783](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1db9783)) Closes [#1619](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1619)
* **o-tree**: Added permissions ([54d8906](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/54d8906)) Closes [#1616](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1616)

### Bug fixes
* **o-list**: Fixed `A list item cannot have wrapping content without a title` error being displayed in the console in develop mode ([5a55d3b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5a55d3b)) Closes [#1625](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1625)
* **o-table**:
  * Fixed `Cannot read properties of undefined (reading 'sqlTypesChange')` error being displayed in the console ([dc1eee2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dc1eee2))([c2376a1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c2376a1)) Closes [#1626](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1626)
  * Fixed `Cannot read properties of undefined (reading 'toString')` error being displayed in the console ([959f3cc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/959f3cc)) Closes [#1635](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1635)
  * Fixed the background in dark mode when selecting a row has too much contrast ([31ebd5d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/31ebd5d)) Closes [#1508](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1508)
  * Fixed that the skeleton was not expanded in `o-table-row-expandable` ([7b9019c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7b9019c)) Closes [#1509](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1509)

## 8.14.16 (2024-06-10)
### Bug fixes
* **o-card-menu-layout**:  Fixed that the component defined in the app.menu.config.ts file was not displayed([584c48d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/584c48d)) Closes [#1618](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1618)

## 8.14.15 (2024-06-06)
### Features
* **MenuItem, MenuGroup**: New property `visible`([a079be8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a079be8)) Closes [#1597](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1597)
* **IServiceDataComponent**: new method `clearData`([aac4d90](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/aac4d90))
* Injection Tokens ([11e762b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/11e762b)) Closes [#1601](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1601)
  * New injection token `O_GLOBAL_CONFIG` to allow customize the store state
  * New injection token `O_FORM_CONFIG` to allow customize the header actions
  * Updated injection token `O_TABLE_GLOBAL_CONFIG` to allow customize options such as  `filterColumnActiveByDefault`, `editionMode`, `detailMode`, `rowHeight`
* **o-button, o-list, o-grid**: Added permissions ([fb41830](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fb41830)) Closes [#1602](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1602)

### Bug fixes
* **o-table**:
  * Fixed bug in local sorting with nullable values ([926daaf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/926daaf)) Closes [#1596](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1596)
  * Fixed bug with permissions ([e6cf942](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e6cf942)) Closes [#1612](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1612)

## 8.14.14 (2024-05-02)
### Bug fixes
* **o-combo**: Fixed error that prevented the selected values ​​from being properly cleaned  ([a2ab9d7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a2ab9d7)) Closes [#1584](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1584)

## 15.0.4 (2024-04-29)
> [!NOTE]
> In this version, the features and bugfixes of version [8.14.10](#81410-2024-04-02), [8.14.11](#81411-2024-04-16), [8.14.12](#81412-2024-04-16) and [8.14.13](#81413-2024-04-19) were integrated

### Features
  * **o-card-menu-layout**:
    * Added permissions to the component ([9ae15d7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9ae15d7)) Closes [#1523](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1523)
    * Added new input `exclude-menus-id` to control menus that should not appear on cards.
### Bug fixes
  * **o-table**: Fixed bug with exportation in non-pageable tables ([9d02537](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9d02537)) Closes [#1264](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1264)
  * **o-hour-input**: Fixed bug in dark mode ([a0231a9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a0231a9)) Closes [#1577](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1577)

## 8.14.13 (2024-04-19)
### Bug fixes
* **o-grid, o-list**: Fixed data not being updated with `static-data` ([da0abd6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/da0abd6)) Closes [#1556](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1556)

## 8.14.12 (2024-04-16)
### Bug fixes
* **o-table**: Fixed data not being updated with `static-data` ([3dc2645](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3dc2645)) Closes [#1556](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1556)

## 8.14.11 (2024-04-16)
### Bug fixes
* **o-daterange-input**: Fixed bug with day names rotating ([a994a26](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a994a26)) Closes [#1538](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1538)
* **o-form**: Initialized `header-actions` to all ([d08a6e6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d08a6e6)) Closes [#1548](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1548)

### Features
* **o-daterange-input**: Added dark mode ([3ade7f7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3ade7f7)) Closes [#1498](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1496)

## 8.14.10 (2024-04-02)
### Features
* **o-app-layout**: New propertie `svgIcon` in MenuItem and MenuGroup ([0a18c78](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0a18c78)) Closes [#1542](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1542)
* **o-table**: Fixed bug that caused the width of the columns to not adjust properly on a tablet ([1c8f76a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1c8f76a)) Closes [#1534](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1534)

## 15.0.3 (2024-03-18)
### Features
  * **o-tree**: Added a new output `onNodeClik` for node click ([8b6137b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8b6137b)) Closes [#1530](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1530)

## 15.0.2(2024-03-01)
### Features
* **o-table**: added new input `non-hidable-columns` to prevent a visible column from being hidden([50119a6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/50119a6)) Closes [#1515](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1515)

### Bug fixes
* **o-table**: Fixed an error being displayed in the console due to a circular structure in JSON ([24b6059](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/24b6059)) Closes [#1518](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1518)

## 15.0.1 (2024-02-27)
### Features
* Exported `o-skeleton`, `o-table-skeleton`,`o-list-skeleton` and `o-grid-skeleton` components for reuse([794d7cf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/794d7cf)) Closes [#1499](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1499)

### Bug fixes
* **o-table**: Fixed problem into tables working with static-data that the skeleton was always shown and never dissapears ([b5825f2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b5825f2)) Closes [#1503](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1503)

## 15.0.0 (2024-02-21)
> [!NOTE]
> In this version, the features and bugfixes of version [8.14.8](#8148-2024-02-01) and [8.14.9](#8149-2024-02-15) were integrated

### Features
* **o-table, o-grid, o-list**: Added skeleton ([2695595](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2695595)) Closes [#1089](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1089)

### Bug fixes
* **o-daterange-input**: Fixed that the background of daterange picker is the same as that of the cards([18b3955](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/18b3955)) Closes [#1492](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1492)

## 8.14.9 (2024-02-15)
### Features
* **o-table, o-grid, o-list**: added new input `disable-page-size-calculation` to control the number of records consulted on the last page of the table([1af87f5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1af87f5)) Closes [#1480](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1480)

### Bug fixes
* Fixed the tooltip being displayed when navigating to the table details ([da77fae](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/da77fae)) Closes [#1473](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1473)
* Fixed error in the standard navigation of a table when it is pageable ([c8e6495](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c8e6495)) Closes [#1476](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1476)
* Modified insert button text translation ([f5059b5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f5059b5)) Closes [#1482](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1482)


## 8.14.8 (2024-02-01)
### Bug fixes
* Translated literals `Filter by` and `Copy all` from the table's context menu into Spanish ([9af5c08](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9af5c08)) Closes [#1452](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1452)
* **o-table**: Fixed filtering by columns is not working with boolean fields ([1635094](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1635094)) Closes [#1466](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1466)
* **o-grid**: Fixed the pagination has white background ([7547255](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7547255)) Closes [#1461](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1461)
* Fixed an error in navigation details about items in a paginated table.([9773e10](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9773e10)) Closes [#1460](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1460)
* **o-form-layout-split**: The inputs `main-width`,`main-max-width`, `main-min-width`,`detail-width`,`detail-max-width`,`detailMaxWidth` does not work ([06e2fed](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/06e2fed)) Closes [#1375](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1375)

## 15.0.0-rc.0 (2024-01-26)
> [!NOTE]
> In this version, the bugfixes of version [8.14.7](#8147-2024-01-24) were integrated

### Features
* New component `o-tree` based in Angular Material ([5aba7bf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5aba7bf)) Closes [#1423](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1423)

### Bug fixes
* The theme `ontimize-black-yellow` is not working because of the implementation of two undefined variables `$black-87-opacity` and `$white-87-opacity` imported from Angular Material ([8763e9a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8763e9a)) Closes [#1442](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1442)
* Fixed **permissions** not loading when app starts ([ca8c58c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ca8c58c)) Closes [#1440](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1440) .
* **o-image**: Fixed the error tooltip showing in incorrect position ([6a482ab](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6a482ab)) Closes [#1409](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1409)
* Translated literals ´Filter by´ and ´Copy all´ from the table's context menu into Spanish ([9c5d1e1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9c5d1e1)) Closes [#1452](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1452)

## 8.14.7 (2024-01-24)
### Bug fixes
* **o-form**:  Fixed confirmation message being displayed after inserting a record in the o-form ([ecc3faf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ecc3faf)) Closes [#595](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/595)

## 15.0.0-beta.5(2024-01-15)
> [!NOTE]
> In this version, the features and bugfixes of version [8.14.5](#8145-2023-12-14) and [8.14.6](#8146-2024-01-02) were integrated

### Features
* Hide hint error when O_MAT_ERROR_OPTIONS injection token value is `{type: 'lite'}`([03820e6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/03820e6)) Closes [#1402](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1402)
* **o-form**: added new emitters  `onBeforeInsert`, `onBeforeUpdate`, `onBeforeDelete` that allow modifying the insertion, deletion and update parameters ([a6b9a1d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a6b9a1d)) Closes [#1434](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1434)
* **o-file-input**: Removed the common inputs with `OFormDataComponent` ([31c719e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/31c719e)) Closes [#1353](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1353)

### Bug fixes
* Fixes scroll with oLocker directive ([788003d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/788003d)) Closes [#1406](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1406)
* **o-currency-input**: Fixed bug that caused to appear two icons ([c1c0a39](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c1c0a39)) Closes [#1408](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1408)
* **o-table**: Fixed bug that caused the table menu details to be displayed in the wrong position ([6432ca0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6432ca0)) Closes [#1348](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1348)
* **o-table-quickfilter**: Fixed bug that caused the height input to be incorrect ([66eae3b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/66eae3b)) Closes [#1383](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1383)
* **OFormServiceComponent**: Fixed bug that prevented the `emitOnValueChange` from being reset correctly ([6296480](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6296480)) Closes [#1342](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1342)

## 8.14.6 (2024-01-02)
### Features
* Added new literals in the bundle ([9160190](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9160190))

### Bug fixes
* **o-table**: Fixed the submenu is still actived when the submenu lost focus in table options menu. ([c5527f1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c5527f1)) ([2bc4ee2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2bc4ee2)) Closes [#1427](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1427)
* Fixed typos in bundle ([42a8e97](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/42a8e97))
42a8e97

## 8.14.5 (2023-12-14)
### Bug fixes
* **o-service-component.class.ts**: Fixed bug in the `getPaginationDataFromArray` method that returned a subset of data when there was no pagination control ([b76d0ea](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b76d0ea))([d519e76](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d519e76)) Closes [#1413](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1413)
* **o-table-cell-renderer-service-**: Fixed the table crashed when the result of the o-table-cell-renderer-service has no values ([4bf6bf8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4bf6bf8)) Closes [#1415](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1415)

## 15.0.0-beta.4(2023-11-15)
> [!NOTE]
> In this version the bugfixes of version [8.14.4](#8144-2023-11-13) were integrated.

### Features
* Create class *CurrencyUtil* to lookup the currency symbol for a given currency code.([a4d6d86](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a4d6d86))

### Bug fixes
* Fixed the user info save in localstorage when user is undefined([fa14aeb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fa14aeb)) Closes [#1391](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1391)
* **o-mat-menu**: Set the font size smallest ([8797691](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8797691)) Closes [#1393](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1393)

## 8.14.4 (2023-11-13)
### Bug fixes
* **o-table**: Fixes menu open when ENTER in editable column.([daacfa4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/daacfa4)) Closes [#1386](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1386)

## 15.0.0-beta.3(2023-11-08)
### Bug fixes
* **Firefox**:
  * Fixed collapsed app menu has a incorrect padding left ([cd89bc3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cd89bc3)) Closes [#1362](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1362)
   * Fixed inputs height in Firefox is higher than Chrone ([4da537e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4da537e)) Closes [#1371](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1371)
* **o-table**:
  * Fixed scrolling with sticky headers and the header scrolls with the content ([e3dc83c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e3dc83c)) Closes [#1355](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1355)
   * Fixed the header checkbox is not aligned with the cell checkboxes ([03da28d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/03da28d)) Closes [#1370](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1370)
   * Improved mat-list in the table dialog styles ([91c5924](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/91c5924)) Closes [#1354](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1354)
   * Improved drag&drop styles ([86766e9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/86766e9)) Closes [#1301](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1301)

* **o-grid, o-list**: Fixed the quickfilter is not aligned with buttons ([fd469d9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fd469d9)) Closes [#1358](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1358)
* **o-list**: Set padding between card items ([d2563be](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d2563be)) Closes [#1357](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1357)
* **o-phone**: Fixed incorrect phone input height ([b4368b5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b4368b5)) Closes [#1368](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1368)
* **o-form-layout-manager**: The shape of the close button on the tab is not circular ([aa3d7c5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/aa3d7c5)) Closes [#1369](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1369)
* **checkbox**: Checkbox ripple is not aligned to the center ([aa3d7c5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/aa3d7c5)) Closes [#1369](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1369)
* **report-on-demand**: Improved report-on-demand styles ([72133c3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/72133c3)) Closes [#1379](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1379)

### Breaking changes
* **o-list**: Removed input `dense` ([3573efd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3573efd)) Closes [#1374](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1374)

## 15.0.0-beta.2(2023-10-24)
> [!NOTE]
> In this version, the bugfixes of version [8.14.2](#8142-2023-10-18) and [8.14.3](#8143-2023-10-19) were integrated.

### Features
* New mixin `ontimize-theme-all-component-color` to generates the color styles in ontimize-styles-v8.scss.([9c89f8c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9c89f8c))  Closes [#1331](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1331)
* **o-form-layout-manager,o-form-layout-dialog-options**: New input `dialog-title-separator`.([ecdcf28](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ecdcf28))  Closes [#1338](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1338)

### Bug fixes
* Fixed that the fonts of the titles of the modal and the containers (o-row, o-column) had the font size prior to the migration to Angular 15 ([e6d2532](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e6d2532))  Closes [#1296](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1296)
* **o-table, o-list, o-grid**: Fixed the placeholder being shown in quickfilter ([9622593](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9622593)) Closes [#1298](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1298)
* **o-user-info**: Exported `o-user-info-configuration` and `o-user-info-configuration-item` directive ([dc6820f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dc6820f))  Closes [#1307](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1307)
* **o-table**:
  * Fix appearance outline in table quickfilter ([1906d9d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1906d9d))  Closes [#1315](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1315)
  * Improved styles in filter by column modal ([42a7b1a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/42a7b1a)) Closes [#1334](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1334)
*  Removed deprecated ComponentFactory and ComponentFactoryResolver ([5f1eaf2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5f1eaf2)) Closes [#1317](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1317)
* **o-form-layout-manager**: Fixed a new detail not opening from the detail in mode=tab.([3618287](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3618287)) Closes [#1316](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1316)
*  Fixed `untitled inputs` having a higher height than the others.([33d184c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/33d184c)) Closes [#1328](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1328)
* Styles in the input errors tooltip were corrected ([ed15a94](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ed15a94)) Closes [#1330](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1330)
* **o-app-layout**: Fixed the icons are cutted when the menu is collapsed ([72bd2cd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/72bd2cd)) Closes [#1335](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1335)
* **ontimize-blue theme**: The primary and accent color of the dark palette is modified to improve accesibility and contrast ([6000a23](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6000a23)) Closes [#1336](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1336)
* **o-form**: Fixed that `OErrorDialogManager` service did not launch the modal with the error that occurred in the o-form ([f17bf43](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6000f17bf43a23)) Closes [#1310](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1310)


## 8.14.3 (2023-10-19)

### Bug fixes
* **o-table**: Fixed that the message that there are no results was not displayed when searching.([6935d5c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6935d5c)) Closes [#1319](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1319)

## 8.14.2 (2023-10-18)

### Bug fixes
* **o-translate**: Fixed a bug that caused applications to always translate into English if they did not find the language and not the language configured in defaultLocale ([348ae21](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/348ae21)) Closes [#1304](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1304)
* **o-table**: Fixed translation type columns not sorting by translation value.([302dfaa](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/302dfaa)) Closes [#1305](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1305)


## 15.0.0-beta.1(2023-10-06)
> [!NOTE]
> In this version, the bugfixes of version [8.14.1](#8141-2023-10-03) were integrated.

The code related to **Ontimize themes** has been refactored with the aim of improving their configuration and performance, which implies the following changes

### Feature
* New `ontimize` theme.
* New mixin `ontimize-theme-all-component-color` to only generates the color styles now.
* AppearanceService set/remove CSS class name `o-dark` in body tag when isDarkMode$ changes.
### Breaking changes
* Renamed `ontimize-web-ngx/theming/themes/ontimize.scss` to `ontimize-web-ngx/theming/themes/ontimize-blue.scss` with old style.
* Renamed `ontimize-web-ngx/theming/themes/implatform-fashion-default-theme.scss` to `ontimize-web-ngx/theming/themes/fashion.scss`
* Mixins `fashion-mat-light-theme` and `fashion-mat-dark-theme`:
  * has been renamed to `o-mat-light-theme` and `o-mat-dark-theme`.
  * has been moved to `ontimize-web-ngx/theming/ontimize-styles.scss`.
* Mixin `o-material-theme` has been included in `ontimize-styles.scss``
* Mixins `o-mat-light-theme` and `o-mat-dark-theme` has been moved to `ontimize-web-ngx/theming/ontimize-styles-v8.scss`.
* Removed old themes based on material
  ```scss
  ontimize-web-ngx/theming/themes/mat-indigo-pink.scss
  ontimize-web-ngx/theming/themes/mat-deeppurple-amber.scss
  ontimize-web-ngx/theming/themes/mat-pink-bluegrey.scss
  ontimize-web-ngx/theming/themes/mat-purple-green.scss;
  ```
* Removed deprecated flat style and lite.


Below is an example of how the ontimize themes were applied before and now.
* Before
```scss
/*Import the file who have the theme functions and the ontimize-theme-styles mixin.*/
@import 'node_modules/ontimize-web-ngx-theming/ontimize-theme.scss';

/* Choose ontimize theme */
@import 'node_modules/ontimize-web-ngx-theming/src/themes/ontimize.scss';

// Include ontimize theme
@include ontimize-theme-styles($theme);

// After define theme, it is necessary to transfer color and typography to Ontimize Web framework
@import 'node_modules/ontimize-web-ngx/theme.scss';
@include o-material-theme($theme, $default-typography);

// Propagate theme to screen styles definition.
@import '../../app/login/login.theme.scss';
@include login-theme($theme);
```

Now
```scss
/* Choose ontimize theme */
@use 'ontimize-web-ngx/theming/themes/ontimize.scss'as theme;
/*Import the file who have the theme functions and the ontimize-theme-styles mixin.*/
@use 'ontimize-web-ngx/theming/ontimize-style.scss';
@use '../../app/login/login.theme.scss'as login;

// Include ontimize styles
@include ontimize-style.ontimize-theme-styles(theme.$theme);

//Include dark styles option
.o-dark {
  @include ontimize-style.ontimize-theme-all-component-color(theme.$dark-theme);
}

// Propagate theme to screen styles definition.
@include login.login-theme(theme.$theme);
```
## 8.14.1 (2023-10-03)

### Bug fixes
* **o-table**: Fixed a bug that prevented exporting tables with action type columns ([4392770](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4392770)) Closes [#1283](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1283)

## 15.0.0-beta.0 (2023-09-29)
### Features
> [!NOTE]
> For the migration process, the guide available at the following URL has been followed:
https://update.angular.io/?l=3&v=8.2-15.0.

* Migration to Angular 15.
* Migration to Angular Material 15.
* **appearance.service**: created a new service that allows you to manage dark mode.
* **o-form-layout-manager**, **o-form-layout-tabgroup-options**: new `stretch-tabs` input.
* **input files**: new `subscriptSizing` input.
* **o-slider**: new `show-tick-marks` input.

> [!IMPORTANT]
> Due to the high number of changes derived from migration, it is recommended to consult the guide at the following link:
https://material.angular.io/guide/mdc-migration#1-update-to-angular-material-v15.
### BREAKING CHANGES
* **app.module**: The ONTIMIZE_MODULES import should be replaced by BrowserModule, BrowserAnimationsModule, OntimizeWebModule.forRoot(CONFIG).
  * Before
    ```ts
    @NgModule({
      imports: [
        ONTIMIZE_MODULES
      ]
    })
    ```
  * After
    ```ts
    @NgModule({
      imports: [
        BrowserModule,
        BrowserAnimationsModule,
        OntimizeWebModule.forRoot(CONFIG)
      ]
    })
    ```
* **ontimize-web-ngx-theming**: The theming library is now integrated into `ontimize-web-ngx` so the library import must be removed.
  * Before
    ```css

    @import 'node_modules/ontimize-web-ngx-theming/ontimize-theme.scss';
    @import 'node_modules/ontimize-web-ngx-theming/ontimize-theme-lite.scss';

    ```
  * After
    ```css
    @use 'ontimize-web-ngx/theming/ontimize-theme.scss';
    @use 'ontimize-web-ngx/theming/ontimize-theme-lite.scss';
    ```

* NODE-SASS usage is deprecated and will be removed so the following steps must be followed:
  * You must replace node-sass with sass, which is the Dart version of sass.
    ```cmd
    npm uninstall node-sass
    npm install sass
    ```
  * The migration to Dart sass is done automatically by the Angular migration process but if you need to migrate a file you can use the following tool to do automatic migrations: https://sass-lang.com/documentation/cli/migrator/.

* InputConverter has been replaced by BooleanConverter and NumberConverter.

* **app-routing.module**: the opt object that is included in forRoot is now of type ExtraOptions.

  * Before
    ```ts
    const opt = {
      enableTracing: false
    };
    ```

  * After
    ```ts
    const opt: ExtraOptions = {
      enableTracing: false
    };
      ```
* **o-slider**: inputs `invert`, `tick-internal` and `layout` have been removed.

## 8.14.0 (2023-07-28)
### Features
* **o-table**: Modified the visibility of the method `getColumnFilter` ([3dc21ec](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3dc21ec))
* **o-form-data-component**: New `async-validators` and `validators-errors` inputs ([c716336](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c716336)) Closes [#1266](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1266)
* **o-validator**: New `async-validator-function` input ([c716336](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c716336)) Closes [#1266](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1266)
* **o-table-column**: New `async-validators` and `validators-errors` inputs ([a806286](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a806286)) Closes [#1270](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1270)

### Bug fixes
* **o-form-layout-manager**: Navigation problems when inserting new data fixed ([c0377eb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c0377eb)) Closes [#1119](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1119)
* **o-form-layout-manager**: Closing opened tabs that are removed in the main tab ([d2f395e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d2f395e)) Closes [#1261](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1261) [#1121](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1121)

## 8.13.0 (2023-07-07)
### Features
* **o-table**: Set auto-align-titles=`yes` by default. ([f74a32e2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f74a32e2)) ([99dd44b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/99dd44b)) ([a3f8818](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a3f8818)) Closes [#1241](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1241)

### Bug fixes
* **o-form**: Fixed `fill-form` css class not expanding in some containers ([53998fb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/53998fb)) Closes [#1246](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1246)
* **o-integer-input**: Removing old firefox versions workaround that is no longer needed ([cda3108](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cda3108)) Closes [#1237](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1237)
* **o-table**:
  * Fixed that when resizing the columns that had a width defined in the table and saving the state in the configuration to apply it later, the width of the saved columns did not correspond to the state of the configuration
  ([81597f2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/81597f2)) [#1240](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1240)
  * Fixed that when grouping by rows and filtering by columns when switching screens and returning to the table, the data was not loaded ([2a8232d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2a8232d)) Closes [#1245](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1245)
  * Fixed bug that caused the localstorage to not be initialized correctly ([f44e2a5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f44e2a5)) Closes [#1251](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1251)

### Breaking changes
* Due to the improvement of the issue [#1241](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1241) headers align in o-table change the align title by default.
  * To align table header texts to the center, you can use the new `O_TABLE_GLOBAL_CONFIG` InjectionToken as follows

  ```ts
  @NgModule({
    declarations: [
    ...
    ],
    ...
    providers: [
      ...
      { provide: O_TABLE_GLOBAL_CONFIG, useValue: { autoAlignTitles: false } },
      ...
    ],
    ...
  })
  ```
  * New CSS class `o-table-header`
  * The following CSS class changed `o-table-column-filter-icon`, `mat-sort-header-arrow`, `mat-sort-header-button`, `column-filter-icon`, `resizable`, `mat-header-cell`, `o-table-column-resizer`

## 8.12.2 (2023-06-13)
### Bug fixes
* **o-table**: Fixed the loading with sort on grouped table not disappearing ([b8888c5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b8888c5)) Closes [#1230](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1230)

## 8.12.1 (2023-05-25)
### Bug fixes
* **o-phone-input**: Fixing error on countries input parsing ([fb5f353](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fb5f353)) Closes [#1224](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1224)

## 8.12.0 (2023-05-05)
### Features
* Add JDBC UUID support ([98583d2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/98583d2)) Closes [#1201](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1201)
* **o-table**: new directive `o-table-column-select-all` ([1375a64](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1375a64)) Closes [#1209](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1209)

### Bug fixes
* **o-table**: Fixed error searching in quickfilter when pageable='no'([545db1f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/545db1f)) Closes [#1208](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1208)
* **o-form-layout-manager**: Fixed bug when navigating in mode='split' and mode='tab' ([dfd8f8d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dfd8f8d))

## 8.11.3 (2023-04-11)
### Bug fixes
* **o-form-toolbar**: Fixed custom buttons having the same style as generic form action buttons. ([108e1fc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/108e1fc)) Closes [#1196](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1196)

## 8.11.2 (2023-03-23)
### Bug fixes
* **o-form-data-component**: Fixed ontimize inputs remain disabled if initialized with `enable=false` even after enable is set to true ([618444a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/618444a)) Closes [#1188](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1188)


## 8.11.1 (2023-03-15)
### Bug fixes
* **o-form-navigation**: Fixed form navigation between details ([95d7512](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/95d7512)) Closes [#1180](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1180)

## 8.11.0 (2023-03-02)
### Features:
* New scrollbar style ([e0348e1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e0348e1)) Closes [#1155](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1155)
* `o-text-input`:  new `o-mat-prefix` and `o-mat-suffix` directive to add prefix and suffix  ([3972dc1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3972dc1)) ([7f9d973](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7f9d973)) Closes [#1141](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1141)

### Bug fixes
* Stroked buttons
  * Fixed color of texts and background on dark mode ([5786312](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5786312))
  * Fixed warn and accent button colors on light mode ([8f862b4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8f862b4))Closes [#81](https://github.com/OntimizeWeb/ontimize-web-ngx-theming/issues/81)
* **o-table**: Fixed align text right when dragging in window show/hide columns([5ceb428](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5ceb428)) Closes [#1163](https://github.com/OntimizeWeb/ontimize-web-ngx-theming/issues/#1163)
* **o-app-layout**: Fixed menu section growing on available space ([1d0d03a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1d0d03a)) Closes [#1169](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/#1163)
* Removed unnecesary scroll from `o-card-menu-layout` ([44ce1ed](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/44ce1ed)) Closes [#1165](https://github.com/OntimizeWeb/ontimize-web-ngx/pull/1165)

## 8.10.0 (2023-01-26)
### Features:
* **o-image**: Added drag&drop functionality ([2518809](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2518809)) Closes [#1112](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1112)
* New directive **oFileDragAndDrop** ([cecd41a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cecd41a))
* Exported `ODataToolbarModule` module
* New CSS class `o-list-button`, `o-grid-button` ([487371a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/487371a)) ([48de2db](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/48de2db))
* New CSS class `text`, `no-text` depending on whether `o-list`,`o-table` or `o-grid` enabled `show-buttons-text` input or not ([533c45b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/533c45b))

### Bug fixes
* **o-grid, o-list, o-table**: Button styles were unified. ([61f54b4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/61f54b4)) Closes[#1142](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1142)
* **o-table**:
  * Removed the maximum height limitation in the o-table tooltip ([bea3a62](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/bea3a62)) Closes[#1134](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1134)
  * Fixed the bug that when hovering over the icons, the unselected item was reselected in the o-table ([5220a4e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5220a4e)) Closes [#1120](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1120)

## 8.9.1 (2023-01-19)
### Bug fixes
* **o-form-layout-manager**: Fixed navigation between transactions failing in production mode, when layout is in tab mode  ([44e4b38](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/44e4b38)) Closes[#1143](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1143)
* **o-file-input**: Fixed that when you clear a file, you can not reimport any other ([6606f0e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6606f0e)) Closes[#1140](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1140)


## 8.9.0 (2022-12-29)
### Features:
* **o-table**: new `show-charts-on-demand-option` input that allows to show the charts on demand option in the menu table ([daf9d2d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/daf9d2d)) Closes[#705](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/705)
* **o-filter-builder**:
  * New component `o-filter-builder-menu` that allows *Load/Save/Clear* filter builder configuration Closes[#1005](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1005) ([0abf043](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0abf043))
  * new `OFilterBuilderStatus` type ([5a9618d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5a9618d))
  * **o-filter-builder**: now `attr` is required for setting filter builder status in the localstorage. ([63bd1fc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/63bd1fc))
* **MenuGroup**: new `route` attribute ([5760dec](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5760dec)) Closes[#1083](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1083)
* **o-row-collapsible**, **o-column-collapsible**:  new outputS `onClosed, onOpened, onAfterCollapse, onAfterExpand`([90d640f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/90d640f)) Closes[#1122](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1122)
* Charts compatibility with dark mode ([f018915](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f018915))

### Bug fixes
* **o-form-navigation**: Fixed form navigation not loading data when there was previously an active form layout manager([5730970](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5730970)) Closes[#1071](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1071)
* **o-button**: Fixed that border was displayed on buttons that had svg-icon configured ([605356d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/605356d)) Closes[#1071](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1071)


### BREAKING CHANGES
* Now the definition abstract class `AbstractOServiceComponent` is  `AbstractOServiceComponent<T extends AbstractComponentStateService<AbstractComponentStateClass>>`
* Now class
  * `OServiceComponent` extends `AbstractOServiceComponent<DefaultServiceComponentStateService>`
  * `OGridComponentStateClass, OListComponentStateClass, OTableComponentStateClass` extends `DefaultServiceComponentStateClass`
* Renamed the components  `OTableLoadFilterDialogComponent, OStoreFilterDialogComponent` to `OLoadFilterDialogComponent, OTableStoreFilterDialogComponent` and moved to `OShareModule`

## 8.8.4 (2022-12-21)
### Bug fixes
* **o-form-layout-tabgroup**: Fixed not opening the detail tab if you had previously opened a new tab again ([0e75eb8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0e75eb8)) Closes [#1115](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1115)

## 8.8.3 (2022-12-19)
* **o-phone-input**:
  * Add new input `gap` ([9d8e602](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9d8e602))
  * Fixed styles ([bbb7976](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/bbb7976)) Closes [#1079](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1079)
  * Responsive design ([238e880](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/238e880)) Closes [#1099](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1099)
* **o-table**: new `disable-selection-function` input ([dc69ec4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dc69ec4)) Closes [#1106](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1106)

## 8.8.2 (2022-12-02)
### Bug fixes
* **o-form-layout-tabgroup**: Fixed multi-column primary keys bug ([f995412](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f995412)) ([d9b962a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d9b962a)) Closes [#1053](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1053)

## 8.8.1 (2022-11-23)
### Bug fixes
* **o-button-toggle**: Fixed `o-button-toggle` labels inside `o-button-toggle-group` not being translated ([13c131e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/13c131e)) Closes [#1073](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1073)
* **o-filter-builder**:  Fixed `oFilterBuilderClear` directive not clearing the value of the `o-combo` multiple ([b97410c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b97410c))Closes [#1081](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1081)
* **o-list,o-grid**: Fixed `o-list` or `o-grid` quick filter styles not displaying correctly setting `quick-filter-appearance` ([2727b84](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2727b84)) Closes [#1038](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1038)
* **o-table**: Fixed  in table when changing `visible-columns` and the columns would disappear ([596060d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/596060d))([d3d4464](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d3d4464))([abf353c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/abf353c)) Closes [#1084](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1084)

## 8.8.0 (2022-10-25)
### Features:
* **o-table**:
  * Improved row grouping by date adding the option to group by month, year, year and month or by the full date ([ba5f1723](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ba5f1723)) Closes [#719](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/719)
  * `Save/load/clear filter` and `Save/load configuration` operations have in consider the filter builder component([b47963b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b47963b)) ([209b297](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/209b297)) Closes [#994](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/994)
  * Modified the order of the table menu options ([54dad824](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/54dad824))
  * Added a new menu option to reset the columns width ([f5d1f74a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f5d1f74a)) Closes [#799](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/799)
* **o-grid,o-list**: Moved `quick-filter-appearance` to AbstractOServiceComponent ([0bc6c49](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0bc6c49))
* **o-form**: new `message-service-type` input that allows to override the default `o-form` CRUD operations success/error messages ([a490775e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a490775e)) Closes [#954](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/954). User can define this provider in the same way as in the `service-type` input.
* **o-table, o-grid, o-list**: Added directive `o-table-toolbar`, `o-list-toolbar`, `o-grid-toolbar` to add custom content in position start or end of the toolbars ([1778a61](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1778a61)) Closes [#1044](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1044)
* New injection token `O_EXPORT_DATA_SERVICE` to allow customize the data and styles of the table exports ([ed16cd5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1778a61)) Closes [#993](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/993)
* New parameter`exportConfiguration` in `app.config.ts`, export configuration object required only with only for Ontimize Boot version 3.9.0 or above ([442512c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/442512c))


### Bug fixes
* **o-real-input**: New attribute `strict` ([e466768f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e466768f)) ([e264a54](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e264a54)) Closes [#1022](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1022)
* **o-table**:
  * Fixed bug that incorrectly set the default configuration ([1808d599](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1808d599)) Closes [#1006](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1006)
  * Fixed bug that prevents saving filters and settings the first time ([207f0856](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/207f0856)) Closes [#1003](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1003)
  * Fixed bug in `AbstractOServiceBaseComponent` when searching for a column of type service render ([47a60682](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/47a60682)) Closes[#1010](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1010)
  * `o-table-columns-filter`: active by default. However, you can configure it unavailable in table header with `filter-column-active-by-default= 'no'`. ([6ceaefe5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6ceaefe5)) Closes [#1007](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1007)
  * Fix bug that filtering a value in the quick filter launchs the query to the backend when `pageable=no` ([367f3d7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/367f3d7)) Closes [#1011](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1011)
  * Fixed compatibility of Ontimize Boot 3.x.x exports ([7d741f8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7d741f8))
* **o-email-input**: Fixed bug that incorrectly validated email inputs ([46c6e78](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/46c6e78)) Closes [#999](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/999)
* **mat-error**: Bug [#1013](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1013) fixed. OntimizeWeb form component `mat-error` definition no longer interferes the Angular Material default definition.
  *NOTES*:
    * `OMatErrorModule` no longer exists. This shouldn't affect users because its importation wasn't needed.
    * There is a new `oMatError` directive that user must use instead `ngIf` for having the `O_MAT_ERROR_OPTIONS` features available in the Angular Material `mat-error` component. See documentation for more info.
* **service-type**: Fixes bug when multiple components use the same service-type ([380fda3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/380fda3)) Closes [#1015](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1015)
* **o-hour-input**: Fixing wrong `value-type="timestamp"` value saving ([f3d6f39c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f3d6f39c)) ([5b9abf17](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5b9abf17)) Closes [#960](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/960)
* **o-grid, o-table, o-list**: Fixes for the arrow button inside the quick filter being too far away from the magnifying glass button ([cdaf3db](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cdaf3db)) Closes [#1056](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1056)



### BREAKING CHANGES
* Due to the fix of the issue [#1015](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1015), to set the `service-type` attribute on the component, the provider defined in the module cannot set `useFactory`, instead use `useValue` because Ontimize Web is responsible for creating each instance for this service.

```ts
@NgModule({

  ...

  providers: [{
    provide: 'starWars',
    useValue: StarWarsService
  }]
})

export class MyModule { }
```

* `O_EXPORT_SERVICE` used to extend  `OntimizeExportService` but now extends  `OntimizeExportService` or `OntimizeExportService3X` depending on back server.

| Ontimize server | Service |
| ------* | ------* |
| Ontimize EE, Ontimize Boot 2.X.X or lower version | `OntimizeExportService` |
| Ontimize Boot 3.9.0 or higher |  `OntimizeExportService3X` |

* Now the `configureService` method has only one `config` parameter and the `exportData` has only one parameter `format` in the `IExportService` interface since exportData is available through the provider defined with injection token `O_EXPORT_DATA_SERVICE`, check this [link](https://ontimizeweb.github.io/docs/v8/components/table/export) for more information ([2eaa9c7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2eaa9c7)) ([591d3c6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/591d3c6))
`
// before
  configureService(config: any, modeAll?: boolean): void;
  exportData(data: any, format: string, entity?: string): Observable<any>;

// after
configureService(config: any): void;
exportData(format: string): Observable<any>;
`
* Due to the improvement of the issue [#1044](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1044) the `o-table`, `o-list`, `o-grid` toolbars have been factored and this causes the following changes.
  * The css selectors related to the mat-toolbar will stop working in `o-table`, `o-list`, `o-grid` components.
  * New CSS class `o-table-toolbar`, `o-list-toolbar`, `o-grid-toolbar`
  * Unified the styles of the titles of the `o-table`, `o-list`, `o-grid` with new CSS class to `title` and therefore removed CSS class `table-title` and `o-list-title`

* **Application configuration file `app.config,ts`**
The default value of `serviceType` has been changed to `OntimizeEE` and the default value of `permissionsServiceType` has been changed to `OntimizeEEPermissions`([25cc5c8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/25cc5c8))  Closes [#967](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/967)


## 8.7.3 (2022-10-06)
### Features
* JWT token refresh has been implemented to be compatible with [Ontimize Boot](https://ontimize.github.io/ontimize-boot/basics/autoconfigurators/#security) ([280a422](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/280a422)) Closes [#1041](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1041)
* **o-table**: New `O_TABLE_GLOBAL_CONFIG` InjectionToken ([73e9be8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/73e9be8))

### BREAKING CHANGES
* **o-table**: Set `auto-adjust=true` by default ([47e252e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/47e252e)) Closes [#1045](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1045)

To resolve this breaking change, you can use the new `O_TABLE_GLOBAL_CONFIG` InjectionToken as follows

```ts
@NgModule({
  declarations: [
  ...
  ],
  ...
  providers: [
    ...
    { provide: O_TABLE_GLOBAL_CONFIG, useValue: { autoAdjust: false } },
    ...
  ],
  ...
})
```

## 8.7.2 (2022-09-15)
### Bug fixes
* **o-table**: Fixed bug that incorrectly detected o-table-button components ([8aa098f4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8aa098f4)) Closes [#1026](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1026)

## 8.7.1 (2022-08-29)
### Bug fixes
* **o-table**: Fixed the error that when you change the page all the data was shown ([dad503c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dad503c)) Closes [#1019](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/1019)

## 8.7.0 (2022-07-01)
### Features:
* New component `o-phone-input` Closes[#840](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/840)

### Bug fixes
* **o-integer-input, o-real-input, o-currency-input, o-percent-input**: Fixed bug where setting a new value causes the onchange event to fire twice ([9e2eb672](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9e2eb672)) Closes [#980](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/980)
* **o-currency-input**: Fixed the input shows NaN ([e84c4ef](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e84c4ef)) Closes [#957](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/957)
* **o-card-menu-layout**: Fixed the card menu items are displayed incorrectly when wrap row ([aa878a7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/aa878a7)) Closes [#982](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/982)

## 8.7.0-rc.0 (2022-06-21)
### Bug fixes
* **o-form**: Fixed the navigation buttons disappear when reloading the page ([439a131](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/439a131)) Closes[#730](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/730)
* **o-table**: Fixed the arrow icon not showing in the calendar popup in `o-table-cell-editor-date` and `o-table-cell-editor-time` ([869a914](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/869a914)) Closes[#949](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/949)
* **o-table**: Fixing `onClick` and `onDoubleClick` bugs in `AbstractOServiceBaseComponent` ([378b8d7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/378b8d7)) Closes[#958](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/958)
* **AbstractOServiceBaseComponent**: Fixing `enabled` input bug ([061bef9c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/061bef9c)) Closes [#959](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/959)

## 8.6.1 (2022-06-10)
### Features
* **OFormDataComponent**: New attribute `select-all-on-click` ([4ea3a1c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4ea3a1c)) ([e264a54](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e264a54)) Closes [#969](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/969)
* **O_INPUTS_OPTIONS**: New attribute `selectAllOnClick` in O_INPUTS_OPTIONS InjectionToken ([42d0ed2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/42d0ed2))

### Bug fixes
  * **o-form, o-form-toolbar, o-form-layout-tabgroup**: solving multiple confirmation dialog bug ([825c09e0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/825c09e0)) Closes [#966](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/966)


## 8.6.0 (2022-04-06)
### Features:
  * **o-password-input**: added a new atribute `show-password-button` to add the option to show the plain text instead of dots ([d4b1cb81ee3cf197dc771bd5229be31e95d7f0fa](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d4b1cb81ee3cf197dc771bd5229be31e95d7f0fa)) Closes [#798](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/798)
  * **o-list**: added *paginator* that provides navigation, typically used with to `o-table` and `o-grid` component  ([4cdb80c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4cdb80c)) Closes [#861](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/861)
  * **o-table**:  new CSS class `o-table-editing-cell`, `o-table-editing-row` and `o-table-cell-editor` ([ab2ca6e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ab2ca6e)) ([e179c63](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e179c63)) Closes [#936](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/936) Closes [#940](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/940)

### Bug fixes
* **o-combo**: Fixed that the height is larger than other input component ([b8bbe88](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b8bbe88)) Closes [#924](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/924)
* Solve security hotspots reported by Sonar ([e313003](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e313003)) Closes [#923](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/923)
* **o-real-input, o-percent-input**: Fixing decimal digits validation problem ([8f10f064](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8f10f064)) Closes [#925](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/925)
* **o-list-picker**: Fixed that the search input in dialog does not show correctly ([413a0bf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/413a0bf)) Closes [#933](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/933)
* **o-form**: Fixed that the method `closeDetail` showing the confirm message when the attribute `confirm-exit="no"`([482fb60](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/482fb60))([1d236a0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1d236a0))([e6c18ba](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e6c18ba)) Closes [#595](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/595)
* **o-filter-build**:
  * Fixed that launches as many queries as there are combos and `query-on-change = "yes"`([3050498](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3050498])) Closes [#788](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/788)
  * new attribute `query-on-change-event-type` ([b779d94](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b779d94]))

### BREAKING CHANGES
* **o-form**: now the method `goEditMode` has not argument ([fe77e48](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fe77e48))
* **o-filter-build**: now when `query-on-change = "yes"` the filter query is fired when the form components fire the event `OnValueChanged` instead of `onChange` since with the onChange event unwanted queries were launched ([b779d94](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b779d94]))

## 8.5.10 (2022-03-21)
### Feature
  * **app-menu-config**: new `pathMatch` attribute in `MenuItemRoute` ([c51fb374](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c51fb374)) Closes [#919](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/919)
### Bug fixes
* **o-button**:
  * `o-button` type `BASIC`,`FLAT`, `FAB` and `MINI-FAB` have incorrect width ([b6675a5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b6675a5)) Closes [#915](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/915)
  * Fixed bug that `icon-position` does not work ([3b31292](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3b31292))  Closes [#917](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/917)

## 8.5.9 (2022-03-16)
### Feature
  * **o-grid**, **o-list**: new attribute `show-buttons-text` ([c1d2336](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c1d2336))
  * **o-form**:  Added the CSS class `fill-form` ([8d0461d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8d0461d))

### Bug fixes
  * **o-app-header**: fixed bug that the menu icon disappeared in mobile mode ([55648e3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/55648e3)) Closes [#899](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/899)
    * Fixed reported bugs by Sonar ([24211d7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/24211d7))
    ** `alt` attribute of images
    ** css duplicated entries
    ** table `aria-describedby` attribute
    * **o-table**: fixing `filter-case-sensitive` input parsing and state storage bug ([3f320e49](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3f320e49)) Closes [#903](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/903)
  * **o-grid**: Fixed that displays 'show more' button when the data length is 0 ([e35422b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e35422b))
  * **UX modifications**
    * **o-mat-menu**: Reseted min-height propertie in class o-mat-menu  ([4cfe8c5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4cfe8c5))
    * **o-app-layout**: Fixed arrow icon position in the menu ([61d5568](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/61d5568))
    * **o-form-toolbar-button**: Setting margin to 8px in the content ([045cb86](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/045cb86))
    * **o-button**: Fixed line-height in stroked button([005e9ae](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/005e9ae))
  * **o-form-layout-manager o-table o-list o-grid AbstractOServiceBaseComponent**: Fixing state service injection ([05b16f2c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/05b16f2c)) Closes [#908](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/908)
  * **o-form-layout-manager**: protecting tabgroup initialization code ([b8cd35ca](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b8cd35ca)) Closes [#884](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/884)
   * **OServiceBaseComponent**, **o-form-layout-manager**: no longer saving component state in component `onDestroy` method ([b8cd35ca](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b8cd35ca)) Closes [#884](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/884)

## 8.5.8 (2022-02-23)
### Features
  * **o-search-input**: changed style to match `o-table-quickfilter` style ([96fd895](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/96fd895)) Closes [#890](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/890)
  * **o-list**, **o-grid**: new attribute `quick-filter-appearance` ([96fd895](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/96fd895)) Closes [#890](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/890)

### Bug fixes
  * **o-table**: protecting code ([00db7717](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/00db7717)) Closes [#892](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/892)
  * **o-date-input**: fixing `min` and `max` inputs bug ([a0b6d55c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a0b6d55c)) Closes [#891](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/891)

## 8.5.7 (2022-02-11)
### Features
  * **o-app-layout**, **o-app-header**: new attribute `static-title` ([f693bdb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f693bdb)) Closes [#880](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/880)
  * **o-app-layout-header**: added a position attribute for `o-app-layout-header` custom elements ([ecd9848](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ecd9848)) Closes [#879](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/879)
  * **o-app-sidenav**: modified the position of the `o-app-layout-sidenav-projection-end` to appear in the footer ([42ce709](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/42ce709)) Closes [#878](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/878)

### Bug fixes
  * **o-form**: navigation problem inside a `o-form-layout-manager` in tab mode when `after-insert-mode="detail"` ([f1d84030](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f1d84030)) Closes [#800](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/800)
  * **o-list**: Fixed error that prevents the correct operation of the detail of a list ([c49b186](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c49b186)) Closes [#877](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/877)
   * **o-table**: Fixed error of not keeping selected rows ([92e530a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/92e530a)) Closes [#881](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/881)
   *
## 8.5.6 (2021-12-20)
### Features
  * **o-button**: Added a new output for click (onClick) ([dbb97ec](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dbb97ec)) Closes [#864](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/864)

### Bug fixes
  * **o-table**: Fixed error of not maintained column order changes after the application is reloaded ([30c1b332](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/30c1b332)) Closes [#860](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/860)
  * **o-button**: Fixed the problem that prevents button click event propagation when it was disabled ([dbb97ec](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dbb97ec)) Closes [#863](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/863)
  * **o-form-layout-manager**: Fixed the problem that shows a dialog after insert new data ([2ea7a448](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2ea7a448)) Closes [#859](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/859)
  * **o-list**: o-list selected items bug fixed ([7c453f39](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7c453f39)) ([41721730](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/41721730)) ([c5297fa7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c5297fa7)) ([5403eff7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5403eff7)) ([ddc43a3d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ddc43a3d)) ([6c43b934](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6c43b934)) ([5e3dc3eb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5e3dc3eb)) Closes [#851](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/851)

## 8.5.5 (2021-11-26)
### Bug fixes
  * **o-list**: Fixed issue preventing query-rows from working properly ([74af8920](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/74af8920)) Closes [#847](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/847)
  * **o-error-dialog-manager.service**: added new service that handles error messages dialogs to solve the problem of opening multiple error dialogs([45c9dcbe74505f371a2d47cb0d786ee97c79b20a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/45c9dcbe74505f371a2d47cb0d786ee97c79b20a)) Closes [#845](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/845)
  * **o-table**: fix error of selectable rows not beeing marked on filter data([770002e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/770002e)) Closes [#846](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/846)

## 8.5.4 (2021-11-05)
### Bug fixes
  * **o-combo**: added new atribute `null-selection-label` to add a text to none selection in a combo ([99c2cf70](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/99c2cf70)) Closes [#812](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/812)
  * **o-table**: Avoid blinking no results message ([fd13799](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fd13799)) Closes [#820](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/820)
  * **o-table**: added new input `show-expandable-icon-function` to make changes on expandable-row ([3225048](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3225048)) Closes [#811](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/811)
  * **o-list**: Fixing selection model bugs ([1f0eabd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1f0eabd)) Closes [#817](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/817)

## 8.5.3 (2021-10-26)
### Features:
  * **o-app-layout**, **o-app-header**: new attribute `show-title` ([d865f4d4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d865f4d4)) Closes [#813](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/813)

### Bug fixes
* **o-time**: fix bug when click the clear button the field shows today's date and time ([c843876](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c843876)) Closes [#806](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/806)
* **o-table**: emit event `onDataLoaded` when load static data Closes ([9a7ac9a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/
9a7ac9a)) ([163387c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/163387c)) [#717](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/717)
* **o-grid, o-list**: fixed bug that the o-grid does not filter when there is a previous value with static data  ([0a676bc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0a676bc)) Closes [#819](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/819)
* **o-table**: fixing selection model bug when removing rows ([2b33ff14](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2b33ff14)) [#697](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/697)
* **o-form-layout-manager**: fixing navigation bugs ([b87df174](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b87df174)) [#823](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/823)

## 8.5.2 (2021-10-15)
### Features
  * **o-table**:
    * Improved the perfomance of grouped table when it contain large amounts of data ([b8d0b03](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b8d0b03)) ([38c3d24](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/38c3d24)) ([b1a3f7d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b1a3f7d)) Closes [#785](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/785)

### Bug fixes
* **o-table**:
  * **OBaseTableCellEditor**: fixing insertable row editor bug ([029632b0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/029632b0)) Closes [#790](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/790)
  * Fix the bug that the column sorting does not work in the table with row grouping ([d150386](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d150386)) Closes [#789](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/789)
  * Fix the bug when using aggregate column and select-all-checkbox-visible='yes' on o-table  ([9eca7dd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9eca7dd)) Closes [#729](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/729)
  * **o-table-column**: adding missing `translate` input ([ad081513](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ad081513)) Closes [#768](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/768)
  * **o-table-cell-renderer-service**: setting translation pipe ([ad081513](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ad081513)) Closes [#768](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/768)
* **oCurrency, oReal, oInteger, oPercent pipes**: `number.service` parsing bug fixed ([dc0b5094](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dc0b5094)) Closes [#776](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/776)
* **o-app-layout**: display app header title after reloading the page ([0d92a54](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0d92a54)) Closes [#784](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/784)
* **o-bar-menu**: make locale items change application language ([54e30a45](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/54e30a45)) Closes [#726](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/726)

## 8.5.1 (2021-09-30)
### Features
* **Util**: adding new `wrapIntoObservable` method ([1c7523c2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1c7523c2))
* **OFormLayoutManager**: new `hasToConfirmExit` method ([7c4dc447](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7c4dc447))
* **o-table**:
  * alignment on aggregate column heading with same default column type alignment ([5bfa41d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5bfa41d))([4adeb84](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4adeb84)) Closes [#740](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/740)
  * new `context-menu` input ([04ffbe69](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/04ffbe69))

### Bug fixes
* **o-table**:
  * Fix bug in row grouping when collapsing row groups makes columns aggregate have a wrong value ([b4920cd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b4920cd)) Closes [#741](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/741)
  * Fix bug when open a detail with o-form-layout-manager  ([f5612a4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f5612a4)) Closes [#751](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/751),[#752](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/752)
  * Fix the bug that the table is displayed blank when navigating the mat tab group and virtual scrolling is enabled([6327825](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6327825)) Closes [#751](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/751)
  * Fix the bug that the virtual scrolling works abnormally sometimes ([3b7d0ca](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3b7d0ca)) Closes [#760](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/760)
  ontimize-web-ngx/issues/751)
  * Fix the bug when `title` attribute is defined in `o-table-column` and it does not show the translated value in o-table-context-menu ([c259570](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c259570)) Closes [#766](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/766)
  * Fixing `expand-groups-same-level` input bug ([edd9e787](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/edd9e787)) Closes [#746](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/746)
  * Fixing the bug in the column filtering modal when using a custom renderer ([4f878d8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/
4f878d8)) Closes [#777](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/777)

* **o-form-layout-manager**: Fix layout manager on tab mode after refreshing page ([298fce](https://github.com/OntimizeWeb/ontimize-web-ngx/pull/769/commits/298fce)) Closes [#753](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/753)


### BREAKING CHANGES
* Changes made to solve [#745](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/745) and [#754](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/754) ([d1829ef](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d1829ef)) ([7c4dc447](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7c4dc447)). This changes will be transparent to user.
  * **o-form-layout-manager**, **OFormLayoutManagerMode**: `setModifiedState` method arguments updated
  * **OFormNavigationClass**:
    * `setModifiedState` method is now protected
    * `suscribeToCacheChanges` method has no arguments now
  * **OFormCacheClass**: `onCacheEmptyStateChanges` emmiter no longer exists
  * **OFormLayoutManagerMode**: `canAddDetailComponent` method now can also return an Observable
  * **OFormLayoutManager**: `canAddDetailComponent` now returns an Observable
* **o-table**:
  * Bundle prefix for `o-table-columns-grouping-column` default title prefix has changed from 'AGGREGATE_FUNCTION' to 'AGGREGATE_TITLE' ([a94d7b6a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a94d7b6a))

## 8.5.0 (2021-09-09)
### We are restyling **OntimizeWeb**
We are implementing different modifications in **OntimizeWeb** in order to improve the design of the framework. Closes [#623](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/623)
* **o-table**:
  * Added the badge in the quickfilter that indicates the number of filtering columns ([fb80778](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fb80778))
  * Attribute `filter-column-active-by-default` has changed its default value. Now is activated by default ([8e97d53](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8e97d53))
* **o-app-header** : New attribute `header-height` ([fd06479](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fd06479))
* All OntimizeWeb menus now have the CSS class `o-mat-menu` that modifies the menu items height ([e0aa722](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e0aa722))

### Features
* **o-form-layout-tabgroup-options**: New attribute `max-tabs` ([9d78d40](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9d78d40)) Closes [#694](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/694)
* **OFormServiceComponent** (**o-combo**, **o-list-picker**, **o-radio**) ([e92a78e5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e92a78e5)) Closes [#706](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/706)
  * New `refresh` method
  * A context menu has been added for showing a reload option
* **o-table** ([2f5b2bb9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2f5b2bb9)) Closes [#620](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/620)
  * Showing all the available values after the first configuration of a column filter
  * **OColumnValueFilter**: adding `availableValues` to stored filter properties
* **o-app-layout-sidenav**: Add multilevel navigation. Building more than 3 levels is **not recommended** ([4daab8d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4daab8d)) ([6cbbaa9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6cbbaa9))  Closes [#709](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/709)
* **o-form**: New attribute `ignore-default-navigation`. ([d59d6ebb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d59d6ebb)) Closes[#732](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/732)

### Bug fixes
* **o-table**:
  * Fix bug when `select-all-checkbox-visible` is active. ([b88be9b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b88be9b)) Closes [#714](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/714)
  * **OTableQuickfilter**: Remove no searchable columns from query. ([03fd5d6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/03fd5d6)) Closes [#721](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/721)
* **o-form-layout**:
  * Show change mark in the tab whose detail is modified. ([1eea210](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1eea210)) Closes [#715](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/715)
  * Hide spinner when form layout manager has multiple tabs opened and the page is reloaded. ([6823e10](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6823e10)) Closes [#733](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/733)
  * Protect navigation when the application navigation history is empty. ([35ae9b8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/35ae9b8)) Closes [#727](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/727)
  * Show `new` label in form layout tab after reload the application. ([07619df](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/07619df)) Closes [#736](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/736)

### BREAKING CHANGES
* OntimizeWeb theme now defines its ows configuration that modifies angular maetrial's typography, if you are using OntimizeWeb material theme you should provide the typograhy defined by OntimizeWeb in the following way:
  ```css
  @import 'node_modules/ontimize-web-ngx/theme.scss';
  @include o-material-theme($theme, $default-typography);
  ```
* **o-app-layout**:
    * Default value of attribute `show-header` has been changed to `true` ([2557184](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2557184))
  * **o-app-layout-sidenav**: ([2fc889e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2fc889e))
    * h3 tag has been remove in `o-app-sidenav-menu-group` component
    * Added the CSS classes `o-app-sidenav-menu-group-level-1`, `o-app-sidenav-menu-group-level-2`, `o-app-sidenav-menu-group-level-3`, `o-app-sidenav-menu-group-level-4` and `o-app-sidenav-menu-group-level-5`
  * **o-app-sidenav-menu-group**: CSS class `active` has been removed ([4b28033](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4b28033))
* **o-table**:
  * **o-table-visible-columns-dialog**: CSS class `description` has been replaced by `mat-subheader` ([a6fe1e3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a6fe1e3))
  * **o-dual-list-selector**: CSS class `o-dual-list-selector-description` has been replaced by `mat-subheader` ([ae0c953](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ae0c953))
* **o-listpicker**: CSS class `title-container` has been replaced by `mat-dialog-title` ([a6fe1e3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a6fe1e3))
* **o-button**: Types `BASIC`, `RAISED`, `STROKED` and `FLAT` now have CSS properties `height` set to `32px` and `min-width` set to `112px` ([2668232](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2668232))
* All dialog buttons now have `min-width` CSS property set to `104px` ([aeeacd4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/aeeacd4))

## 8.4.1 (2021-08-03)
### Features
* **o-form**: new attribute `ignore-on-exit`, ignores form fields changes when closing a form. ([695](https://github.com/OntimizeWeb/ontimize-web-ngx/pull/695)) Closes [#663](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/663)
* **o-time-input**: new `value-type` and `value-format` inputs ([b7b4d24](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b7b4d24)) Closes [#693](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/693)

### Bug fixes
* **o-table-quickfilter**: fixing ExpressionChangedAfterItHasBeenCheckedError errors ([bc78f3a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/bc78f3a)) Closes [#670](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/670)
* **o-form-service-component.class**, **o-combo**, **o-listpicker**: fixing setFieldValues method error ([3e9fe3b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3e9fe3b)) Closes [#675](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/675)


## 8.4.0 (2021-07-23)
### Features
* **AbstractOServiceBaseComponent**: component now looks for parent keys values in route params if form is not present ([658](https://github.com/OntimizeWeb/ontimize-web-ngx/pull/658)) Closes [#634](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/634)
* **o-table**:
  * Adding new warn message when user wants to hide a column with an active filter or sorting. ([#628](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/628)) ([c413ece](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c413ece))
  * Adding new optional parameter (indicating the columns attr to clean filters) to the `clearColumnFilters` method. ([#628](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/628)) ([c413ece](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c413ece))
  * Adding new optional parameter (indicating the new sort columns) to the `reinitializeSortColumns` method and changing its access level to public.([#628](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/628)) ([c413ece](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c413ece))
  * **o-table-cell-editor-email**: new component for email cell editors([6fdf754](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6fdf754))
  * Adding virtual scroll ([#598](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/598)) ([e14c424](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e14c424) ([238da22](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/238da22)) ([b5668c3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b5668c3)) ([4cabf1a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4cabf1a)) ([59e7684](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/59e7684))

    *NOTE*
      * The virtual scrolling and the table tooltip are incompatible due to a recognized bug in Angular library ([#686](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/686)), if you want the tooltip functionality on the table, you must deactivate virtual scrolling as follows `virtual-scroll = no` because it is actived by default
      * It has been set min-height='400px' in o-table by default, you can modify the height table in .o-table class

  * Added validators functionality to cell editors and insertable row ([4d66853](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4d66853)) Closes [#517](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/517)
  * Row grouping new features [#597](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/597):
    * **o-table-columns-grouping**: new `o-table` inner component used to configure the row grouping columns
    * **o-table-columns-grouping-column**: new `o-table-columns-grouping` inner comopnent used to configure the grouping features of a specific column

* **OTableDataSource**: adding new optional parameter (indicating the columns attr to clean filters) to the `clearColumnFilters` method ([#628](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/628)) ([c413ece](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c413ece)).



### Bugfix
* **o-table**:
  * Cannot read property 'onChange' of undefined in oTableExpandedFooter directive ([9b853f8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9b853f8)) Closes [#668](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/668)

### BREAKING CHANGES
* **o-table**: `fixed-header` value `no` has been replaced by `yes` ([aa53bd8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/aa53bd8))

## 8.3.1 (2021-06-24)
### Features
* **o-search-input**: new `options` optional argument in `setValue` method ([01a12ba](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/01a12ba)
* **o-grid**: new `pageSizeChanged` and `sortColumnChanged` methods ([#643](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/643)) ([01a12ba](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/01a12ba))
* **AbstractOServiceComponent**: ([#640](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/640)) ([01a12ba](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/01a12ba))
  * New `filterData` and `setData` common methods defintions (used in `o-list` and `o-grid`, overrided in `o-table`)
  * New `getQuickFilterDataFromArray`, `getSortedDataFromArray`, `getPaginationDataFromArray` and `parseResponseArray` methods
  * `onDataLoaded` and `onPaginatedDataLoaded` common outputs variables definition (removed from `o-list`, `o-grid` and `o-table`)
* **o-table**: New attribute for o-table default-visible-columns to set the initial visible columns ([9891e29](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9891e29)) Closes [#647](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/647)

### Bug Fixes
* **o-grid**: adding `registerQuickFilter` method extension ([#640](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/640)) ([17a3263](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/17a3263))
* **o-list**: fixing `sort-columns` initialization error ([#639](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/639)) ([01a12ba](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/01a12ba))
* **OGridComponentStateService, OListComponentStateService**: storing missing properties ([#640](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/640)) ([01a12ba](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/01a12ba))
* **o-table**:
  * Quickfilter glass icon position and placeholder color ([f5245fd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f5245fd)) Closes [#641](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/641)
  * Update *No results* message with quick filter value ([c3bb839](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c3bb839)) Closes [#638](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/638)

## 8.3.0 (2021-06-16)
### Features
* **o-form-layout-manager**: new `split-pane` mode.
* **OFormLayoutManagerMode**: new interface that every new `o-form-layout-manager` mode must implement.
* **OFormLayoutSplitPaneOptionsDirective**: new directive for using the `split-pane` mode inputs.
* **OBaseTableCellRenderer**:
 * new `getFilterExpression` method ([#630](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/630)) ([0866de1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0866de1))
* **o-table-cell-renderer-service**:
 * adding `value-column-type` attribute and `queryAllData` method ([#630](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/630)) ([0866de1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0866de1))
* **o-table-quickfilter**: new `placeholder` input ([#635](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/635)) ([f79fab4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f79fab4))
* **OServiceComponent**: new `quick-filter-placeholder` input ([#635](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/635)) ([f79fab4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f79fab4))

### BREAKING CHANGES
* The authentication has been refactored:
  * Service `LoginService` has been removed and replaced by `AuthService`. This is an abstract service that provides basic functionality regarding authentication. Its default implementation is `OntimizeAuthService` class that performs authentication with Ontimize based backends. Developers can provide their own implementation using the Injection Token `O_AUTH_SERVICE` and the class of their service that extends `AuthService` class.
  * Interface `ILoginService` has been removed, use abstract class `AuthService` instead.
  * Method `sessionExpired` from old `LoginService` has been renamed to `clearSessionData` in `AuthService`.
  * Method `redirectLogin` has been removed in class `OntimizeBaseService` and all its subclasses (`OntimizeService`, `OntimizeEEService`, `OntimizeExportService` and `OntimizeFileService`), use method `logout` from `AuthService` instead.
  * Method `redirectLogin` has been removed in class `ServiceUtils`, now it is a method of Ontimize authentication implementation in `OntimizeAuthService`.
* **o-service-component.class**:
  * Method `initializeState` no longer exists. This change will only affect to extended components which have overrided or extended this method.
* **o-form-layout-manager**:
  * Methods `getFormCacheData`, `setModifiedState` and `closeDetail` no longer has the `id` argument.
  * Method `updateNavigation` changed the `id` argument for the `keyValues` (object that contains the form keys values) argument.
  * This changes will only affect to applications which have extended the `OFormLayoutManagerComponent` and have overrided or extended the affected methods.
  * The following inputs have been deprecated: `title`, `title-data-origin`, `label-columns`, `separator`, `dialog-width`, `dialog-min-width`, `dialog-max-width`, `dialog-height`, `dialog-min-height`, `dialog-max-height` and `dialog-class`. User should use the option inputs.
* **OFormLayoutDialogOptionsComponent, OFormLayoutTabGroupOptionsComponent**:
  * This components no longer exists. Both components have been refactored into two directives: `OFormLayoutDialogOptionsDirective` and `OFormLayoutTabGroupOptionsDirective`.
  * This change is transparent to the user, now the `o-form-layout-manager` mode inputs can be setted in two ways: using the mode option tag (the same way `o-form-layout-dialog-options` or `o-form-layout-tabgroup-options` were used before) or including the mode inputs in the `o-form-layout-manager` tag.

  ```javascript
  <o-form-layout-manager mode="tab" attr="o-form-layout-customer-home"
   title="CUSTOMERS" label-columns="SURNAME;NAME" separator="," icon="info" color="warn">

  ...

  </o-form-layout-manager>
  ```

  Is equivalent to:

   ```javascript
  <o-form-layout-manager mode="tab" attr="o-form-layout-customer-home">

    <o-form-layout-tabgroup-options color="accent" title="CUSTOMERS"
      label-columns="SURNAME;NAME" separator="," icon="info" color="warn">
    </o-form-layout-tabgroup-options>

    ...

  </o-form-layout-manager>
  ```
* The service components hierarchy has been changed, now using abstract classes.
  * New `OServiceBaseComponent` hierarchy:
    * New `AbstractOServiceBaseComponent<T extends AbstractComponentStateService<AbstractComponentStateClass>>`.
    * New `DefaultOServiceBaseComponent` default implementation of `AbstractOServiceBaseComponent` using the `DefaultComponentStateService`.
    * `OServiceBaseComponent` keeps existing to have backwards compatibility, its equals to the `DefaultOServiceBaseComponent`.
  * New `OServiceComponent` hierarchy:
    * New `AbstractOServiceComponent<T extends AbstractComponentStateService<AbstractComponentStateClass>>` extending `AbstractOServiceBaseComponent<T>`.
    * `OServiceComponent` keeps existing to have backwards compatibility, its a default implementation of `AbstractOServiceComponent` using the `DefaultComponentStateService`.
  * If you have a component extending `OServiceBaseComponent` or `OServiceComponent` it should keep working as usual.
  * If you have a component extending a `o-table`, `o-list` or `o-grid` you have to add its own component state service to the providers array:
    * `o-table`:
      ```javascript
        providers: [
          ...
          { provide: AbstractComponentStateService, useClass: OTableComponentStateService, deps: [Injector] }
          ...
        ]
      ```
    * `o-list`:
      ```javascript
        providers: [
          ...
          { provide: AbstractComponentStateService, useClass: OListComponentStateService, deps: [Injector] }
          ...
        ]
      ```
    * `o-grid`:
      ```javascript
        providers: [
          ...
          { provide: AbstractComponentStateService, useClass: OGridComponentStateService, deps: [Injector] }
          ...
        ]
      ```

### Bug Fixes
* **o-table**: fixing header sort bug ([794210d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/794210d)) Closes [#629](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/629)

## 8.2.5 (2021-05-26)
### Features
* **o-image**: New attribute `max-file-size`. ([d8a84c0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d8a84c0)) Closes [#589](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/589)
* **o-table**: adding new optional `clearSelectedItems` (defaults to true) argument to `reloadPaginatedDataFromStart` and `reloadData` methods ([1aa26ec](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1aa26ec))

### Bug Fixes
* **o-list-picker, OFormDataComponent**: checking if the component has the appropriate permissions to execute the `setEnabled` method ([40089da](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/40089da)) Closes [#607](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/607)
* **o-list-picker**:
  * fixing initialization errors ([954b8b2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/954b8b2)) Closes [#615](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/615)
  * fixing renderers errors ([dba5a11](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dba5a11)) Closes [#616](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/616)
* **o-combo**: fixing renderers errors ([9d4b5de](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9d4b5de)) Closes [#612](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/612)
* **o-table**: solving filters storage bugs ([1aa26ec](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1aa26ec)) Closes [#606](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/606)

### BREAKING CHANGES
* **oLocker**: Default `oLockerMode` is set to 'load' ([40089da](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/40089da))
* **o-list-picker**:
  * `getListPickerValue` method now receives the entire record object ([dba5a11](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dba5a11))
  * `getRenderedValue` method no longer exists (this shouldn't affect the user) ([dba5a11](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dba5a11))
* **o-table**:
  * The following changes should not affect the user unless it was specifically using the following properties ([1aa26ec](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1aa26ec))
  * `showFilterByColumnIcon` and `originalFilterColumnActiveByDefault` properties no longer exists.
  * new `isColumnFiltersActive` property.
  * deleting arguments from `onFilterByColumnChange` EventEmitter (retrieve same value using dataSource.getColumnValueFilters())

## 8.2.4 (2021-04-30)
### Bug Fixes
* **oCurrency, oReal, oInteger, oPercent**: pipes don't update the format of values when language is changed ([a9343d0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a9343d0)) Closes [#566](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/566)

* **OTranslateHttpLoader**: Remote bundle request: do not parse error object as translations ([4670659](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4670659)) Closes [#563](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/563)
* **o-table**:
  * **OBaseTableCellEditor**: fixing cell edition bug ([6eb72b2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6eb72b2)) Closes [#571](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/571)
  * **oTableColumnAggregate**: Aggregate column is not updated on changing cell value ([de7e77c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/de7e77c))
  * **o-table-cell-editor-time**: Fixed not set new value in table-cell-editor-time ([16ccf90](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/16ccf90))
  * **o-table-cell-editor-boolean**: fixing cell edition bug ([755daf4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/755daf4)) Closes [#573](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/573)
  * Fixed prevent touch vertical and horizontal scrolling in table: ([e1b14d1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e1b14d1)) Closes [#576](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/576)
  * **o-table-row-expandable**: Fixed error when exporting table data ([98bdd0e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/98bdd0e))

## 8.2.3 (2021-04-09)
### Features
* **o-form**: new output `onCancel` [b1711d7e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b1711d7e))

### Bug Fixes
* **o-slide-toggle**: does not display or submit the correct value in the detail form ([5986e3d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5986e3d)) ([f534274](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f534274))
* **o-real-input**: ignore minimum decimal digits validation when value has lower precision ([1ee1fafc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1ee1fafc))

## 8.2.2 (2021-03-25)
### Features
* **validators**: new pattern validator ([7eded1c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7eded1c))
* **o-dialog**: Added classes in the buttons in dialog ([b107153](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b107153))
* **OFormServiceComponent** (**o-combo**, **o-list-picker**, **o-radio**): new attribute `sort`, include `translate` attribute in `o-list-picker` ([7a7032bb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7a7032bb)) Closes ([#322](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/322))
* **o-table-row-expandable**: new `multiple` input ([fb4fb10](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fb4fb10)) Closes ([#545](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/545))
* **o-combo**: new types of render (currency,integer,boolean,percentage,date,custom render) ([eabdd2d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/eabdd2d)) Closes ([#529](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/529))
* **o-list-picker**: new types of render (currency,integer,percentage,date,custom render) ([eabdd2d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/eabdd2d)) Closes ([#529](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/529))

### Bug Fixes
* **o-list**: use `sort-columns` attribute value on the first query ([3a0cf8a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3a0cf8a)) Closes ([#536](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/536))
* **o-slide-toggle**: fixed getValue function ([d386f4d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d386f4d)) Closes ([#535](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/535))
* **o-table-row-expandable**: no expand button in row break example ([8e89988](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8e89988)) Closes ([#541](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/541))

## 8.2.0 (2021-02-26)
### Features
* **table**:
  * Added row grouping ([078931b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/078931b))
  * new class `OTableGroupedRow`([ed9607](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ed9607))
  * `o-table-context-menu`:
    * added new sub-menu *Group by*.([ed9607](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ed9607))
    * new interface **OnExecuteTableContextEvent**
  * `o-table-visible-columns-dialog`: Improved the usability and the appearance similar to other modals ([73b699d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/73b699d))
  * `o-table-columns-filter-column`:  Added new input start-view to set initial view in datepicker ([33a44c6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/33a44c6)) Closes [#508](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/508)
  * Added columnName and cell properties in `OnClickTableEvent` interface ([7a4e783](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7a4e783))([96e33b8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/96e33b8))
* new component `o-dual-list-selector`([7eedc0d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7eedc0d))
* new component `o-user-info-configuration` ([c6cac4b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7eec6cac4bdc0d))
* **o-app-layout**: new `header-color` input([52187ef](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/52187ef))
* **o-grid**:
  * added new button ([10c5bef](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/10c5bef))
  * new `insert-button-position` and `insert-button-floatable` inputs ([10c5bef](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/10c5bef))
* **o-date-range**: new attribute `mode` ([52fb863](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/52fb863)) Closes [#481](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/481)
* **o-percent-input**: new attribute `value-base` ([44becb6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/44becb6)) Closes ([#513](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/513))

### Bug Fixes
* **o-input-file**: fixed `accept-file-type` value parser ([14c5bca8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/14c5bca8))
* **OFormDataComponent**: Show input value when internal value is zero ([a7b2392](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a7b2392))
* **OFormDataComponent**: Show clear button on inputs when internal value is zero ([512a8c3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/512a8c3))
* **o-column**: Fix appearence outline when no title is displayed. ([664c518](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/664c518))
* **o-row**: Fix appearence outline when no title is displayed. ([664c518](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/664c518))
* **o-list-picker**: Fixed duplication of last value when search is side scrolling ([5529b03](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5529b03))
* **language bundle**: Check if data exist on language bundle ([f2f8155](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f2f8155)) Closes [#444](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/444)
*  **o-combo**: fixing bug when data is null and multiple-trigger-label=true ([bbcbca1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d4065cdd)) Closes [#484](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/484)
* **o-hour-input**: Fix component styles ([cbb6a03](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cbb6a03)) Closes ([#485](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/485))
* **o-table, OBaseTableCellEditor**: Ignoring keyboard events from outside a cell being edited. Also stopping active cell edition when table content has changed ([d888fad](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d888fad)) Closes ([#523](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/523))

### BREAKING CHANGES
* **table**:
  * method `handleCellClick` has been removed, you have to use `handleClick` instead  ([0cc55af](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0cc55af))
  * method `handleCellDoubleClick` has been removed, you have to use `handleDoubleClick` instead ([0cc55af](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0cc55af))
  * Changed the parametres of the `handleDoubleClick` and `handleCellClick` methods ([e64dcc3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e64dcc3)) ([0cc55af](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0cc55af))

## 8.1.1 (2020-11-25)
### Bug Fixes
* **table**: fixing bug in filtering by column ([88ac4bf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/88ac4bf))

## 8.1.0 (2020-11-23)
### Features
* **icons**: Added sort_by_alpha, sort_by_alpha_asc and sort_by_alpha_desc icons in Ontimize Web ([edd8927](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/edd8927))
* **table**:
  * `o-table-filter-by-column`:
    * added clear button in the inputs of the customized filters  ([6fe1e33](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6fe1e33))
    * added clear button in filter column dialog ([a67cdb4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a67cdb4))
  * reinitialize method: added new option 'filterColumns' ([361b8c1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/361b8c1))
  * new component `o-table-columns-filter-column` ([f395b82](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f395b82))
  * new attribute `filter-column-active-by-default`([fccc41a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fccc41a))
  * new internal class `column-filter-icon-active` ([e94e465](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e94e465))
  * new component `o-table-row-expandable` ([4452ca2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4452ca2))
  * new component `o-expandable-container` ([3036381](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3036381))
  * new directive `o-table-custom-toolbar` for adding custom content to the table toolbar ([0fb3793](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0fb3793))
  * added sort flags in column sorting and filtering ([7b54634](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7b54634)) ([1ad49e0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1ad49e0))
  * new attributte `auto-adjust` ([d5adedb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d5adedb))

* **o-form**:
  * new public methods `back`, `closeDetail`, `reload`, `goInsertMode`, `insert`, `goEditMode`, `update`, `undo`, `delete` and `setData` ([e5c899d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e5c899d), [f256e4a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f256e4a)).
  * The following methods has been deprecated and will be removed in the future: `_backAction`, `_closeDetailAction`, `_reloadAction`, `_goInsertMode`, `_insertAction`, `_goEditMode`, `_editAction`, `_undoLastChangeAction`, `_deleteAction` and `_setData` ([e5c899d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e5c899d), [f256e4a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f256e4a)).
* **button**:
  * new attribute `enabled` ([534c2a6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/534c2a6))
  * new attribute `color` ([1326002](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1326002))

### BREAKING CHANGES
* **table**:
  * `onClick` event return `onClickTableEvent` type ([1da21eb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1da21eb))

## 8.0.0 (2020-08-20)
### Bug Fixes
* **o-checkbox** : fixing bug in sql-type value was always overwritted by VARCHAR ([b9f6cbb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b9f6cbb))
* **o-form-navigation**:
  * fixing form header navigation ([29f5bd9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/29f5bd9))
  * fixing navigation through form details ([8da33c5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8da33c5))
* **o-form**: setting layoutAling= 'start stretch' instead of 'start start'([008c78c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/008c78c))
* **o-table**: fixing bug in horizontal scroll ([eef29b4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/eef29b4))

## 8.0.0-rc.1 (2020-07-30)
### Features
* **o-date-input**: new attribute `date-class` ([039da18](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/039da18))

### Bug Fixes
* **base-service.class**: fixing bug in delete method headers ([d4065cdd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d4065cdd)) ([#361](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/361))
* **o-combo**: scroll not worked when searchable="yes" ([b70b2a1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b70b2a1)) Closes [#365](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/365)
* **OServiceBaseComponent**: fixing bug including parent-keys value in filter when exporting data ([d34280f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d34280f9086ef8e2107367327e6724fd0c666501)) Closes [#373](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/373)
* **defaultLocale**: added new parameter in app.config to set a defaultLocale when language.json file is not found ([5783afc](https://github.com/OntimizeWeb/ontimize-web-ngx/pull/386)) Closes [#383](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/383)
* **o-image**: added new parameter(not-found-image) in o-image component to manage not found images. ([cdaaf7b](https://github.com/OntimizeWeb/ontimize-web-ngx/pull/396))

### BREAKING CHANGES
* **o-app-layout**: the menu icon appears in sidenav when mode="desktop" and show-header="yes". ([#364](https://github.com/OntimizeWeb/ontimize-web-ngx/pull/364)) Closes [#316](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/363)

## 8.0.0.rc-0 (2020-05-29)
### Features
* **angular8:** adapt code to Angular 8.

### BREAKING CHANGES
* All components inputs/outputs arrays are no longer exported as static variables, they are only exported as independent arrays.
* Some interfaces has been replaced by types and their names has changed:
  * interface **IFormValueOptions** has been replaced by type `FormValueOptions`.
  * interface **IExpression** has been replaced by type `Expression`.
  * interface **IBasicExpression** has been replaced by type `BasicExpression`.
  * interface **IFilterExpression** has been replaced by type `FilterExpression`.
  * interface **ISQLOrder** has been replaced by type `SQLOrder`.
* **o-table**:
  * `NAME_COLUMN_SELECT`, `SUFFIX_COLUMN_INSERTABLE`, `LIMIT_SCROLLVIRTUAL` and `DEFAULT_COLUMN_MIN_WIDTH` static variables no longer exists. Now they are located in `Codes` utility class.
  * editors and renderers:
    * '*initialize*' method added always called in base class ngOnInit method
  * `usePlainRender`, `useCellRenderer`, `useCellEditor` and `useDetailButton` no longer exists (used for template purposes) ([e56c736b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e56c736b)) ([47c0714e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/47c0714e))
* **o-form**:
  * `RELOAD_ACTION`, `GO_EDIT_ACTION`, `EDIT_ACTION`, `INSERT_ACTION`, `GO_INSERT_ACTION`, `DELETE_ACTION` and `UNDO_LAST_CHANGE_ACTION` static variables not longer exists, now they are defined in the `Codes` static class.

## 4.1.3
### Features
* **o-table**:
  * new attribute `show-filter-option` ([#318](https://github.com/OntimizeWeb/ontimize-web-ngx/pull/318))
  * new attribute `visible-export-dialog-buttons` ([#320](https://github.com/OntimizeWeb/ontimize-web-ngx/pull/320)). Closes [#316](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/316)
  * new attribute `export-service-type` ([0f2db1c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0f2db1c))
  * new attribute `row-class` ([b0de94d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b0de94d)). Closes [#367](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/367)
* **App configuration**: new attribute `exportServiceType` allows configuring the service used for exportation in the whole application ([c785371](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c785371))
* **OFormServiceComponent**: new `query-fallback-function` input ([089338f3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/089338f3))
* **o-form**: new `query-fallback-function` input ([089338f3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/089338f3))
* Now the application language is stored in the browser and loaded on application startup ([e9b9535](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e9b9535))
* We have developed a new mechanism for overriding/extending servicies. From now on, you can use one of the following Injection Tokens for indicating the service class you want to use in your application for the different services: `O_DATA_SERVICE`, `O_TRANSLATE_SERVICE`, `O_FILE_SERVICE`, `O_EXPORT_SERVICE`, `O_PERMISSION_SERVICE` ([ade651e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ade651e))
  * Attributes `serviceType`, `exportServiceType`, `permissionsServiceType` from application configuration will be deprecated and removed in future versions.

### Bug Fixes
* **o-time-input**: Fix bad behaviour when there is more than one component in the same form ([fc1dd47](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fc1dd47))
* **o-language-selector**: emit `onChange` event ([231c1d4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/231c1d4))

## 4.1.2 (2020-02-26)
### Features
* **o-table**: new `show-configuration-option` input ([5450798](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5450798)) ([863b1ae](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/863b1ae)) Closes [#306](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/306)

### Bug Fixes
* **o-table**: fixing bug in table visible columns edition dialog ([03ba4a1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/03ba4a1)) Closes [#298](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/298)

## 4.1.1 (2020-02-11)
### Bug Fixes
* **o-table**:
  * use independent editor for column edition a insertable row ([10af3c6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/10af3c6)) Closes [#299](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/299)
  * reinitialize table resets table dialogs configuration ([3763caf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3763caf)) Closes [#298](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/298)
  * use correct type for `value-base` attribute value on `o-table-cell-renderer-percentage` and include it in `o-table-column` attributes ([054c324](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/054c324))

## 4.1.0 (2019-12-19)
### Features
* **o-table**:
  * new value `local` for `export-mode` input
  * new `o-table-export-button` component ([3258fe6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3258fe6))
  * allowing to define custom `o-table-quickfilter` ([e964043a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e964043a))
* **OBaseTableCellRenderer**: new `filter-source` and `filter-function` inputs (inherited by all cell renderers)  ([f5296660](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f5296660))
* **o-table-column**: new `filter-expression-function` input ([f5296660](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f5296660))

### Bug Fixes
* **o-table-cell-renderer-action**, **o-table-cell-renderer-image**: not show title in the column ([b4bc292](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b4bc292)) Closes [#288](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/288)
* **o-combo**: throw error when request result is a empty object  ([4884fe2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e14b8ec)) Closes [#296](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/296)

### BREAKING CHANGES
* **o-table**: exportation and download paths has changed, now they are similar to the CRUD methods paths.
> Example:<br>
> Export path: https://www.mydomain.com/service/rest/customers/customer/pdf<br>
> Download path: https://www.mydomain.com/service/rest/customers/pdf

* **o-table**: `export-mode` value `all` has been replaced by `local`
* **o-table**: `export-mode="all"` has changed, now it sends the current filters to the backend in order to generate the report with all data

## 4.0.7 (2019-10-04)
### Features
* New components **o-form-layout-dialog-options** and **o-form-layout-tabgroup-options** ([2ad8ae1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2ad8ae1))
* **o-button**: new `svg-icon` input ([404ae8f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/404ae8f))
* **OServiceComponent**: ([660a57b9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/660a57b9)) ([0b24c82b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0b24c82b))
  * new `filter-case-sensitive` input (removed from `o-list` and `o-table`)
  * new `quick-filter` input (removed from `o-grid`, `o-table`  and `o-list`)
  * new `showCaseSensitiveCheckbox`, `getComponentFilter` and `registerQuickFilter` methods
* **o-list**:
  * new `insert-button-position` input ([f5ae203](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f5ae203)) Closes [#282](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/282)
  * new `insert-button-floatable` input ([f96b5d4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f96b5d4))
* **o-table**:
  * new `keep-selected-items` input ([29de43b9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/29de43b9))
  * new `export-mode` input and `getAllRenderedValues` method([5a90d2d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5a90d2d))

* **o-list-picker**: show or hidde clear button ([bb3b6eb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/bb3b6eb))
* **ODialogComponent**:  allow to show html text ([783427c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/783427c))

### Bug Fixes
* **o-table-cell-renderer-service**:not render cell value when export data table ([a594521](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a594521))
* **o-grid**: not filter by checked columns  ([29f5036](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/29f5036)) Closes [#283](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/283)
* **o-table**:
  * adding new columns to my tables they are being hidden by default. ([42e5ccf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/42e5ccf)) Closes [#284](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/284)
  * Dialog for show/hide columns associated to a oTable has not visible scroll bar ([bfbe85e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/bfbe85e)) Closes [#287](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/287)
  * ([2f0a4f6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2f0a4f6)) ([593b7cb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/593b7cb)) Closes [#285](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/285)
* **o-checkbox**:  checking not work with no boolean values ([f871ac7d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f871ac7d)) Closes [#286](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/286)
* **containers**: fixed container when it is initialized with the attribute expanded=false ([347330b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/347330b)) Closes [#288](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/288)

## 4.0.6 (2019-06-19)
### Features
* **FilterExpressionUtils**: added operator `IN` and method `buildExpressionIn` ([fcc0003](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fcc0003))
* New component `o-daterange-input` ([7c48c09](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7c48c09))
* **Modules**: Exporting '*ONTIMIZE_MODULES_WITHOUT_ANIMATIONS*' array of common modules that should be imported in app module if you *don`t need animations*.
* Added translations in portuges ([da648cb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/da648cb))
* **o-hour-input, o-table-cell-editor-time**:Fix translation in text button ([d842fbd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d842fbd)) ([17f5ca3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/17f5ca3))

## 4.0.5 (2019-06-05)
### Features
* **o-list-picker**: new `dialog-class` input ([321fd4b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/321fd4b))
* **o-table**: new cell render `o-table-cell-renderer-time` and cell editor `o-table-cell-editor-time` ([399cdbc](https://github.com/OntimizeWeb/ontimize-web-ngx/
* **o-form**: new `confirm-exit` input ([01d0d29](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/01d0d29]))
* **IFormValueOptions**: adding new `emitModelToViewValueChange` property ([4d11cd8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4d11cd8]))

## 4.0.4 (2019-05-22)
### Features
* **OFormControl**: adding class `OFormControl` ([7a9cef6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7a9cef6))
* **o-table-columns-filter**: new `mode` attribute ([1b5d8ee](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1b5d8ee))
* **o-table**: now the table distinguish text and numeric columns when filtering its data through the quick filter component. It also allow filering using *service cell renderer* values ([7fba4b9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7fba4b9))
* **OSnackBarConfig**: new `cssClass` attribute ([eaa601b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/eaa601b))
* **o-form-layout-tabgroup**: new `onSelectedTabChange` and `onCloseTab` outputs ([29f73a0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/29f73a0))

### Bug Fixes
* **o-list-picker**: fixed no columns selected error ([978d7cd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/978d7cd))
* **o-service-base-component**: fixing storage bugs [#251](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/251) sort by numeric column ([2a59669](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2a59669))
* **o-table-insertable-row**: fixed that the insert row in the table is not shown [#261](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/261)([f346f1f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f346f1f)) ([3dce76f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3dce76f)) ([3dce76f4b837af](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f4b837a))
* **o-time-input**: internal date build from date and hour inputs fixed ([bb88e9a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/bb88e9a)) Closes [#267](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/267)
* **o-list-picker**: new `dialog-disable-close` input ([b4bc292](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b4bc292))

### BREAKING CHANGES
* **o-hour-input**: method `getValueAsTimeStamp` has been removed, the method `getValue` returns the input value in the format indicated by the attribute `value-type`

## 4.0.3 (2019-04-24)
### Features
* **o-combo**: new `searchable` input ([2ae599d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2ae599d))
* **o-table**: new cell renderer `o-table-cell-renderer-translate` ([2763c47](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2763c47)).
* **o-form**: new `after-insert-mode` input ([4378201](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/437820185e7f9da538b309d2b97577e0e0b32dd2)).
  * Note: `stay-in-record-after-insert` attribute will be deprecated in 8.x.x

### Bug Fixes
* **o-context-menu**: remove overlay when context menu is removed ([a2bf383](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a2bf383))

## 4.0.2 (2019-04-04)
### Features
* **o-form**:
  * new `header-position` input ([63f0f36](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/63f0f36))
  * new outputs `onInsert`, `onUpdate` and `onDelete` ([85992e6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/85992e6))
* **OContainerCollapsibleComponent**:
  * new `collapsed-height` and  `expanded-height` input ([6dbbd95](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6dbbd95))
* **o-list-picker**: new `onDialogAccept` and `onDialogCancel` outputs ([fd0247d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fd0247d))
* **OFormServiceComponent**: new `onDataLoaded` output ([3d0cf70](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3d0cf70))
* **o-table**: new `enabled` attribute ([5d48cef](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5d48cef)).
* **MenuGroup, MenuItem**: new `class` attribute  ([6a4c500](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6a4c500))
* **o-form-navigation**: allowing to navigate through paginated components (`OServiceComponent`) details ([286ba71](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/286ba71))
* **o-image**: new `accept-file-type` input ([cd61beb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cd61beb))
* **o-form-data**: new `hide-required-marker` and `label-visible` inputs ([d39db97](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d39db97))
* **o-time-input**: new `hour-placeholder` and `date-placeholder` inputs ([48d3b9c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/48d3b9c))
* **o-form-layout-manager**: updating main content when updating, deleting or inserting new data ([20adc1d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/20adc1d)) ([050da7c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/050da7c))
* **o-table-cell-renderer-service**: listening to editor changes for updating the renderer ([cf56430](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cf56430)) ([d596c5d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d596c5d))
* **OFormServiceComponent**: new `onDataLoaded` output ([3d0cf70](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3d0cf70))
* **o-form-data**: new `hide-required-marker` and `label-visible` inputs ([d39db97](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d39db97)) ([a7d0e8d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a7d0e8d)) ([5fb5509](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5fb5509))
* **o-time-input**: new `hour-placeholder` and `date-placeholder` inputs ([48d3b9c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/48d3b9c))

### Bug Fixes
* **o-table**: fixed error on table store configuration dialog ([ad6c84b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ad6c84b)), closes [#256](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/256)
* **o-grid**: sort by numeric column ([2b38fb5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2b38fb5)), closes [#253](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/253)
* **o-time-input**: impossible to select a different date of 01/01/1970  ([48d3b9c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/48d3b9c)), closes [#255](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/255)

## 4.0.1 (2019-03-06)
### Features
* **o-form**:
  * new `include-breadcrumb` input ([80d9ddc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/80d9ddc))
  * new `detect-changes-on-blur` input ([d891359](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d891359)) ([216d9ff](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/216d9ff))
* **o-form-layout-manager**: new attributes `dialog-class`, `dialog-width`, `dialog-min-width`, `dialog-max-width`, `dialog-height`, `dialog-min-height`, `dialog-max-height` ([d891359](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d891359)) ([216d9ff](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/216d9ff))
* **AppConfig**: Adding properties for allowing remote configuration storage.
* **o-list**: new `sort-columns`and `filter-case-sensitive` inputs ([b8bf534](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b8bf534))
* **o-search-input**: new `appearance`, `columns`, `filter-case-sensitive`, `show-case-sensitive-checkbox` and `show-menu` inputs ([eab96f6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/eab96f6))
* **o-button**: new button variants, *STROKED*,*BASIC*, *ICON*,*FAB* and *MINI-FAB* ([df76383](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/df76383]))([cf12fcb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cf12fcb]))
* New directive **oHidden** used for hiding components ([fe54972](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fe54972))

### BREAKING CHANGES
* **o-button**:
  * Type `FLOATING` has been renamed to `FAB`.

## 4.0.0 (2019-02-19)
### Features
* **o-form-data-component**: new `tooltip-hide-delay` input ([18733ef](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/18733ef]))
* New classes  **layout-padding-vertical**,**layout-padding-horizontal**,**layout-padding-left**,**layout-padding-right**,**layout-padding-top**, **layout-padding-bottom**, **layout-margin-vertical**,**layout-margin-horizontal**,**layout-margin-left**,**layout-margin-right**,**layout-margin-top**, **layout-margin-bottom** ([6901980](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6901980]))
* **o-grid**:
  * New `fixed-header` attribute ([4fa91d9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4fa91d9]))
  * New `gutter-size` attribute ([4e45aaf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4e45aaf]))
* **o-grid-item**: New `colspan` and `rowspan`  attributes ([f1b33a1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f1b33a1]))
* **o-table-context-menu**: includes new filtering options ([059cd83](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/059cd83))
* **o-row, o-column, o-row-collapsible** and **o-colum-collapsible**: new `layout-gap` attribute ([15ba08e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/15ba08e))

### BREAKING CHANGES
* **o-table-cell-renderer-currency**, **o-table-cell-renderer-real**, **o-table-cell-renderer-percentage**: Attribute `decimal-digits` has been removed. Use the new attributes `min-decimal-digits` and `max-decimal-digits`([a58b414](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a58b414))([c1a29bd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c1a29bd))
* **o-button**: internal CSS class `o-button-text` has been removed.
* **o-image**:
  * Internal CSS class `container-image` has been renamed to `o-image-content`.
  * Internal CSS class `input-image` has been renamed to `o-image-form-field`,
  * Internal CSS class `image-container` has been renamed to `o-image-display-container`.
  * Internal CSS class `auto-fit-image` has been renamed to `o-image-auto-fit`,
  * Internal CSS class `input-image-container` has been removed.
* Components styles: there are some minor changes in components styles.

## 4.0.0-rc.1 (2019-01-16)
### Features
* New components `o-button-toggle` and `o-button-toggle-group` ([311a2ac](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/311a2ac)) ([415f8b0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/415f8b0))
* New components `o-slider` ([a885043](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a885043))
* **o-hour-input**: allowing to introduce hour value manually in the component input ([51fb9dc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/51fb9dc))
* **o-context-menu**:  ([db32ecf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/db32ecf))([a6d6b44](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a6d6b44))
  * New component `o-context-menu-group` that supports the ability to open a sub-menu.
  * New component  `o-context-menu-separator` that represents a separator in the menu
* **o-table-context-menu**: includes the next options: `view detail`, `edit`, `insert`, `copy options` and `select all`.  ([ee465d4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ee465d4)) ([99d5040](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/99d5040))([e05cc93](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e05cc93)) ([1b94c3c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1b94c3c))
* **o-app-layout-header**: new component for adding custom content to `o-app-layout` header ([dc0d408](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dc0d408))
* **o-app-layout-sidenav**: new component for adding custom content to `o-app-layout` sidenav ([4e12eb9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4e12eb9))
* **o-table-cell-renderer-boolean**: new `render-type`, `render-true-value` and `render-false-value` inputs ([a8cca0d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a8cca0d))
* **o-table-cell-editor-boolean**: new `auto-commit` input ([627aed3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/627aed3))
* **o-table**:
  * new attribute `content-align` ([6c23f4b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6c23f4b))
  * new `resizable` input ([3523d54](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3523d54))
* **o-table-column**:
  * new `orderable` input ([3523d54](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3523d54))
  * new `resizable` input ([3523d54](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3523d54))
  * new `max-width` input
* **AppConfig**: adding properties for allowing remote permissions query.
* **OServiceBaseComponent**: new `query-fallback-function` input ([fec7eab](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fec7eab))
* **o-date-input**: new `value-type` input
* **o-row and o-column**: new `appearance` input ([8616872](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8616872))
* **o-row-collapsible** and **o-colum-collapsible**: new `appearance` attribute ([41ace5d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/41ace5d)) ([fc92303](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fc92303))
* **o-row and o-column**: new `appearance` input ([8616872](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8616872))
* **o-row, o-column, o-row-collapsible** and **o-colum-collapsible**: new `layout-gap` attribute ([e302c25](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e302c25))
* **o-row**, **o-column**:
  * Row and column components now extend from `OContainerComponent` class that provides shared functionality ([4713e3e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4713e3e))
  * Added new attribute `icon` ([69fc936](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/69fc936))
* New container components **o-row-collapsible** and **o-colum-collapsible** ([b1eb483](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b1eb483)) ([0850ef3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0850ef3))
* **o-app-layout**: new `beforeOpenSidenav`, `afterOpenSidenav`, `beforeCloseSidenav` and `afterCloseSidenav` outputs ([1a2a028](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1a2a028)), closes [#243](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/243)
* **O_MAT_ERROR_OPTIONS**: new provider for allowing to show the input components errors as a tooltip ([db74c34](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/db74c34))
* **O_INPUTS_OPTIONS**: new provider for allowing to configure input components ([01692e0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/01692e0))
* **o-form-layout-manager**: new `title-data-origin` input ([c88ab98](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c88ab98))

### Note on HammerJS
The sliding behavior in `o-slider` component requires that HammerJS is loaded on the page. You can see the support of Material in next ([link](https://material.angular.io/guide/getting-started#step-5-gesture-support))

### Bug Fixes
* **o-grid**: loading spinner displays properly ([7d08582](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7d08582)), closes [#231](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/231)
* **o-form-navigation**: fixing index error ([f487e54](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f487e54)), closes [#238](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/238)
* **OServiceBaseComponent**: fixed bug on service components with pagination and located inside a detail form ([9c69c4b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9c69c4b)) ([bb0b04a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/bb0b04a))
**o-grid**: It shows message of no results ([4f1878c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4f1878c))  closes [#245](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/245)

### BREAKING CHANGES
* **AppConfig**: removing `authGuard` property.
* **o-table-cell-renderer-boolean**: `true-value-type` and `false-value-type` inputs no longer exists ([a8cca0d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a8cca0d))
* **o-date-input**: this component now only allows to receive and return timestamp values ([e0be14a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e0be14a))
* **o-table**: CSS class `action-cell-renderer` has been renamed to `o-action-cell-renderer`.
* **o-row**, **o-column**:
  * Attribute `title-label` has been renamed to `title`.
  * Attribute `layout-fill` has been removed.
  * Method `hasTitle` has been replaced by method `hasHeader`.
  * CSS classes `o-container-title-item` and `container-title` has been replaced by `o-container-title`.
  * CSS class `o-container-content-item` has been removed.
  * CSS class `container-content` has been renamed to `o-container-gap`.
* **o-form**: Attribute `layout-fill` has been removed.

## 3.2.1 (2018-12-28)
### Features
* **o-form**: new `getFormComponentPermissions` and  `getActionsPermissions` methods
* **o-table**: new attribute `select-all-checkbox-visible` ([a553447](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a553447))
* **o-date-input**: new `value-type` input ([8876586](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8876586))

### BREAKING CHANGES
* **PermissionsService**: ([2d186c9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2d186c9))
  * adding new parameter to `getTablePermissions` method
  * adding `getFormPermissions` method
  * removing `getFormDataComponentPermissions`, `getActionsContextMenuTablePermissions` and `getContainerActionsPermissions` methods
  * Routes ([1cc62a9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1cc62a9))
    * allowing to define permissions for routes
    * new `PermissionsGuardService` CanActivateChild guard

### Bug Fixes
* **o-grid**: pagination local in grid  ([916e632](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/916e632)), closes [#229](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/229)
* **o-table**:
  * expand the table in the container ([8d50a68](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8d50a68))
  * the spinner produces scroll ([ef36e52](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ef36e52))
  * tooltip not show when text is long and cell is at the edge of the screen ([9e5f328](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9e5f328))
* **o-grid** and **o-table**: emit changes event in translations of the page
  ([f627826](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f627826))
* **ontimize-export.service**: fixing download bug ([dbeaf42](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dbeaf42)) [#237](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/237)
* **o-context-menu** Fixed position if none of the provided positions fit ([8c72f40](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8c72f40))


## 3.2.0 (2018-11-27)
### Features
* New component `o-slide-toggle` ([6c6453b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6c6453b))
* New components `o-button-toggle` and `o-button-toggle-group` ([311a2ac](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/311a2ac))
* **o-checkbox**: new attributes `color` and `label-position` ([7e9e69e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7e9e69e))
* **o-table-option**, **o-table-button**:
  * New `attr` and `enabled` inputs.
  * New `elRef` parameter in constructor.
* **OBaseTableCellEditor**: new `enabled` input.
* **OServiceBaseComponent**: new `query-on-event` input ([e2dfb06](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e2dfb06))
* **OFormServiceComponent (o-combo, o-list-picker, o-radio)**: new input `set-value-on-value-change` and output `onSetValueOnValueChange` ([c972d2d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c972d2d))
* **o-context-menu**:  ([db32ecf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/db32ecf))([a6d6b44](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a6d6b44))
  * New component `o-context-menu-group` that supports the ability to open a sub-menu.
  * New component  `o-context-menu-separator` that represents a separator in the menu
* **o-table-context-menu**: includes the next options: `view detail`, `edit`, `insert`, `copy options` and `select all`.  ([ee465d4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ee465d4)) ([99d5040](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/99d5040))([e05cc93](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e05cc93)) ([1b94c3c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1b94c3c))
* **o-app-layout-header**: new component for adding custom content to `o-app-layout` header ([dc0d408](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dc0d408))
* **o-app-layout-sidenav**: new component for adding custom content to `o-app-layout` sidenav ([4e12eb9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4e12eb9))
* New component `o-slider` ([a885043](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a885043))
* **o-table-cell-renderer-boolean**: new `render-type`, `render-true-value` and `render-false-value` inputs ([a8cca0d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a8cca0d))
* **o-table-cell-editor-boolean**: new `auto-commit` input ([627aed3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/627aed3))
* **o-table-column**: New attribute `content-align` ([6c23f4b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6c23f4b))
* **AppConfig**: adding properties for allowing remote permissions query.

### Note on HammerJS
The sliding behavior in `o-slider` component requires that HammerJS is loaded on the page. You can see the support of Material in next ([link](https://material.angular.io/guide/getting-started#step-5-gesture-support))

### Bug Fixes
* **o-grid**: loading spinner displays properly ([7d08582](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7d08582)), closes [#231](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/231)

### BREAKING CHANGES
* **AppConfig**: removing `authGuard` property.
* **o-table-cell-renderer-boolean**: `true-value-type` and `false-value-type` inputs no longer exists ([a8cca0d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a8cca0d))
* **o-date-input**: this component now only allows to receive and return timestamp values ([e0be14a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e0be14a))
* **o-table**: CSS class `action-cell-renderer` has been renamed to `o-action-cell-renderer`.

## 4.0.0-rc.0 (2018-11-16)

### BREAKING CHANGES
* **Angular and Angular Material**:
  * Updating versions ([be5d6d7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/be5d6d7))
  * You can use the official [Angular Update Guide](https://update.angular.io/)

### PEER-DEPENDENCY UPDATES ###
* **Updated**:  @angular@6.1.10
* **Updated**:  @angular/material@6.4.7
* **Updated**:  @angular/cdk@6.4.7
* **Updated**:  @angular/flex-layout@6.0.0-beta.18
* **Updated**:  @ngx-translate/core@10.0.2
* **Updated**:  @ngx-translate/http-loader@3.0.1
* **Updated**:  ngx-material-timepicker@2.8.3
* **Updated**:  typescript@2.9.2
* **Updated**:  rxjs@6.3.1
* **Updated**:  zone.js@0.8.26
* **Updated**:  core-js@2.5.7
* **NOTE**: you must update your ([node version to 8 or later](https://nodejs.org/en/download/))

### Features
* **o-hour-input**: adding `min` and `max` inputs.
* **o-time-input**: adding `hour-min` and `hour-max` inputs.
* **OFormDataComponent**:
  * Adding `placeholder` input. Now you can configure `label` and `placeholder` separately. View ([Form field appearance variants](https://v6.material.angular.io/components/form-field/overview#form-field-appearance-variants)) for details.

  * Adding `appearance` input. View ([Form field appearance variants](https://v6.material.angular.io/components/form-field/overview#form-field-appearance-variants)) for details.
  You can use angular material global provider to configure appearance in all module form fields:
  ```javascript
  import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material';

  @NgModule({
    providers: [{ provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: { appearance: 'legacy | standard | fill | outline' } }],
    ...
  })
  ```

  * Adding `float-label` input. View ([Form field floating label](https://v6.material.angular.io/components/form-field/overview#floating-label)) for details.
  You can use angular material global provider to configure floating labels in all module form fields:
  ```javascript
  import { MAT_LABEL_GLOBAL_OPTIONS } from '@angular/material';

  @NgModule({
    providers: [{ provide: MAT_LABEL_GLOBAL_OPTIONS, useValue: { float: 'always | never | auto' } }],
    ...
  })
  ```
* **o-slide-toggle**: New component `o-slide-toggle` ([6c6453b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6c6453b))
* **o-checkbox**: new attributes `color` and `label-position` ([7e9e69e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7e9e69e))
* **o-table-option**, **o-table-button**:
  * New `attr` and `enabled` inputs.
  * New `elRef` parameter in constructor.
* **OBaseTableCellEditor**: new `enabled` input.
* **OServiceBaseComponent**: new `query-on-event` input ([e2dfb06](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e2dfb06))
* **OFormServiceComponent (o-combo, o-list-picker, o-radio)**: new input `set-value-on-value-change` and output `onSetValueOnValueChange` ([c972d2d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c972d2d))

## 3.1.2 (2018-11-07)
### Features
* **OValueChangeEvent**: adding `isUserChange` and `isProgrammaticChange` methods.
* **o-table-cell-renderer-percentage**: new `value-base` input ([d9585f6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d9585f6)) ([#222](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/222))

### Bug Fixes
* **o-grid**: open correct detail when clicking on grid items on pages different than the first page ([b9468a3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b9468a3)) closes [#220](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/220)

### BREAKING CHANGES
* **o-form**: `getDataValue` method is now public again.
* **AuthGuardServiceFactory**: removing factory.
* **AuthGuardService**: `getPermissions` and `isRestricted` methods no longer exists.
* **IFormDataComponent**: adding new properties to interface ([d12a606](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d12a606))
  * `setValue`, `clearValue` and `getValue` methods.
  * `onChange`, `onValueChange` properties.
* **o-side-menu**: the side menu component is completely removed ([b13dc69](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b13dc69))
* **o-service-base-component**: the method `filterContainsAllParentKeys` has been moved to `ServiceUtils` class ([9c2bdd5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9c2bdd5))
* **o-table-column**: removing `date-model-type` and `date-model-format` unused inputs.
* **OTableDataSource**: adding `updateRenderedRowData` method.
* **o-table-column**, **o-table-cell-editor-date**: new `date-value-type` input ([43ae503](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/43ae503))
* **OBaseTableCellEditor**: `show-toast-on-edit` input changed to `show-notification-on-edit` and its default value is now true ([ba28709](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/ba28709))

## 3.1.1 (2018-10-05)
### Features
* New component `o-radio` ([1ed0286](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1ed0286)) ([e80513e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e80513e))
* **o-bar-menu**: `o-bar-menu` can build automatically base on the application menu configuration ([67f543f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/67f543f))  ([1fc1f63](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1fc1f63))
* **o-table**: new `multiple-sort` input ([6688618](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6688618)) ([01257ea](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/01257ea))
* **o-grid**: The grid component now supports remote pagination ([b855724](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b855724))
* **o-form**: new `getFieldValue`, `getFieldValues`, `setFieldValue`,`setFieldValues`, `clearFieldValue`,`clearFieldValues`, `getFieldReference` and  `getFieldReferences` methods ([3453182](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3453182)) ([d03d482](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d03d482)) ([e69473b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e69473b)) ([5228ccc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5228ccc)
* **OFormDataComponent**: new `onValueChange` event being fired if the value changed (whether it was changed by the user or by code) ([0b24228](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0b24228))([07bc3d6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/07bc3d6))([3ac842e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3ac842e))([e69473b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e69473b))([f7dd987](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f7dd987))   ([#142](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/142))
* **o-list**: events `onClick` and `onDoubleClick` are triggered event when `detail-mode` attribute is set to *none* ([989f92b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/989f92b))

### Bug Fixes
* Fixing missing 'bundles', 'esm5' and 'esm2015' bundling files error.
* **o-bar-menu** fixed error the menu on mobile screen collapses ([1fc1f63](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1fc1f63)).
* **service.utils**: fixed error building parent keys filter with aliases ([059ddc3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/059ddc3)) closes ([#212](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/212))
* **buttons**: Adding type="button" to all html *buttons* ([e3c4779](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e3c4779])) ([#210](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/210))
* **o-table-insertable-row**: fixing bug with multiple insertable rows in same page ([862d8fc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/862d8fc)) ([#211](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/211))

### BREAKING CHANGES
* **MenuItem**:
  * attribute '*show-in-app-sidenav*' has been removed ([0c96585](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0c96585)).
* **o-grid**: Attribute `page-size-options` has changed, now it receives an string with the page size options separated by ';' ([70dcd43](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/70dcd43)).
* **o-form**: `getDataValue` method is now protected, so if you were using it you should change it to use the `getFieldValue` method.
* **o-service-component.class**: `getRouteOfSelectedRow` has only one parameter now, if you are using it you should remove the second parameter.

## 3.1.0 (2018-09-13)
### Features
* **ontimize-ee.service**, **ontimize.service**: new response parsers methods (separately by each CRUD method) ([c8c9e6f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c8c9e6f))
* **o-table-dao**: new `updateQuery` method ([ad4f7ea](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ad4f7ea))
* **o-service-base-component.class**:
  * new '*OServiceBaseComponent*' `extractKeysFromRecord` and `getSqlTypes` methods ([0aa24c9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0aa24c9))
  * new '*OServiceBaseComponent*' `getParentKeysValues` method ([e94aa61](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e94aa61))
* **o-form-service-component.class**, **o-combo**, **o-listpicker**: new `query-with-null-parent-keys` attribute ([7e93930](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7e93930))
* **o-table cell editors**:
  * updating cell data in server ([360bfd0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/360bfd0))
  * new `updateRecordOnEdit` and `showToastOnEdit` inputs and `onPostUpdateRecord` output added to all cell editors ('*OBaseTableCellEditor*' class) ([360bfd0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/360bfd0))
* **o-table**:
  * new `updateRecord` method ([a528120](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a528120))
  * new `auto-align-titles` input ([1714a25](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1714a25))
  * supports **infinite scroll** when `pagination-controls="no"` and `pageable="no"` ([9fc3afa](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9fc3afa))
* **o-table-column**:
  * new `title-align` input ([1d261e1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1d261e1))
  * new `multiline` input ([d5957fe](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d5957fe))
* **o-list**:
  * new outputs added: `onItemDeleted`, `onDataLoaded`, `onPaginatedDataLoaded` ([2f71849](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2f71849))
  * added suppor for using the `o-filter-builder` component ([1736a2a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1736a2a))
  * Now, both `o-list-item` component and `o-list-item` directive make the list items go to item detail when click on them by default. Use the `detail-mode` attribute to configure this ([1cb22d3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1cb22d3) [ee2eecb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ee2eecb) [60848fe](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/60848fe))
* **o-list-item-card**: new input `show-image` ([ed89b6b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ed89b6b))
* **o-app-layout**:
  * New input `mode` for selecting performance mode `desktop` or `mobile` ([7617175](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7617175))
  * New input `sidenav-mode` for selecting the [material sidenav mode](https://material.angular.io/components/sidenav/overview#changing-the-sidenav-39-s-behavior) ([c9a787d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c9a787d))
  * New input `show-language-selector` ([c06bc24](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c06bc24))
* **o-app-header**: new input `show-language-selector` ([c06bc24](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c06bc24))
* New **o-validator** component that allows to add a custom validator to a `OFormDataComponent`. ([4e2f841](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4e2f841))
  * New inner **o-error** inner component for defining the error text of the possible validator errors ([4e2f841](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4e2f841))
* **OFormDataComponent**:
  * new `validators` input (closes [#100](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/100)) ([4e2f841](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4e2f841))
  * support for using `o-validators` and `o-error` inner components (closes [#100](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/100)) ([a2e6bbe](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a2e6bbe))
  * new exported static `DEFAULT_OUTPUTS_O_FORM_DATA_COMPONENT` array containing default ouputs. Also declaring default `onChange` EventEmitter ([3a999c8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3a999c8))
* **o-checkbox**: new attributes `boolean-type`, `true-value` and `false-value` ([0d6d0dd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0d6d0dd)) closes [#187](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/187)
* New **o-hour-input** component ([8212f85](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8212f85))
* New **o-time-input** component ([49fe9c2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/49fe9c2))
* **o-table-insertable-row**: new `include-parent-keys` input ([29e2a94](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/29e2a94))
* **o-image**: new `full-screen-button` input ([78bff44](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/78bff44))
* **o-list-picker**: new `text-input-enabled` input ([f903f27](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f903f27)) Closes [#181](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/181)
* **o-date-input**: new `text-input-enabled` input ([edb65ef](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/edb65ef))
* **o-form-layout-manager**:
  * new `store-state` input for allowing localStorage state storing (only in tab mode) ([1c0afc1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1c0afc1)) ([de562f6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/de562f6))
  * allowing inner components navigation

### Bug Fixes
* **o-table, o-list, o-tree**: fixed error when querying data with parent keys and no defined values for some of those parent keys ([0548c8e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0548c8e)).
* **o-table**:
  * fixed error attribute `controls` does not show/hide the table tool bar ([2632658](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2632658)).
  * fixed remove method ([3870b4f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3870b4f)).
  * fixed bugs related with `detail-button-in-row` and `edit-button-in-row` inputs ([1cbd261](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1cbd261)).
* **o-list**: multiple errors fixed:
  * Navigate to insert form when clicking the insert button ([2f71849](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2f71849)).
  * Delete selected list items ([2f71849](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2f71849)).
* **o-combo**: state bugs fixed ([#202](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/202)) ([db1de6f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/db1de6f))
* **o-form-data-components**: components state bugs fixed ([#203](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/203)) ([f986d12](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f986d12))


### BREAKING CHANGES
* **ServiceUtils**: method `getParentItemFromForm` has been removed. Use `getParentKeysFromForm` instead.
* **OServiceBaseComponent**: method `checkQueryReadyParentKeys` has been renamed to `filterContainsAllParentKeys`.
* **o-list**:
  * The method `onReload` has been removed as it was deprecated in v1.2.0.
  * The method `registerSearchInput` has been renamed to `registerQuickFilter`.
  * The public attribute `searchInputComponent` has been renamed to `quickFilterComponent`.
* **o-table**:
  * The attribute `show-table-buttons-text` has been renamed to `show-buttons-text`.
  * The output `onTableDataLoaded` has been renamed to `onDataLoaded`.
  * The output `onPaginatedTableDataLoaded` has been renamed to `onPaginatedDataLoaded`.
  * The attribute `break-word` (breakWord) has been removed. Use `multiline` instead.
  * editors and renderers:
    * The method `initialize` which was deprecated in 3.0.0-rc.1 has been removed.
* **o-form**: Output `onFormDataLoaded` has been renamed to `onDataLoaded`.
* **o-user-info**: removed input `use-flag-icons`. This component doesn't contain the language selector anymore.
* Changes in CSS classes naming:
  * **o-app-layout**: Internal CSS classes changes:
    * All internal CSS classes starting with `application-sidenav` has changed to `o-app-sidenav`.
    * All internal CSS classes starting with `application-header` has changed to `o-app-header`.
    * All internal CSS classes starting with `user-info` has changed to `o-user-info`.
  * **o-list-picker-dialog**: Internal CSS classes changes:
    * Internal CSS class `dialog-list-container` has been removed, use `mat-dialog-content` instead.
    * Internal CSS class `list-picker-search` has changed to `o-list-picker-search`.
    * Internal CSS class `has-filter` has changed to `o-list-picker-has-filter`.
  * **o-table**: Internal CSS class `hidden-action-text` has been removed.
  * **o-form-toolbar**: Internal CSS class `toolbar-form-header` has changed to `o-form-toolbar-header`.
* **OFormDataNavigation**: This internal class has been removed. You dont have to make any change unless you were overriding its use in the **o-form-navigation** component.

## 3.0.1 (2018-07-27)
### Features
* **o-list-item**: list item directive now can be attached to `mat-list-item` and `mat-card` components ([e256100](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e256100)).
* **DialogService**: changing '*dialogRef*' property visibility to public ([#193](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/193)) ([f797b56](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f797b56))

### Bug Fixes
* **o-form-layout-manager**: fixed error when there is a `o-form` inside the form layout manager ([5aca0cc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5aca0cc))
* **o-table**: `registerColumn` method allows to receive a string argument again ([#197](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/197)) ([d0ac4b8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d0ac4b8))
* **OHTMLInputComponent**: fixed component class name ([4f4948c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4f4948c)) fixes [#196](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/196)
* **o-form**: fixing `destroyDeactivateGuard` method bug ([#198](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/198)) ([261091a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/261091a))

## 3.0.0 (2018-07-24)
### Features
* **o-table**: new '*show-paginator-first-last-buttons*' input ([1c23563](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1c23563))
* **o-table-paginator**: new '*show-first-last-buttons*' input ([1c23563](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1c23563))
* **o-card-menu-layout**: now it is allowed include custom `o-card-menu-item` component on this component ([2209ecd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2209ecd))
* **o-card-menu-item**: new `action` attribute ([0aa9a33](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0aa9a33))
* **o-image**; new `auto-fit` and `height` attributes ([a7bd081](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a7bd081))
* **o-table-cell-renderer-action**: new '*text*', '*icon-position*' and '*action*' inputs ([afc1cd6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/afc1cd6))
* **OntimizeMatIconRegistry**: new '*addOntimizeSvgIcon*' method ([79953f5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/79953f5))
* New **oTabGroup** directive: applies styles to angular material `mat-tab-group` component ([0a04ce3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0a04ce3))

### Bug Fixes
* **o-form**: fixing navigation bugs ([344e369](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/344e369)) ([f06362e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f06362e)) ([cc475b0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cc475b0))

### BREAKING CHANGES
* **o-side-menu**: the side menu component has been deprecated and will be removed in next versions.
* **o-table**: '*registerColumn*' method only accepts '*OTableColumnComponent | OTableColumnCalculatedComponent*' argument, for registering a column using only its attr user must use the '*registerDefaultColumn*' method. This will be rolled back in the next version and allow to receive any argument in the '*registerColumn*' method.
> **OHTMLInputComponent**: the html input component class name has changed to `HTMLInputComponent`. This will be rolled back in the next version.

## 3.0.0-rc.1 (2018-07-02)

### Features
* **OFormServiceComponent**: ('*o-combo*' and '*o-list-picker*' extends this class) adding '*getSelectedRecord*' method for getting the selected value associated data. This is a object including all the properties definied in the '*columns*' input ([e513805](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e513805)) ([#162](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/162))
* **OServiceComponent**: ('*o-list*' and '*o-table*' extends this class) double click mode (used in '*detail-mode*' and '*edition-mode' input) allows '*dblclick*' and '*doubleclick*' values.
* **Codes**: Creating '*codes*' util class for general variables and types definitions ([9e20235](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9e20235)) ([d2f2060](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d2f2060))
* **o-service-base-component.class**: new '*OServiceBaseComponent*' parent class for components using Ontimize services ('*o-list*' and '*o-table*')([70271b7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/70271b7))
  * new '*store-state*' input ([35a523c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/35a523c)) ([#166](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/166))
  * new `query-with-null-parent-keys` attribute ([8ad7f8e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8ad7f8e))
* **o-table-column**:
  * new '*addEditor*' static method that user '*must*' use in new cell editors constructor definitions ([f942c20](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f942c20))
  * new '*tooltip*' input (default="no") for showing the cell value as tooltip ([e334539](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e334539]))
    * new '*tooltip-value*' and '*tooltip-function*' inputs ([ddfa6a5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ddfa6a5]))
  * new '*sql-type*' attribute. Indicates the sql type for the data represented in that column ([64efcbc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/64efcbc))
  * new '*min-width*' input ([1d0c63d]](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1d0c63d]))
* **o-table-columns-filter**: added '*preload-values*' attribute ([a52b5cd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a52b5cd))
* **o-table**:
  * allowing to live edit the quick filter columns ([2be977e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2be977e)) ([23a73d4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/23a73d4)) ([08447e3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/08447e3))
  * new '*horizonta-scroll*' input ([1d0c63d]](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1d0c63d]))
* **MenuItem**:
  * new '*show-in-card-menu*' input (default=true) indicating whether or not to show its correspondent '*o-card-menu-item*' ([374c408](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/374c408))
  * new '*show-in-app-sidenav*' input (default=true) indicating whether or not to show its correspondent '*o-app-sidenav-menu-item*' ([dbb7f9a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dbb7f9a))
* **OFormDataComponent**:
  * new '*width*' input in form inner components ([88d28cb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/88d28cb)) ([d7b8307](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d7b8307))
  * new optional '*options*' parameter in '*setValue*' method. This parameter must implement the new '*IFormValueOptions*' interface (same as angular FormControl '*setValue*' method '*options*' parameter, watch [here](https://angular.io/api/forms/FormControl#setValue)) ([e1a0e18](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e1a0e18))
  * new '*read-only*' input in form inner components ([015c037](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/015c037))
* **o-combo**: new  '*multiple*' and '*multiple-trigger-label*' inputs that allow multiple selection ([9c6eed3f] (https://github.com/OntimizeWeb/ontimize-web-ngx/tree/9c6eed3fd509cf7e7a4262936ceb9d617fe8a1a3))
* New component **o-filter-builder** that allows building complex expressions using form components for filtering the `o-table` data. ([3874f70](https://github.com/OntimizeWeb/ontimize-web-ngx/tree/3874f70))
* New directive **oFilterBuilderQuery** used with the `o-filter-builder` component for triggering the filter action. ([3874f70](https://github.com/OntimizeWeb/ontimize-web-ngx/tree/3874f70))
* New directive **oFilterBuilderClear** used with the `o-filter-builderp` component for clearing the form components involved in the filtering. ([3874f70](https://github.com/OntimizeWeb/ontimize-web-ngx/tree/3874f70))
* **ontimize-ee.service**, **ontimize.service**: new '*parseSuccessfulResponse*' and '*parseUnsuccessfulResponse*' methods ([6ab33d8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6ab33d8))
* **Inputs**:
  * Added `clearValue` method to all input form components. ([ae92af5](https://github.com/OntimizeWeb/ontimize-web-ngx/tree/ae92af5))
  * Added `show-clear` attribute to all input form component. ([9d274b0](https://github.com/OntimizeWeb/ontimize-web-ngx/tree/9d274b0))
* **o-table-option**: new '*active*' input ([186c1cf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/186c1cf))
* **o-table-button**: adding '*svg-icon*' input ([bed3613](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/bed3613))
* **icons**: new '*ontimize-icon-set.svg*' file that stores svg icons noew used in '*OntimizeWeb*' components.

### Bug Fixes
* **o-table**:
  * '*reinitialize*' method added ([fbf4828](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fbf4828)), closes [#149](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/149)
  * fixing column change order bug ([4e23e3a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4e23e3a)) ([#168](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/168))
  * fixing bug in custom cell editors creation ([f942c20](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f942c20)) ([#167](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/167))
  * fixing translation bugs ([ffef427](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ffef427)) ([b3de673](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b3de673)) ([#170](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/170))
  * empty cell edition bug ([e51783d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e51783d)) ([#164](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/164))
  * paginator bug fixed (deleting '*show all*' records option) ([f448bfa](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f448bfa)) [#179](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/179)
  * storing selection column state ([](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/)) [#189](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/189)
* **o-table-cell-renderer-service**: fix undefined service provider ([a00a112](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a00a112)). Closes [#172](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/172)
* **o-app-sidenav**:
  * initialization bug fixed ([d150cb2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d150cb2)) ([#165](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/165))
  * initialization bug fixed ([eddfec3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/eddfec3)) ([#176](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/176))
  * tooltip bug fixed ([35f0877](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/35f0877)), closes [#177](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/177)
  * general bugs fixed ([20a3539](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/20a3539)), closes [#178](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/178)
  * opened state bug fixed ([23635d3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/23635d3)), closes [#180](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/180)
* **OServiceBaseComponent**: adding '*ngOnChanges*' method ([f93a1d0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f93a1d0)) ([#174](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/174))
* **OFormServiceComponent**: '*setData*' method bug fixed ([1aa9e17](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1aa9e17)) ([#173](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/173))
* **ontimize-ee.service**: delete method bug fixed ([bea5277](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/bea5277)) ([#183](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/183))
* **o-email-input**: validation bug fixed ([1a5be2a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1a5be2a)) ([#184](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/184))
* **o-image**: new default '*BASE64*' '*sqlType*' ([26a1e5c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/26a1e5c)) ([#186](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/186))

### BREAKING CHANGES
* **o-table**:
  * removing the option for showing all table records in the paginator ([f448bfa](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f448bfa))
  * removing (unused) '*editable-columns*' input
  * editors and renderers ([f942c20](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f942c20)):
    * '*initialize*' method is now deprecated (user can still invoke it but it will do nothing)
    * every new editor or renderer that uses '*ngOnInit*' method *must* init its implementation invoking '*super.ngOnInit()*'
    * cell editors typo fixed: method '*startEdtion*' is now '*startEdition*'
* **o-file-input**: method `clearData` is no longer available. Use `clearValue` instead. ([7000acc](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7000acc))
* **o-real-input**, **o-currency-input**, **o-percentage-input**: attribute `decimal-digits` has been removed. ([f321543](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f321543))
* **oReal**: real pipe (`ORealPipe`) arguments (`IRealPipeArgument`) has changed. Attribute `decimalDigits` is no longer available, use attributes `minDecimalDigits` and `maxDecimalDigits` instead. ([f321543](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f321543))
* **.angular-cli.json**: in all your applications using *OntimizeWeb* you **MUST** add the following line in the '*.angular-cli.json*' file, otherwise all the components icons will not be loaded.
```json
...
"assets": [
...
  { "glob": "**/*", "input": "../node_modules/ontimize-web-ngx/assets/", "output": "./assets/" },
...
]
...
```
* **IMPORTANT**: if you are using '*ontimize-web-ngx-tools*' library for generating your app production version you **MUST** update it to '*ontimize-web-ngx-tools@1.0.6*' (or superior).
* removing the classes *o-form-toolbar-floating* and *o-form-toolbar-floating-scrolled*. New styles were applied *o-form-toolbar*, it is necessary to review the classes related to it ([5f8c96b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5f8c96b))

**Note**: There is a new '*o-tree*' component, all its information will be available at [ontimize-web-ngx-tree](https://github.com/OntimizeWeb/ontimize-web-ngx-tree)

## 3.0.0-rc.0 (2018-04-30)

### DEPENDENCY UPDATES ###
* **Removed**:  dragula@^3.7.2
* **Removed**:  ng2-dragula@1.3.1
* **Added**  :  ng2-dnd@5.0.2

### PEER-DEPENDENCY UPDATES ###
* **Updated**:  @angular@5.2.10
* **Updated**:  @angular/cli@1.7.3
* **Updated**:  @angular/material@5.2.4"
* **Updated**:  @angular/cdk@5.2.4"
* **Updated**:  @angular/flex-layout@5.0.0-beta.13
* **Updated**:  @ngx-translate/core@9.1.1
* **Updated**:  @ngx-translate/http-loader@2.0.1
* **Updated**:  core-js@2.5.3
* **Updated**:  rxjs@5.5.6
* **Updated**:  zone.js@0.8.20
* **Updated**:  reflect-metadata@0.1.12
* **New**:      @angular/material-moment-adapter@5.2.4
* **New**:      typescript@2.4.2
* **New**:      webpack@3.11.0

### BREAKING CHANGES
* **Angular and Angular Material**: updating versions ([be5d6d7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/be5d6d7))
* **Services**: all services now are using '*HTTPClient*' instead of '*HTTP*' ([184b5df](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/184b5df))
* **o-table-visible-columns-dialog**: drag and drop library changed from '*dragula*' to '*ng2-dnd*' ([0e054f4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0e054f4))

### Features
* **o-combo**: `mat-select` is now used inside `mat-form-field`. This makes all of the existing form-field features available with `mat-select`, including hints, errors, prefixes, and suffixes. This also ensures that `mat-select` and `matInput` have a consistent presentation ([9c2acbb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9c2acbb))
* **o-list-picker**: improving performance ([64820b8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/64820b8))
* **MomentDateAdapter**: Using angular material '*MomentDateAdapter*' (changes should be transparent to user) ([f424199](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f424199))
* **OntimizeWebModule**: adding '*schemas: [CUSTOM_ELEMENTS_SCHEMA]*' to exported '*OntimizeWebModule*' ([12d452d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/12d452d))
* **app.config**: adding '*assets*' property for configuring application assets locations (only available for i18n files) ([894f592](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/894f592))
```
export const CONFIG: Config = {
  ...
  assets: {
    i18n: {
      path: string; //path of i18n files folder
      extension: string; //extension of locale files
    }
  };
  ...
```

### Bug Fixes
* **o-combo**: Fixing change event emission ([a648c8b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a648c8b)) Closes [#152](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/152)
* **o-form**: Fixing close dialog on ESC key event ([f789a64](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f789a64))
* **o-list-picker**: fixing component bugs ([132bc4c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/132bc4c))
* **o-form**: fixing dynamicform registration bugs ([d84fcbd]](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d84fcbd]))

## 2.1.3 (2018-04-18)
### Features
* **o-list-picker**:
  * There is a new '*query-rows*' (number) input. This input indicates how many elements are initially rendered in the list picker dialog. When the dialog scroll hits bottom a new set of elements are rendered ([8b1e4ef](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8b1e4ef))
    * NOTE: This feature only works with the data retrieved by the list picker. It does not filter the data remotely.
  * Allowing to pre-filter content using the component input text before opening the dialog.

### Bug Fixes
* **o-table**: Fixing bug when using parent-keys ([ae64e93](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ae64e93))
* **o-list-picker**: Improving performance ([8b1e4ef](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8b1e4ef))

## 2.1.2 (2018-04-03)
### PEER-DEPENDENCY UPDATES ###
* **Updated**:  core-js@2.5.3
* **Updated**:  rxjs@5.5.6
* **Updated**:  zone.js@0.8.20

### Bug Fixes
* **o-combo**: Fixing styling bugs ([98c8b99](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/98c8b99))
* **o-form-navigation**: Fixing navigation bugs ([835afcf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/835afcf))
* **o-table-cell-editor-boolean**: Fixing value parsing bug ([#154](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/154)) ([8fd96ea](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8fd96ea))


## 2.1.1 (2018-03-20)
### BREAKING CHANGES
* **o-table**: '*pageable*' input default value is now 'false' (inherited from '*OServiceComponent*') ([f0836da](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f0836da))

### Features
* **OServiceComponent**: adding '*insert-form-route*' and '*recursive-insert*' inputs to manage the insertion routes ([3ed2cb6]](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3ed2cb6]))

## 2.1.0 (2018-03-15)

### BREAKING CHANGES
* **o-table**: '*filter-case-sensitive*' input default value is now 'false'.
* **o-table**: removing input '*insert-table*' ([4907594](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4907594))
* **o-table**: '*pageable*' input default value is now 'true'.
* **moment**: updating momentjs dependency to version 2.19.3 ([50c80bb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/50c80bb))
* **IAuthService**: updating interface adding '*redirectLogin*' optional function definition ([9641f12](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9641f12))

### Features
* **o-form**
  * New '*getUrlParams*' method. Shortcut for '*getFormNavigation().getUrlParams()*' ([32f5613](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/32f5613))
  * New '*getUrlParam*' method. Shortcut for '*getFormNavigation().getUrlParams()[arg]*' ([32f5613](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/32f5613))
  * New '*layout-align*' input ([bcd2a42](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/bcd2a42))
  * Exporting inner form components and classes ([#148](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/148)) ([32cd7f9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/32cd7f9))
    * OFormCacheClass
    * OFormNavigationComponent
    * OFormDataNavigation
    * OFormNavigationClass
  * New '*getFormCache*' method ([32f5613](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/32f5613))

* **o-table**
  * Changing '*dialog*' property visibility to protected ([68dfda1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/68dfda1))
  * New '*clearSelection*' method ([0a37f5d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0a37f5d))
  * Adding '*show-title*' input ([cae0868](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cae0868))
  * Adding cell editors ([04f43ae](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/04f43ae)) ([acc4238](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/acc4238)) ([efad08a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/efad08a))
    * Adding more editors types ([ba71737](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ba71737)) ([1bc7f8e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1bc7f8e)) ([75bc0f8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/75bc0f8)) ([5b6d9d0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5b6d9d0)) ([66332c1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/66332c1))  ([ff38a7e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ff38a7e))
  * Updating selection mode using click + ctrl | shift ([acc4238](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/acc4238))
  * Adding '*selection-mode*' input (none|simple|multiple)
  * Adding remote pagination  ([3e10752](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3e10752)) ([18f576d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/18f576d))
  * Adding '*quick-filter-function*' input for allowing user to override default quick filter value passed to the service ([e1ad25a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e1ad25a))
    * Adding '*QuickFilterFunction*' type ('*type QuickFilterFunction = (filter: string) => IFilterExpression | Object;*')
  * **o-table-insertable-row**: adding new inner table component for using insertable rows ([4907594](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4907594)) ([2a8ceee](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2a8ceee))
    * Using configured cell editors for the edition of each column ([6abe426](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6abe426)) ([5b6d9d0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5b6d9d0))
  * **o-table-renderer-service** adding predefined cell renderer *'o-table-renderer-service'* ([f1685b5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f1685b5))
  * **o-table-cell-renderer-action**: new '*o-table*' column renderer ([3e3a924](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3e3a924))

* **Util**
  * '*parseArray*' methods allows to discard repeated elements ([a924ad2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a924ad2))
  * Adding '*equals*' and '*isDefined*' methods ([1c5aa00](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1c5aa00))

* **OFormServiceComponent**
  * Adding '*query-method*' input ([7bd62e4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7bd62e4))
  * Adding '*query-on-event*' input ([7bd62e4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7bd62e4))

* **styles**: adding '*theme.scss*' file so user wont need to import 'node_modules/ontimize-web-ngx/ontimize/components/theming/all-theme.scss' and will only have to import 'node_modules/ontimize-web-ngx/theme.scss' ([408f863](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/408f863))
([4b02d0f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4b02d0f))
* **o-material-theme**: '*o-material-theme*' now initializes angular material theme and typography configuration. It also receives user custom typography as second parameter ([06baef2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/06baef2)) ([40c6777](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/40c6777))
* **ontimize-ee**: adding remote pagination '*advancedQuery*' method ([3e10752](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3e10752))
* **FilterExpressionUtils**: adding utility class for building filtering queries parameters ([8aacf96](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8aacf96))
* **AppConfig**: adding properties for allowing remote bundle location:
* **oTranslate**
  * Allowing to retrieve remote bundle configuration. Using the '*bundle*' property in the application '*Config*' object ([86ecd4f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/86ecd4f))
  * Allowing to pass parameters to '*oTranslate*' pipe, following the new '*ITranslatePipeArgument*' interface ([b7744da](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b7744da)) ([43edbe4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/43edbe4)) ([8e5d890](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8e5d890))
    * Having the following entry in the bundle file:
    ```
      ...
      "EXAMPLE": "Example bundle text: {0}, {1}",
      ...
    ```
    * User can add in the html file:
    ```
      {{ 'EXAMPLE' | oTranslate : { values: ['foo', 'bar'] }}}
    ```
    * And get the following result:
    ```
      'Example bundle text: foo, bar'
    ```
* **OFormDataComponent**: adding '*elementRef*' getter ([159e57d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/159e57d))
* **o-language-selector**: adding '*use-flag-icons*' input (default false). Also added in '*o-app-layout*', '*o-app-header*' and '*o-user-info*' (for propagation) ([9c143e9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9c143e9))
* **OntimizeServiceResponseParser**: adding default parser for the Ontimize server responses ([1c2e420](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1c2e420))


### Bug Fixes
* **o-table-dao**: fixing methods bugs ([5093bc0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5093bc0))
* **input components**: adding '*required*' attribute to HTML input elements. Now required input components have an asterisk in their placeholder ([dd6d910](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dd6d910))
* **o-table**: fixing inputs bugs ([cae0868](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cae0868))
* **o-table**: fixing error when columns parameter has duplicated column names ([be151a8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/be151a8))
* **o-form**: changing disabled status bug ([fd8dbb4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/fd8dbb4))
* **o-component.class**: fixing empty '*label*' input bug ([6e212aa](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6e212aa))
* **o-combo**: fixing bugs when value changes ([b3a0073](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b3a0073))

## 2.1.0-rc.3 (2018-01-18)
### Features
* **o-card-menu-layout**: new '*o-card-menu-layout*' component ([1dbc1f8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1dbc1f8))
* **o-card-menu-item**: new '*o-card-menu-item*' component ([1dbc1f8](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1dbc1f8))
* **o-table** : adding '*onRowSelected*', '*onRowDeselected*', '*onRowDeleted*', '*onTableDataLoaded*' and '*onPaginatedTableDataLoaded*' outputs ([6982984](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6982984))
* **o-context-menu**: new '*o-context-menu*' component and '*oContextMenu*' directive for attaching a context menu to DOM elements ([c838095](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c838095)) ([559c0ae](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/559c0ae))
* **o-table-context-menu**: new '*o-table-context-menu*' component for attaching a context menu to '*o-table*' rows ([5658b83](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5658b83))
* **o-table-column-calculated**: adding posibility to add calculated columns ([5e4aacd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5e4aacd)) ([d8479d6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d8479d6))
* **Components**: new '*automatic-registering*' input for specifying that a component will not be not registered on its parent form ([1205e57](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1205e57))
* **o-form-data.component.class**: new '*DEFAULT_INPUTS_O_FORM_DATA_COMPONENT*' static variable ([1205e57](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1205e57))
* **IFormDataComponent**: '*IFormDataComponent*' now extends '*IFormControlComponent*' ([1205e57](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1205e57))
* **NavigationService**: '*NavigationService*' is now initialized on application initialization ([b63e372](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b63e372))
* **o-form**: adding '*show-header-navigation*' input (default false) for including navigations buttons in the toolbar ([#39](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/39))

### BREAKING CHANGES
* **OServiceComponent**: changing '*dataService*' visibility from protected to public ('*o-list*' and '*o-table*' components extends this class) ([5270cde](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5270cde))

## 2.1.0-rc.2 (2017-12-21)

### Features
* **o-table-button**: adding '*icon-position*' input ([66f0acb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/66f0acb))
* **o-table**: adding public methods *'getValue'*, *'getRendererValue'*, *'getSqlTypes'* ([236b9b6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/236b9b6))
* **o-table**: excel exportation support ([8b8a4b0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8b8a4b0))
* **o-table**: HTML and PDF exportation support ([5bbfc7f](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5bbfc7f))
* **o-table**: adding styles to cell by type value *o-column-string*,*o-column-currency*, *o-column-integer*, *o-column-real*,*o-column-boolean*,*.o-column-date* ([aaf11b2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/aaf11b2))
* **o-table-column**: adding posibility to customize cell renderes ([9569f00](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/9569f00)) ([5badd8d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5badd8d)) ([443bf1c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/443bf1c))
* **o-table-option**: new '*o-table-option*' component for adding options to '*o-table*' menu ([f48a591](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f48a591))
* **o-table, o-table-columns-filter**: new '*o-table-columns-filter*' component ([a0a3eed](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a0a3eed)) ([21ad0b7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/21ad0b7)) ([0d69818](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0d69818)) ([d6c9969](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d6c9969))
* **o-table-paginator**: new '*o-table-paginator*' component ([23b4e4d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/23b4e4d)) ([2213a0d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2213a0d)) ([a19fa4b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a19fa4b)) ([6c608cf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6c608cf)) ([68ae7c6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/68ae7c6))
* **o-table-column-aggregate**: new *o-table-column-aggregate* component allows to display columns of totals. ([eb7c9d7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/eb7c9d7)) ([6f466d7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6f466d7)) ([80b7f04](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/80b7f04)) ([821e696](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/821e696))
* **o-form-layout-manager**: new '*o-form-layout-manager*' component ([26a0e04](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/26a0e04)) ([0be6b2c](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0be6b2c)) ([e4871ee](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e4871ee)) ([7f31cbd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7f31cbd)) ([ecd362a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ecd362a))
* **o-table-renderer-percentage** adding predefined cell renderers *'o-table-renderer-percentage'* ([0e48fdf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0e48fdf))
* **SnackBarService** added service for showing an angular material SnackBar component ([cbc4159](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cbc4159))
* **OSnackBarComponent** added component in order to customize the snackbar component ([f3eaa13](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f3eaa13))
* **o-language-selector**: new component for changing application locale listing all available languages. It  uses '*flag-icons*' library ([d7b0c25](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d7b0c25))
* **o-app-layout**: adding the following inputs:
  * '*sidenav-opened*', '*show-header*', '*show-user-info*', '*opened-sidenav-image*' and '*closed-sidenav-image*'
 ([03d79fe](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/03d79fe)) ([ecc3404](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ecc3404)) ([296e920](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/296e920))

  This changes are propagated to inner components ('*o-app-sidenav*', '*o-app-sidenav-image*', '*o-app-sidenav-menu-group*' and '*o-app-sidenav-menu-item*')
* **o-table**: adding input *fixed-header*  ([a0601a6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a0601a6))  ([a0601a6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a0601a6)
* **o-breadcrumb**: new breadcrumb component. It requires NavigationsService initialization on app start ([#36](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/36)) ([b5b60bd](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b5b60bd))
* **o-form-container** : new form container *o-form-container*  ([3a394e3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3a394e3)) ([df81e2d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/df81e2d)) ([ab6fa09](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ab6fa09)) ([7c3883e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7c3883e))

### Bug Fixes
* **o-translate-service**: fixing *'getBrowserLang'* bug ([#138](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/138)) ([4a5d2e7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4a5d2e7))
* **o-form**, **o-table**, **o-datatable**, **o-list**,**o-list-picker**,**o-combo**: fixing to show server messages in the client when the requested action fails in the components bug ([#59](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/59)) ([bceae37](https://github.com/OntimizeWeb/ontimize-web-ngx-datatable/commit/bceae37)) ([6ed6bda](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6ed6bda))
* **o-table**: fixing call *'query-method'* using a different query than the default bug ([#140](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/140)) ([e085e59](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e085e59))
* **o-table**: fixing call *'queryData'* using parent-keys bug ([#143](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/143)) ([7fe79c6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/7fe79c6))
* **oKeyboardListener**: fixing host listener bug ([a6ecc38](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a6ecc38gi))
* **o-date-input**: fixing locale bug ([#145](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/145)) ([657efcb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/657efcb))
* **o-app-layout**: fixing sidenav image bug  ([#127](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/127))

## 2.1.0-rc.1 (2017-11-15)

**NOTE:** if you want to add a issue ([here](https://github.com/OntimizeWeb/ontimize-web-ngx/issues)) please try to follow our new [issue template](https://github.com/OntimizeWeb/ontimize-web-ngx/blob/master/ISSUES_TEMPLATE.md)

### DEPENDENCIES ###
* `ontimize-web-ngx` now depends on `ng2-dragula` as a dependency.

### Features
* **o-list-picker**: adding *'onFocus'* and *'onBlur'* outputs ([afdd027](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/afdd027))
* **o-date-input**:  adding *'onChange'*, *'onFocus'* and *'onBlur'* outputs ([ba802aa](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ba802aa))
* **oKeyboardListener**: creating directive *'oKeyboardListener'* having *'keyboardKeys'* input and *'onKeysPressed'* event output ([b410584](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b410584))
* **o-form**: addding the feature of undo form inner components changes stored in the form cache. The *'undo-button'* (default=true) input controls the existence of a undo button in form toolbar. It also works with *'ctrl+z'* ([d026ae7](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d026ae7))
* **o-table**:
  * adding '*row-height*' input (small|medium|large) ([59cd9a2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/59cd9a2))
  * adding predefined renderers *'o-table-renderer-integer'* ([628aacf](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/628aacf)), *'o-table-renderer-real'* ([12477e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/12477e)), *'o-table-renderer-currency'* ([cfc1889](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/cfc1889)), *'o-table-renderer-date'* ([b978c45](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/b978c45)),*'o-table-renderer-boolean'* ([17da1e5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/17da1e5))  ([258b2b0d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/258b2b0d)),*'o-table-renderer-image'* ([17da1e5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/17da1e5))
  * adding '*onClick*' and '*onDoubleClick*' outputs and detail mode navigation ([d68ae72](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d68ae72))
  * adding predefined buttons in the toolbar (add & refresh) and optional buttons (using *o-table-button* selector) ([a0010e2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/a0010e2))
  * adding the capability of selecting visible columns and their order ([d3dd172](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d3dd172c2bc1a3ebb92546449a9d5f461afcc125))
  * adding the capability of multiple selection  ([1c2979b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/1c2979b))
* **o-table-column**:
  * adding *'async-load'* input ([e075e0e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/e075e0e)) ([f077876](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f077876)) ([258b2b0d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/258b2b0d))
  * adding *'width'* input ([c8b1ec2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c8b1ec2))
* **o-form**: undo feature allows to undo blocks of changes (instead of undoing changes characters one by one) ([2438a46](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2438a46))

### BREAKING CHANGES
* **o-moment-pipe**: moment pipe class name has changed from '*oMomentPipe*' to '*OMomentPipe*', this will not affect to pipe use (still using '*oMoment*' selector) ([6ba54de](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/6ba54de))
* **o-currency-pipe**: new currency pipe class name '*oCurrencyPipe*', this selector is '*oCurrency*' and the arguments must extend ICurrencyPipeArguments) ([0a87fe0](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0a87fe0))

### Bug Fixes
* **o-combo, o-list-picker**: Fixing value ensuring bug (comparing 0 value as undefined) ([c6a23f3](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/c6a23f3))

## 2.1.0-rc.0 (2017-11-02)

### Features
* **o-table**: new component o-table, provider new simple table  using angular-material [table](https://material.angular.io/components/table/overview)
This component allows to sort and filter data. ([be6ffcb](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/be6ffcb)) ([8e8d71b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8e8d71b)) ([055a685](https://github.com/OntimizeWeb/ontimize-web-ngx/commit055a685/)) ([522a5d1](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/522a5d1)) ([2a85f19](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/2a85f19)) ([3d3706a](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/3d3706a)) ([5f177d5](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/5f177d5)) ([66072b6](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/66072b6)) ([89fde1d](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/89fde1d)) ([baeefc4](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/baeefc4))

* **o-file-input**: new component. It allows to upload files to a Ontimize-JEE server ([#42](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/42)) ([d77b588](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/d77b588)) ([552e4d9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/552e4d9)) ([ee27960](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/ee27960)) ([f666992](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/f666992))
* **o-form**: new '*editable-detail*' input (default value = '*true*'). When this input is true the default '*detail*' form mode allows the inner components edition ([488f997](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/488f997)).
* **o-form**: new '*keys-sql-types*' input ([76f0e88](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/76f0e88))
* **o-list**: new '*delete-button*' input (default value = '*true*') ([#133](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/133)) ([8185483](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/8185483))
* **o-list**: new '*onInsertButtonClick*' output ([#134](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/134)) ([dd4a0e2](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/dd4a0e2))


### BREAKING CHANGES
* **o-table** and **o-list**: following inputs default values have changed ([0a356c9](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/0a356c9)):
  * '*detail-mode*': changed from '*none*' to '*click*'.
  * '*detail-button-in-row*': changed from '*true*' to '*false*'.
* **OFormDataComponent**: this class now implements '*OnInit*' and '*onDestroy*' to forcing user to implement this methods at form components creation ([4c6c23b](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4c6c23b)).

### Bug Fixes
* **o-form**: fixing bug in keys values ([#132](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/132)) ([4b5fd5e](https://github.com/OntimizeWeb/ontimize-web-ngx/commit/4b5fd5e))


## 2.0.0 (2017-09-26)

### BREAKING CHANGES
* **OntimizeWebModule**: '*ontimize-web-ng2*' is now called '*ontimize-web-ngx*'.

**IMPORTANT**: you must update your imports for changing '*ontimize-web-ng2*' for '*ontimize-web-ngx*'. This includes module and components import and '*ontimize.scss*' reference.

* **Theming**: deleting material design pre-built exported themes. In your '*app.scss*' you wont be able to import anymore the following files:
  * `node_modules/ontimize-web-ng2/ontimize/components/theming/indigo-pink.scss`
  * `node_modules/ontimize-web-ng2/ontimize/components/theming/deeppurple-amber.scss`
  * `node_modules/ontimize-web-ng2/ontimize/components/theming/pink-bluegrey.scss`
  * `node_modules/ontimize-web-ng2/ontimize/components/theming/purple-green.scss`

**Note**: From now on, all information about theming will be available at [ontimize-web-ngx-theming](https://github.com/OntimizeWeb/ontimize-web-ngx-theming)

## 2.0.0-rc.8 (2017-09-25)

### PEER-DEPENDENCY UPDATES ###
* **Updated**:  @ngx-translate/core@8.0.0
* **Updated**:  @angular@4.3.6
* **Updated**:  @angular/cli@1.3.2
* **Updated**:  @angular/material@2.0.0-beta.10
* **Updated**:  @angular/cdk@2.0.0-beta.10
* **Updated**:  @angular/flex-layout@2.0.0-beta.9

### BREAKING CHANGES
* **o-date-input**: date input not longer using jquery-ui datepicker. Now using angular-material [datepicker](https://material.angular.io/components/datepicker/overview)

**IMPORTANT: dont forget to remove a possible jquery-ui datepicker script import in *angular-cli.json*(`node_modules/jquery-ui/ui/widgets/datepicker.js`)

* **o-table**: ontimize web table component ('*o-table*') and all its inner components ('*o-table-column*', cell renderers and cell editors) are not longer available in '*OntimizeWebModule*', you must install '*ontimize-web-ngx-datatable*' to import '*ODataTableModule*' and have the full '*o-table*' component with the following breaking changes:
  * **ODataTableModule**: you must add the import of '*ODataTableModule*' in that modules using the table component (`import { ODataTableModule } from 'ontimize-web-ngx-datatable;'`).
  * **html templates**: Change all '*o-table*' html tags for '*o-datatable*'. This also includes all the inner components ('*o-table-column*' is now '*o-datatable-column*' and so on).
  * **typescript**: Every import of table components references must also change using the new naming. For example  `import { OTableComponent } from 'ontimize-web-ng2';` must be changed to `import { ODataTableComponent } from 'ontimize-web-ngx-datatable';`. This also applies to all table components or interfaces (all '*OTable...*' references must be changed to '*ODataTable...*'.).
  * **styles**: You must import the styles of the '*o-datatable*' component:
    * Module styles:
      `node_modules/ontimize-web-ngx-datatable/styles.scss`
    * Theming styles in your '*app.scss*' file (it must be included after '*o-material-theme*'):
      `@import 'node_modules/ontimize-web-ngx-datatable/o-datatable-theme.scss';`
      `@include o-datatable-theme($theme);`
  * **angular-cli.json**:
    * If you dont install '*ontimize-web-ngx-datatable*' you must delete the following scripts from '*scripts*' property:
      * `../node_modules/jquery/dist/jquery.js`
      *  `../node_modules/colresizable/colResizable-1.6.min.js`
      *  `../node_modules/pdfmake/build/pdfmake.js`
      *  `../node_modules/pdfmake/build/vfs_fonts.js`
    * If you install '*ontimize-web-ngx-datatable*' you must add the following stylesheet to '*styles*' property:
      * `../node_modules/ontimize-web-ngx-datatable/styles.scss`

**Note**: From now on, all information about '*o-datatable*' will be available at [ontimize-web-ngx-datatable](https://github.com/OntimizeWeb/ontimize-web-ngx-datatable)

* **@angular/material**: updating styles and templates for ([@angular/material@2.0.0-beta.10](https://github.com/angular/material2/blob/master/CHANGELOG.md)) breaking changes.
  * Some of the important changes for '*ontimize-web-ng2*':
    * `md-input-container` renamed to `md-form-field`
    * `MdSidenav` has been split into `MdSidenav` and `MdDrawer`. The `MdSidenav`
    * CSS classes have changed from `mat-sidenav-` to `mat-drawer-`
    * All dash-case `@Directive` selectors are deprecated in favor of the camelCase equivalent.

* **@angular/flex-layout**: updating styles and templates for ([@angular/flex-layout@2.0.0-beta.9](https://github.com/angular/flex-layout/blob/master/CHANGELOG.md)) breaking changes.
* **deleted directives**: '*DisabledComponentDirective (o-disabled)*' and '*FormComponentDirective*' are no longer available (or needed).

### Features
* **ontimize-web-ng2**: '*OntimizeWebModule*' is now AoT compatible.
* **o-form**: adding '*layout-direction*' input ([#114](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/114)) ([afb25e7](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/afb25e7))
* **o-list-picker**, **o-combo**: adding '*value-column-type*' attribute ([#115](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/115)) ([56b7db3](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/56b7db3))

**IMPORTANT: '*value-column-type*' attribute is set to '*int*' by default, so the '*value-column*' will be *always* parsed to int.

* **o-table-cell-renderer-string**: adding '*translate*' input ([#118](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/118)) ([f9da979](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/f9da979))
* **o-table-cell-editor**: adding '*onFocus*', '*onBlur*' and '*onSubmit*' outputs to all cell editor components ([#120](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/120)) ([a1ee4e2](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/a1ee4e2))
* **o-date-input**: with new angular-material datepicker is possible to do a time selection setting component 'format' attribute that shows time (see [momentjs](https://momentjs.com/docs/#/displaying/format/) docs) and editing the input ([#68](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/68))
* **o-table** : adding '*onRowSelected*', '*onRowDeselected*', '*onRowDeleted*', '*onDoubleClick*', '*onTableDataLoaded*' and '*onPaginatedTableDataLoaded*' outputs ([#123](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/123)) ([b5aabb2](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/b5aabb2))


### Bug Fixes
* **Exports**: exporting content from '*util/async*', '*util/base64*' and '*util/events*'.
* **inputs**: edition mode bug fixed ([#112](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/112)) ([f19eba7](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/f19eba7))
* **o-table**: column header ordering icon state bug fixed. ([#116](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/116)) ([589f3a9](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/589f3a9))
* **o-table and cell renderers**: fixing ordering bugs ([#116](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/116)) ([589f3a9](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/589f3a9))
* **NumberService**: formatting bugs fixed. ([#116](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/116)) ([#117](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/117)) ([589f3a9](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/589f3a9))
* **o-table-cell-editor-combo**, **o-table-cell-renderer-service**: fixing service calls bugs ([#119](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/119)) ([eafff5c](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/eafff5c))
* **o-combo**: fixing value setting bugs ([#121](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/121)) ([a8a0eb2](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/a8a0eb2))
* **Template components**:
  * Fixing bugs in render image base64 and checkbox style in IE  ([2c13c29](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/2c13c2))
  * Updating icons in components with attribute mdSuffix ([6567e3](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/6567e3)
  * Fixing bugs of flex-layout in IE ([6567e3](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/6567e3)
* **OntimizeEE service**: logout bug fixed ([#124](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/124)) ([c341fc7](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/c341fc7))


## 2.0.0-rc.7 (2017-08-11)

### PEER-DEPENDENCY UPDATES ###
* **Updated**:  @ngx-translate/core@7.1.0
* **Updated**:  @ngx-translate/http-loader@1.0.2
* **Updated**:  @angular@4.3.3
* **Updated**:  @angular/cli@1.2.7
* **Updated**:  @angular/material@2.0.0-beta.8
* **Added**:    @angular/cdk@2.0.0-beta.8

### BREAKING CHANGES
* **o-form**: '*Mode*' enum is no longer available. Using static '*OFormComponent.Mode()*' method instead ([#103](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/103)) ([bcfc61d](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/bcfc61d))

### Features
* **o-form**: Adding '*onFormModeChange*' output ([#105](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/105)) ([721d570](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/721d570))
* **OTranslate**: Updating translate service according to '*ngx-translate*' version and adding testing methods on language change ([#109](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/109)) ([e37b0d8](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/e37b0d8))
* **o-form**: Adding '*setQueryMode*', '*setInsertMode*', '*setUpdateMode*', '*setInitialMode*' state checking methods.

### Bug Fixes
* **o-list**: Fixing bugs in list and inner renderers.
* **o-form**: Fixing bugs when inner component '*attr*' is undefined ([#107](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/107)) ([ce6bc93](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/ce6bc93))
* **o-list**: Filtering '*static-data*' bugs fixed ([#90](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/90)) ([6e58311](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/6e58311))
* **Form components**: Updating form data cache when changing inner components data with '*setValue*' method ([#80](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/80)) ([c92b1b8](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/c92b1b8))

## 2.0.0-rc.6 (2017-07-17)

### PEER-DEPENDENCY UPDATES ###
* **Updated**:  @angular/cli@^1.2.1

### Bug Fixes
* **OComponent**: fixing bugs in '*OComponent*' decorator.
* **providers**: fixing language initialization bugs.

## 2.0.0-rc.5 (2017-07-10)

### DEPENDENCY UPDATES ###
* **Added**:  colresizable@1.6.0
* **Added**:  datatables.net@^1.10.12
* **Added**:  datatables.net-buttons@^1.2.1
* **Added**:  datatables.net-colreorder@^1.3.2
* **Added**:  datatables.net-select@^1.2.0
* **Added**:  jquery@^3.0.0
* **Added**:  jquery-ui@^1.12.0
* **Added**:  pdfmake@^0.1.18
* **Added**:  moment@2.18.1

### PEER-DEPENDENCY UPDATES ###

* **Added**:    @angular/flex-layout@2.0.0-beta.8
* **Updated**:  @angular/material@2.0.0-beta.7
* **Updated**:  @angular@4.2.4
* **Updated**:  rxjs@^5.4.2
* **Updated**:  zone.js@^0.8.12,
* **Updated**:  reflect-metadata@0.1.10,
* **Updated**:  typescript@2.3.4
* **Removed**:  colresizable@1.6.0
* **Removed**:  datatables.net@^1.10.12
* **Removed**:  datatables.net-buttons@^1.2.1
* **Removed**:  datatables.net-colreorder@^1.3.2
* **Removed**:  datatables.net-select@^1.2.0
* **Removed**:  jquery@^3.0.0
* **Removed**:  jquery-ui@^1.12.0
* **Removed**:  pdfmake@^0.1.18
* **Removed**:  moment@2.18.1

### BREAKING CHANGES
* **FlexLayoutModule**: ([#34](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/34)) ([337143c](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/337143c)) adding angular '*FlexLayoutModule*'. This change makes necessary to change the following alignment attributes (only its name):
```javascript
  layout        ->  fxLayout
  layout-align  ->  fxLayoutAlign
  layout-fill   ->  fxFill
  flex          ->  fxFlex
```
**Note: '*layout-align*' input in '*o-row*' and '*o-column*' remains unchanged (it makes flex layout module update internally).

### Features
* **OValidators**: exporting '*OValidators*' class.
* **OServiceComponent**: adding '*getDataArray*' method ('*o-list*' and '*o-table*').
* **o-form**: adding '*getRequiredComponents*' method ([#76](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/76)) ([568abf6](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/568abf6))

### Bug Fixes
* **o-table**: bug in table reinitialization ([#101](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/101)) ([4b94bf3](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/4b94bf3))
* **OFormDataComponent**: bug when setting data ([#77](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/77)) ([11fb596](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/11fb596))
* **o-form**: bug when setting data ([#82](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/82)) ([b2bad20](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/b2bad20))

## 2.0.0-rc.4 (2017-06-23)

### Bug Fixes
* **o-table**: pagination bugs fixed.
* **o-app-header**: fixing flags icons bugs.

## 2.0.0-rc.3 (2017-06-22)

### Features
* **o-list-picker**: adding '*dialog-width*' and '*dialog-height*' inputs.
* **o-list-picker**: adding internal '*o-list-picker-theme*'
* **OTranslateService**: adding '*setAppLang*' method for app language initialization (before this point it was made with '*use*' method).
* **o-table-cell-renderer-boolean**: adding '*data-type*' input ([#97](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/97)) ([1fceee9](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/1fceee9))

### Bug Fixes
* **o-list-picker**: fixing styling bugs.
* **o-list**: listening to '*static-data*' changes.
* **o-table**: fixing general bugs ('*reloadData*', '*remove*' and footer text and buttons).
* **OTranslateService**: bugs in '*use*' method fixed.


## 2.0.0-rc.2 (2017-06-20)

### Features
* **LoginService**: adding '*logoutAndRedirect*' and '*logoutWithConfirmationAndRedirect*' methods.
* **Providers**: adding '*AppMenuService*' for standard menu definition, '*OUserInfoService*' for basic user info storage and  '*OModulesInfoService*' for modules communication.
* **Components**: adding '*o-user-info*', '*o-app-header*', '*o-app-sidenav*', '*o-app-sidenav-menu-group*', '*o-app-sidenav-menu-item*' and '*o-app-sidenav-image*' components.
* **Layouts**: adding standard app layout ('*o-app-layout*') component definition.
* **Config**: adding new configurable properties to app general '*Config*' object: '*applicationLocales*' (available in '*app-header*') and '*appMenuConfiguration*'.
* **o-table-column**: adding '*class*' input.
* **o-list-item-avatar**: adding '*avatar-type*' and '*empty-avatar*' inputs.

### PEER-DEPENDENCY UPDATES ###
* **Updated**:   @angular/material@2.0.0-beta.6
* **Updated**:   @ngx-translate/core@7.0.0
* **Updated**:   @ngx-translate/http-loader@0.1.0
* **Updated**:   moment@2.18.1

### BREAKING CHANGES
* **OComponent**: Changing '*OComponent*' components base class for '*OBaseComponent*'.

### Bug Fixes
* **OTranslateService**: translate service bugs at first app load ([#91](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/91)) ([82edcd9](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/82edcd9)) ([b79d1fd](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/b79d1fd))
* **o-list**: listening to '*static-data*' changes ([#89](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/89)) ([b267c51](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/b267c51))


## 2.0.0-rc.1 (2017-06-06)

### BREAKING CHANGES
* **OntimizeWebModule**: Removing '*forRoot*' method.
* **Providers**: Removing declaration of providers done in '*OntimizeWebModule.forRoot*' method. Now exporting '*ONTIMIZE_PROVIDERS*' array containig all default module providers. Also exporting '*APP_CONFIG*' provider. Example of framework providers use:
* **Modules**: Exporting '*ONTIMIZE_MODULES*' array of common modules that should be imported in app module.

```javascript
[...]
import {
  APP_CONFIG,
  ONTIMIZE_PROVIDERS,
  OntimizeWebModule
} from 'ontimize-web-ng2';

import { CONFIG } from './app.config';

[...]

@NgModule({
  imports: [
    [...]
    ONTIMIZE_MODULES,
    OntimizeWebModule,
    [...]
  ],
  [...]
  providers: [
   { provide: APP_CONFIG , useValue: CONFIG },
   ...ONTIMIZE_PROVIDERS
   [...]
  ],
  [...]
})
[...]
```

## 2.0.0-rc.0 (2017-05-30)

### Features
* **Module**: Defining framework as a ngModule ('*OntimizeWebModule*') that includes all components, directives and providers.
* **Styles**: Adding pre-built themes '*deeppurple-amber*', '*indigo-pink*', '*pink-bluegrey*' and '*purple-green*' loaded in '*$theme*' var.
  Example of theme import: '*@import 'node_modules/ontimize-web-ng2/ontimize/components/theming/indigo-pink.scss';*'
* **entryComponents**: Including '*ODialogComponent*' in '*OntimizeWebModule*'. User will no longer need to include '*ODialogComponent*' on its module '*entryComponents*'.
* **OServiceComponent**: exporting '*OServiceComponent*' class from which '*o-table*' and '*o-list*' extends ([#83](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/83))
* **o-table**: adding '*onClick*' output ([#84](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/84)) ([c9966a0](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/c9966a0))


### PEER-DEPENDENCY UPDATES ###
* **Updated**:   @angular/material@2.0.0-beta.5
* **Updated**:   @angular@4.1.2
* **Updated**:   @angular/router@4.1.2
* **Updated**:   zone.js@0.8.10
* **Added**:     @angular/animations@4.1.2
* **Added**:     @angular/compiler-cli@4.1.2
* **Added**:     @angular/cli@1.0.6
* **Added**:     @angular/platform-server@4.1.2
* **Added**:     @ngx-translate/core@6.0.1
* **Added**:     @ngx-translate/http-loader@0.0.3
* **Added**:     typescript@2.2.0
* **Removed**:   ng2-translate@5.0.0
* **Removed**:   systemjs@0.19.38

### BREAKING CHANGES
* **Styles**: Updating styles for ([@angular/material@2.0.0-beta.5](https://github.com/angular/material2/blob/master/CHANGELOG.md))
* **Directives**: Removing '*ONTIMIZE_DIRECTIVES*' export. User will no longer need to import this declarations on its module. This directives are now included in '*OSharedModule*' that is also included in '*OntimizeWebModule*'.
* **Modules**: Removing '*ONTIMIZE_MODULES*' export. This modules are now included in '*OntimizeWebModule*'. User will no longer need to import this modules on its module.
* **Providers**: Removing '*ontimizeProviders*' export. User will no longer need to call this function on its module. Declaration of providers is now done with '*OntimizeWebModule.forRoot({ config: CONFIG })*' module import.

### Bug Fixes
* **o-integer-input**: setting value bug ([#88](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/88)) ([167af16](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/167af16))
* **o-table**, **o-list**: empty collection when error occurs ([#93](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/93)) ([4815e6b](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/4815e6b))

## 1.2.3  (2017-03-31)
### Bug Fixes
* **o-form**, **o-table**, **o-list**: fixing '*reinitialize*' serious bug.
* **o-form**: Empty form fields value bug fixed. Updating '*getAttributesValuesToUpdate*' method.


## 1.2.2  (2017-03-31)

### Features
* **o-form**, **o-table**, **o-list**: adding '*reinitialize*' method ([#71](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/71)) ([d8af657](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/d8af657))
* **interfaces**: adding '*OFormInitializationOptions*', '*OTableInitializationOptions*' and '*OListInitializationOptions*' interfaces that must implement the arguments in '*reinitialize*' method ([#71](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/71)) ([d8af657](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/d8af657))

### BREAKING CHANGES
* **o-form**: Changing '*getAttributesToQuery*', '*getAttributesValuesToUpdate*', '*getAttributesValuesToInsert*' and '*getAttributesSQLTypes*' methods visibility to public.
* **o-form**: Changing '*onFormInitStream*' and '*onUrlParamChangedStream*' emmiters visibility to public.
* **o-form**: Changing '*urlParams*' property visibility to public.

### Bug Fixes
* **o-table**: Rendering empty table when result data is empty ([#70](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/70)) ([34ff7a7](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/34ff7a7))
* **o-list**: Rendering empty list when result data is empty ([#72](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/72)) ([74047bd](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/74047bd))
* **o-form**: Empty form fields value bug fixed ([#73](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/73)) ([741f609](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/741f609))

## 1.2.1 (2017-03-27)

### Features
* **o-form**: Adding attribute '*layout-fill*'.
* **o-form**: Adding attribute '*stay-in-record-after-edit*' ([#65](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/65)) ([600437f](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/600437f))
* **o-table**: updating '*static-data*' when '*insert-table*' is true([#64](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/64)) ([c98709c](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/c98709c))
* **o-form**: Adding '*isInQueryMode*', '*isInInsertMode*', '*isInUpdateMode*', '*isInInitialMode*' state checking methods.
* **o-form**: Adding support for inner '*o-dynamic-form*' component.

### Bug Fixes
* **o-table**: Using parent-keys (inside md-tab) ([#62](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/62)) ([5eb088d](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/5eb088d))
* **o-form**: Updating styles for adapting to container height.
* **o-table editors**: Fixing variable bugs.
* **o-table**: Fixing input '*static-data*' update ([#63](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/63)) ([c98709c](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/c98709c))

## 1.2.0 (2017-03-16)

### Features
* **o-list**: adding remote pagination ([#40](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/40)) ([8fbbb73](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/8fbbb73))
* **o-list**: adding *'detail-mode'* attribute for choosing which action (*'click'*, *'dblclick'* or *'none'*) will navigate to detail form.
* **o-list**: adding *'recursive-detail'*, *'detail-form-route'*, *'detail-button-in-row'*, *'detail-button-in-row-icon'* attributes for managing detail mode access.
* **o-list**: adding *'recursive-edit'*, *'edit-form-route'*, *'edit-button-in-row'*, *'edit-button-in-row-icon'* attributes for managing edition mode access.
* **o-list-item**: updating item rendering for allowing to add detail or/and edit button.
* **o-list-item.directive**: adding dblclick event handler.
* **o-list**: adding default item for empty list.
* **input components**: new parameter *'tooltip'* for specifying tip display on input components.
* **o-list**: adding *'selectable'* attribute ([#41](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/41)) ([719042c](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/719042c))
* **o-list-item**: updating item rendering for allowing to add a checkbox for selectable state.
* **local-storage.service**: adding service for storing components state in navigator local storage.
* **Interfaces**: adding *'ILocalStorageComponent'* for components using *'local-storage.service'*.
* **o-list**: adding *'delete-method'* attribute and delete button when list is selectable.
* **o-list**: adding *'insert-button'* and *'dense'* attributes.
* **o-list**: adding *'row-height'* attribute.
* **o-list**: adding list item predefined renderers *'o-list-item-avatar'*, *'o-list-item-text'*, *'o-list-item-card'*, *'o-list-item-card-image'* ([#25](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/25)) ([9b559a3](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/9b559a3))
* **o-table**: adding *'pagination-controls'* attribute ([#44](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/44)) ([b69f69a](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/b69f69a))
* **o-table-column**: adding *'width'* attribute ([#48](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/48)) ([7ee86dd](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/7ee86dd))
* **o-table-cell-renderer-action**: adding *'onClick'* output ([#54](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/54)) ([7fc0ded](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/7fc0ded))
* **o-table-cell-renderer-image**: adding *'onClick'* output.
* **o-table-cell-renderer-action**: adding default width if *'render-type'* is *'icon'* ([#53](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/53)) ([2bedc7e](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/2bedc7e))
* **service components**: adding *'service-type'* attribute to configurable service components for setting a custom service.
* **o-table-cell-renderer-action**: adding *'action-title'* attribute ([#58](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/58)) ([c9fc19a](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/c9fc19a))
* **input components**: adding *'onFocus'* and *'onBlur'* outputs ([#56](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/56)) ([978fdaf](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/978fdaf)).
* **o-table**: adding *'selectRowsByData'* and *'setSelectAllCheckboxValue'* methods.
* **configuration** : adding *'startSessionPath'* property.
* **o-form** : adding *'query-method'*, *'delete-method'*, *'update-method'* and *'insert-method'* attributes.
* **o-table-column** : adding *'getRowData'* method.
* **o-table** : adding *'getRowDataFromColumn'* method.

### PEER-DEPENDENCY UPDATES ###
* **Updated**:   @angular/material@2.0.0-beta.1
* **Updated**:   @angular@2.4.2
* **Updated**:   @angular/router@3.4.2
* **Updated**:   rxjs@5.0.1
* **Updated**:   zone.js@0.7.4
* **Updated**:   moment@2.17.1
* **Updated**:   ng2-translate@5.0.0

### BREAKING CHANGES
* **Interfaces**: The interface *'IFormComponent'* was renamded to *'IComponent'*.
* **Components**: Several components have changed its constructor.
* **o-selectable-list**: Deleted component (use *'selectable'* attribute in o-list instead).
* **o-md-selectable-list-item**: Deleted directive (use *'selectable'* attribute in o-list instead).
* **o-selectable-list-item**: Deleted component (use *'selectable'* attribute in o-list instead).
* **o-list**: *'onReload'* method changed (marked as deprecated) for *'reloadData'*.
* **o-table**: *'onReload'* method changed (marked as deprecated) for *'reloadData'*.
* **o-table**: *'data'* attribute changed for *'static-data'*.
* **o-table-button**: *'click'* output changed for *'onClick'*.
* **o-table-option**: *'click'* output changed for *'onClick'*.

### Bug Fixes
* **o-html-input**: Fixing component bugs ([#32](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/32)) ([3d2d121](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/3d2d121))
* **o-table**: Fixing options documents generation bugs.
* **o-table-column**: Fixing bugs in width attribute ([#53](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/53)) ([2bedc7e](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/2bedc7e))
* **o-table**: fixing selection bugs ([#51](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/51)) ([d617194](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/d617194))

* **o-form**: Fixing routing bugs.

## 1.1.1 (2017-01-11)

### Features
* **o-table**: adding remote pagination ([#22](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/22)) ([6593db8](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/6593db8))
* **o-table-option**: adding icon position parameter ([1c65a80](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/1c65a80))
* **ontimize.service**: adding advancedQuery method.
* **o-list-picker**: adding new parameter (static-data) ([1d0f2cc](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/1d0f2cc))

### Bug Fixes
* **minor bugs**: Fixing minor bugs in components.

## 1.1.0 (2016-11-24)

### Features
* **angular2:** update to official version 2.1.2
* **angular/material:** v2.0.0-alpha.10 ([#1](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/1))
* **container components:** New container components: *'o-row'* and *'o-column'*. ([c055f59](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/c055f59))
* **o-list:** enhancements on *'o-list'* component ([8fe285a](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/8fe285a))
* **creating pipes**: adding *'o-integer.pipe'* and *'o-real.pipe'* to *'o-integer-input'*, *'o-real-input'*, *'o-currency-input'* and *'o-percent-input'* ([#23](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/23)) ([cc74967](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/cc74967))

### PEER-DEPENDENCY UPDATES ###
* **Removed**: angular2-material@v2.0.0-alpha.8-2
* **Added**:   angular/material@v2.0.0-alpha.10

### BREAKING CHANGES
* **tabs components:** see new definition mode ([2.0.0-alpha.10 mithril-hoverboard](https://github.com/angular/material2/blob/master/CHANGELOG.md#breaking-changes))
* **o-table:** show-header-buttons-text attribute changed to show-table-buttons-text ([fc96884](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/fc96884))
* **o-table-button:** text attribute changed to label ([fc96884](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/fc96884))
* **o-table-option:** text attribute changed to label ([fc96884](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/fc96884))

### Bug Fixes
* **i18n:** Fixing core translations. ([ecb38ca](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/ecb38ca)) ([796f613](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/796f613))
* **o-form:** Fixing minor bugs. ([ecb38ca](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/ecb38ca))
* **disable state:** Fixing errors when setting *'disabled'* state on input components. ([bd04120](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/bd04120))
* **o-image:** Fixing errors ([2c12065](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/2c12065))


## 1.0.2 (2016-11-07)

### Bug Fixes
* **i18n:** Fixing configuration path for i18n files. ([47aaeff](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/47aaeff))
* **Table:** Fixing columns width calculation ([f19e19e](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/f19e19e))
* **Table:** Fixing columns visibility options ([f19e19e](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/f19e19e))
* **Table:** Fixing columns definition ([f19e19e](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/f19e19e))
* **Table:** Fixing form reference bug ([f19e19e](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/f19e19e))

## 1.0.1 (2016-11-03)

### Features
* **o-table-cell-renderer-action:** Allowing to set edition type using *'editionMode'* (inline or not)
* **Table:** Set parent-key values on detail form ([#9](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/9)) ([7967481](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/7967481))
* **Table:** Material style ([#4](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/4))
* **Table:** Customizing options: rows height, options, buttons and header visibility.
* **Form:** Change styling of form buttons panel ([#18](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/18)) ([5ebe4ba](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/5ebe4ba))
* **Form:** Adding custom buttons to form buttons panel ([#19](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/19)) ([6cf8f37](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/6cf8f37))
* **Menu:** Implementing *'locale-item'* on *'o-side-menu'* ([#21](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/21)) ([82166a5](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/82166a5))

### Bug Fixes
* **Table:**  Configuration parameter for navigate detail mode ([#3](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/3)) ([cb9821d](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/cb9821d))
* **Menu:** "o-bar-menu" is not hidden when navigating ([#16](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/16)) ([9e38304](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/9e38304))
* **Menu:** "o-bar-menu" responsive menu icon ([#17](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/17)) ([9e38304](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/9e38304))
* **Currency-input:** allowing negative values ([04c53ab](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/04c53ab))


## 1.0.0-rc.1 (2016-10-21)

### Features

* **Components:** it is no longer necessary to set *'data'* attribute parameter on form data components, the form will set values automatically.
* Example:
  * Before: `<o-text-input attr="NAME" flex  [data]="oForm.getDataValue('NAME')"></o-text-input>`
  * After: `<o-text-input attr="NAME" flex  ></o-text-input>`
* **Components:** new parameter *'automatic-binding'* for specifying custom data value on form data components.
* Example:
  `<o-text-input attr="NAME" flex automatic-binding="yes" [data]="myCustomFn()" ></o-text-input>`

### Bug Fixes

* **Form:** refresh does not work from all tabs  ([#10](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/10)) ([811e642](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/811e642))
* **HTMLInput:** component is editable in a detial form  ([#11](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/11)) ([65bdcb8](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/65bdcb8))
* **Combo:** selected value is lost when move between tabs  ([#13](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/13)) ([b6b7151](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/b6b7151))
* **Styling:** validation errors styling fixings  ([#14](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/14)) ([fe1e144](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/fe1e144))
* **BarMenu:** tooltip translation  ([#15](https://github.com/OntimizeWeb/ontimize-web-ng2/issues/15)) ([1f5dea6](https://github.com/OntimizeWeb/ontimize-web-ng2/commit/1f5dea6))

## 1.0.0-rc.0 (2016-09-30)

### Features
* **angular2:** update to official version 2.0.0
* **angular2 router:** update to 3.0.0-rc.2.
* **angular2 forms:** update to 2.0.0.
* **angular2-material:** update to v2.0.0-alpha.8-2.
* **services**: services of data components now must implement IDataService interface. (see Breaking changes)
* **services**: services configuration parameters (SERVICE_CONF) now is easier to configure.

### PEER-DEPENDENCY UPDATES ###

* **Updated**: zone.js@0.6.23
* **Updated**: rxjs@5.0.0-beta.12
* **Updated**: systemjs@0.19.38
* **Updated**: ng2-translate@2.5.0
* **Removed**: es6-module-loader@0.17.11
* **Removed**: es6-promise@3.2.1
* **Removed**: es6-shim@0.35.1
* **Added**:   core-js@2.4.1


### BREAKING CHANGES

* **configuration** application configuration parameters (app.config) perform camelCase standard.
* **services** IDataService interface change the *'entity'* argument position in CRUD methods (query, insert, delete, update).
  Now it is not always necessary to pass *'entity'* argument, simply configure it once in service.
* Example:
  * Before: `query('ECustomers', filter, columns)`
  * After: `query(filter, columns, 'ECustomers')`



## 0.0.4 (2016-08-24)

### Features

* **angular2:** update to release candidate 5.
* **angular2 router:** update to 3.0.0-rc.1.
* **angular2 forms:** update to 0.3.0.
* **angular2-material:** update to v2.0.0-alpha.7-3.


## 0.0.3 (2016-08-02)

### Features

* **angular2:** update to release candidate 4.
* **angular2 router:** update to 3.0.0-beta.2.
* **angular2-material:** update to v2.0.0-alpha.6.


## 0.0.2 (2016-04-08)

### Features

* **angular2:** update to beta 13 (adapt code to version changes).


## 0.0.1 (2016-04-06)

### Features

* **build:** first commit

