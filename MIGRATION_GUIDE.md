# Consumer migration guide — Ontimize Web NGX 18

> Last updated: 2026-12-23

This guide covers the steps required to migrate a consumer project from **ontimize-web-ngx 15** (Angular 15) to **ontimize-web-ngx 18** (Angular 18).

---

## 1. Prerequisites

| Tool | Minimum version |
|---|---|
| Node.js | 20.x |
| Angular CLI | 18.x |
| TypeScript | 5.4+ |

```bash
node --version   # >= 20.0.0
ng version       # Angular CLI: 18.x
```

---

## 2. Update dependencies

### 2.1 Update Angular and core dependencies

```bash
ng update @angular/core@18 @angular/cli@18 @angular/material@18 @angular/cdk@18
```

### 2.2 Update ontimize-web-ngx

```bash
npm install ontimize-web-ngx@18
```

The framework declares `@angular/material-luxon-adapter` as a **peerDependency** (Luxon is the new default date engine, see section 20). If you install with `--legacy-peer-deps`, peer dependencies are **not installed automatically** — add it to the `dependencies` of your `package.json`:

```bash
npm install @angular/material-luxon-adapter@^18.2.0
```

Without it the build fails with `TS2307: Cannot find module '@angular/material-luxon-adapter'`. `luxon` and `moment` need no action: they are direct `dependencies` of the package and are installed automatically.

### 2.3 Remove @angular/flex-layout / @ngbracket/ngx-layout

If your project uses `FlexLayoutModule` or `@ngbracket/ngx-layout`, uninstall it:

```bash
npm uninstall @angular/flex-layout @ngbracket/ngx-layout
```

Replace the template attributes:

| Before | After |
|---|---|
| `fxLayout="row"` | `class="o-flex-row"` |
| `fxLayout="column"` | `class="o-flex-column"` |
| `fxLayoutAlign="start center"` | `class="o-layout-align-start-center"` |
| `fxFlex` | `class="o-flex"` |
| `fxFlex="grow"` | `class="o-flex-grow"` |
| `fxLayoutGap="8px"` | `style="gap: 8px"` |
| `fxFill` / `fxFlexFill` | `class="o-flex-fill"` |

#### Percentage size classes — row vs column

The classes `o-flex-50`, `o-flex-20`, `o-flex-80`, `o-flex-45`, `o-flex-100` use `max-width` and are designed for children of a **row** container. If the parent is `o-flex-column` (flex-direction: column), use the `o-flex-col-*` variants, which use `max-height` instead:

| `fxFlex` in **row** parent | `fxFlex` in **column** parent |
|---|---|
| `o-flex-20` | `o-flex-col-20` |
| `o-flex-45` | `o-flex-col-45` |
| `o-flex-50` | `o-flex-col-50` |
| `o-flex-80` | `o-flex-col-80` |
| `o-flex-100` | `o-flex-col-100` |

Ontimize Web NGX 18 ships the equivalent utility CSS classes in `flex-layout.scss` (imported automatically by the theme).

---

## 3. Theming — migrate to `ontimize-style` (Material 3)

### 3.1 Update the styles import in `styles.scss`

**Before (Angular 15):**
```scss
@use 'ontimize-web-ngx/theming/ontimize-style' as ontimize-style;
// or:
@use 'ontimize-web-ngx/theming/ontimize-style-v8' as ontimize-style;
```

**After (Angular 18, native Material 3):**
```scss
@use 'ontimize-web-ngx/theming/ontimize-style' as ontimize-style;
@use '@angular/material' as mat;

// Predefined Material 3 palette
$theme: ontimize-style.o-mat-light-theme((
  primary:  mat.$azure-palette,
  tertiary: mat.$blue-palette,    // optional
));

$dark-theme: ontimize-style.o-mat-dark-theme((
  primary: mat.$azure-palette,
));

@include ontimize-style.ontimize-theme-styles($theme);

.o-dark {
  @include ontimize-style.ontimize-theme-all-component-color($dark-theme);
}
```

#### How to create a Material 3 palette

`primary` and `tertiary` must be **Material 3 palettes** (Sass maps with tones `0..100`). There are three ways to get one:

**1. Predefined Angular Material palette** (the fastest)

Angular Material 18 ships 12 ready-to-use palettes:

| Palette | Approximate base hue |
|---|---|
| `mat.$red-palette` | red |
| `mat.$green-palette` | green |
| `mat.$blue-palette` | blue |
| `mat.$yellow-palette` | yellow |
| `mat.$cyan-palette` | cyan |
| `mat.$magenta-palette` | magenta |
| `mat.$orange-palette` | orange |
| `mat.$chartreuse-palette` | chartreuse |
| `mat.$spring-green-palette` | spring green |
| `mat.$azure-palette` | azure blue |
| `mat.$violet-palette` | violet |
| `mat.$rose-palette` | rose |

```scss
@use '@angular/material' as mat;

$theme: ontimize-style.o-mat-light-theme((
  primary: mat.$azure-palette,
));
```

**2. CLI-generated custom palette** (recommended for corporate branding)

If your brand colour does not match any predefined palette, use the official Angular Material schematic, which generates the full M3 palette from a HEX seed colour:

```bash
ng generate @angular/material:m3-theme
```

The schematic prompts you for:
- **Primary color** (HEX, e.g. `#1464a5`)
- **Secondary / tertiary / neutral / neutral-variant / error** (optional — derived from the primary when omitted)
- **Output path** (where to save the file, e.g. `src/_my-theme.scss`)

> ⚠️ **Adapt the schematic output to the Ontimize factory**
>
> The schematic emits a file meant for the native `mat.define-theme()`, which is **NOT directly compatible** with `o-mat-light-theme`. The schematic output usually looks like this:
>
> ```scss
> // GENERATED BY THE SCHEMATIC — do not use as is
> $theme: mat.define-theme((
>   color: (
>     theme-type: light,
>     primary: $_primary,
>     tertiary: $_tertiary,
>   ),
> ));
> ```
>
> To use it with `o-mat-light-theme` / `o-mat-dark-theme`:
>
> 1. **Keep** the palette definitions (`$_palettes`, `$_primary`, `$_tertiary` with their `map.merge`).
> 2. **Rewrite** the last lines so that only `primary` and `tertiary` are passed at the root of the config (no `color:` wrapper, no `theme-type:`):
>
> ```scss
> // VERSION ADAPTED TO ONTIMIZE
> $theme: ontimize-style.o-mat-light-theme((
>   primary:  $_primary,
>   tertiary: $_tertiary,
> ));
>
> $dark-theme: ontimize-style.o-mat-dark-theme((
>   primary:  $_primary,
>   tertiary: $_tertiary,
> ));
> ```
>
> The `theme-type` is set by the function itself (`o-mat-light-theme` → light, `o-mat-dark-theme` → dark), so you do not need to pass it.

> The schematic uses HCT (Hue/Chroma/Tone), the official Material 3 colour system — tones are derived in a perceptually uniform way, not by linear interpolation of the seed colour.

**3. Inline palette in SCSS** (advanced)

If you prefer not to add another file, copy the CLI-generated palette straight into your theme. An M3 palette has this structure (the values are the ones the CLI emits for `#1464a5`):

```scss
$primary: (
  0:   #000000,
  10:  #001d36,
  20:  #003259,
  25:  #003d6b,
  30:  #00497d,
  35:  #005591,
  40:  #0d61a2,
  50:  #367abd,
  60:  #5494d8,
  70:  #70aff5,
  80:  #9fcaff,
  90:  #d1e4ff,
  95:  #eaf1ff,
  98:  #f8f9ff,
  99:  #fdfcff,
  100: #ffffff,
);

$theme: ontimize-style.o-mat-light-theme((
  primary: $primary,
));
```

M3 tones are **different** from the M2 scales (`50..900`). Some key points:
- `40` ≈ mid tone (equivalent to the M2 `500` for the main colour)
- `90` ≈ light tone (`primary-container` is derived from it in light themes)
- `10`/`20` ≈ dark tones (`on-primary-container` in light themes, background in dark themes)

> Do not try to build the palette by hand: Material's HCT algorithm is complex. Use the CLI or copy its output.

> ⚠️ **Breaking change**: the factory signature changes from v15: from M2 palettes (`mat.define-palette`) and positional parameters to a configuration map with Material 3 palettes. See section [Migrating the theme to native Material 3](#12-migrating-the-theme-to-native-material-3).

> **Note**: `ontimize-style-v8` no longer exists. Always import `ontimize-web-ngx/theming/ontimize-style`.

> **Noto Sans font**: `ontimize-style.scss` already imports `fonts/noto.scss`
> internally. Consumers do not need to add
> `@use 'ontimize-web-ngx/theming/fonts/noto'` to their own `styles.scss`.

### 3.2 Factory options: typography and density

`o-mat-light-theme` and `o-mat-dark-theme` accept a Material 3 configuration map:

```scss
$theme: ontimize-style.o-mat-light-theme((
  primary:    mat.$azure-palette,             // predefined or custom M3 palette (CLI: ng generate @angular/material:m3-theme)
  tertiary:   mat.$blue-palette,              // optional — Material derives it from the primary when omitted
  typography: my-typography.$typography,      // optional — flat format: see below
  density:    -4,                             // optional — 0 | -1 | -2 | -3 | -4 | -5 (default -2)
));
```

The `oxygen` theme shipped with the framework uses `$density: -4` by default
(compact look). Pass a different value for a roomier or more compact layout.

> **Button height**: buttons are 40 px high at scale 0 (Material default) and 32 px at scales −1 to −5 (set by Ontimize). If you need a different value in a given scope, override the token directly:
>
> ```scss
> html { --mdc-filled-button-container-height: 40px; }    // global
> .my-toolbar { --mdc-outlined-button-container-height: 32px; }  // specific scope
> ```

`$typography` format (`font-family` only; sizes inherit from the M3 `--mat-sys-*` tokens):

```scss
$typography: (
  font-family: 'Noto Sans, "Helvetica Neue", sans-serif',
);
```

If you do not pass `$typography`, the theme uses the default config (Noto Sans).

### 3.3 CSS tokens emitted by the framework

The framework emits **native Material 3** tokens (`--mat-sys-*`, `--mdc-*`) plus a complementary set of Ontimize tokens (`--o-*`):

**Brand tokens (M3 sys, generated from the consumer palette):**
- `--mat-sys-primary` · `--mat-sys-on-primary` · `--mat-sys-primary-container` · `--mat-sys-on-primary-container`
- `--mat-sys-tertiary` · `--mat-sys-on-tertiary` · `--mat-sys-tertiary-container` · `--mat-sys-on-tertiary-container`
- `--mat-sys-error` · `--mat-sys-on-error` · `--mat-sys-error-container` · `--mat-sys-on-error-container`
- `--mat-sys-surface` · `--mat-sys-surface-container` · `--mat-sys-background`

**Ontimize tokens (`--o-*`):**
- Foreground: `--o-fg-text`, `--o-fg-secondary-text`, `--o-fg-divider`, `--o-fg-icon`, `--o-fg-disabled`, `--o-fg-title`, `--o-fg-hint`, …
- Background: `--o-bg-card`, `--o-bg-background`, `--o-bg-level-0`, `--o-bg-level-04`, `--o-bg-level-06`, `--o-bg-level-08`, `--o-bg-level-1`, `--o-bg-status-bar`, `--o-bg-app-bar`, `--o-bg-sidenav-overlay`.
- Typography: `--o-font-family` (family only — sizes inherit from the M3 `--mat-sys-*` tokens).
- Sizing: `--o-input-icon-size`.

In your own styles, do **not** call `mat.m2-get-color-from-palette()`. Use the M3 tokens directly:

```scss
// Before (M2)
.my-button { color: mat.m2-get-color-from-palette($primary, 500); }
// After (M3 sys token)
.my-button { color: var(--mat-sys-primary); }

.my-label  { font-size: var(--mat-sys-body-small-size); }
```

### 3.4 Overriding Material tokens

Besides the `--o-*` tokens, the framework emits the ~500 `--mat-*` tokens
generated by `mat.all-component-themes()` (e.g. `--mat-sidenav-container-shape`,
`--mdc-text-button-label-text-color`, `--mat-form-field-…`). You can
override them in any selector to adjust the Material look:

```scss
// Square sidenav corners and dark button labels
.o-app-sidenav {
  --mat-sidenav-container-shape: 0;
  --mdc-text-button-label-text-color: #000;
}
```

The framework already applies some of these overrides in its component
mixins (`o-app-sidenav-theme`, etc.); applications can add their own
in any scope without touching Sass.

> **Emission order**: `o-apply-tokens` is emitted **after**
> `mat.all-component-themes()`, so the `--mat-*` and `--mdc-*` overrides
> defined in `ontimize-tokens.scss` always take precedence over the
> Material M3 defaults.

### 3.5 Dark mode — surface tokens

The framework automatically adapts the M3 surface tokens
(`--mat-sys-surface`, `--mat-sys-background`, `--mat-*-container-color`, …)
to dark mode by reading the `background` map of `$dark-theme`. Specifically:

| M3 token | Light | Dark |
|---|---|---|
| `--mat-sys-surface` / `surface-bright` | `#ffffff` | `#252525` |
| `--mat-sys-surface-dim` / `--mat-sys-background` | `#f9fafb` | `#1a1a1a` |
| `--mat-sys-surface-container` | `#f5f5f5` | `#2e2e2e` |
| `--mat-sys-surface-container-high` | `#f0f0f0` | `#303030` |
| `--mat-sys-surface-container-highest` | `#e8e8e8` | `#3a3a3a` |
| menu, table, toolbar, tree… | `#ffffff` | `#252525` |
| paginator, sidenav | `#f9fafb` | `#1a1a1a` |

To enable dark mode in your app, add the `.o-dark` class to the root
element and call `ontimize-theme-all-component-color` with
`$dark-theme`:

```scss
.o-dark {
  @include ontimize-style.ontimize-theme-all-component-color($dark-theme);
}
```

### 3.6 Update the icon font in `index.html`

**Before (Angular 15):**
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons">
```

**After (Angular 18):**
```html
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet">
```

> **Note**: icons move from `material-icons` (ligature) to `material-symbols-outlined` (variable font). Icon names do not change.

### 3.7 Removed `ontimize:*` SVG icons — **breaking**

With the move to Material Symbols Outlined, the `assets/svg/ontimize-icon-set.svg` sprite goes from ~45 icons down to 10. If your app uses `<mat-icon svgIcon="ontimize:something">` with any of the removed names, the icon is no longer displayed after the update (no error, the `mat-icon` is simply empty).

**Still available** in `ontimize:*` (unchanged): `CSV`, `EXCEL`, `HTML`, `ILS`, `KRW`, `LIR`, `PDF`, `sort_by_alpha`, `sort_by_alpha_asc`, `sort_by_alpha_desc`.

**Removed** — all of these match standard Material Symbols Outlined names, so the migration is to replace `svgIcon="ontimize:X"` with the default font icon (`<mat-icon>X</mat-icon>`, with no namespace and no `svgIcon`):

```diff
- <mat-icon svgIcon="ontimize:menu"></mat-icon>
+ <mat-icon>menu</mat-icon>
```

`add`, `arrow_back`, `autorenew`, `check_circle`, `clear`, `clock`, `close`, `delete`, `done`, `drag_handle`, `edit`, `error_outline`, `filter_list`, `first_page`, `folder_open`, `fullscreen`, `info_outline`, `keyboard_arrow_down`, `keyboard_arrow_left`, `keyboard_arrow_right`, `keyboard_arrow_up`, `last_page`, `mail_outline`, `menu`, `more_vert`, `perm_identity`, `phone_outline`, `power_settings_new`, `save`, `search`, `settings`, `today`, `undo`, `visibility`, `visibility_off`, `vpn_key`.

> Some of these used the `_outline` suffix, following the old Material Icons convention (one named variant per style). Material Symbols Outlined does not always keep that suffix — it is a variable font where outline/filled is a variation axis, not a different name — so check the exact name in the [Material Symbols search](https://fonts.google.com/icons) before replacing (e.g. `info_outline`/`mail_outline`/`error_outline` most likely become `info`/`mail`/`error`, not the literal name with the suffix).

**Currency icons removed with no direct replacement by name** — `BTC`, `EUR`, `GBP`, `INR`, `JPY`, `USD`, `PERCENT`, `PHONE`. `o-currency-input` itself replaced them internally with standard icons keyed by ISO code (the `currency_icons` map in `o-currency-input.component.ts`, e.g. `EUR` → `euro_symbol`, `USD` → `attach_money`) — apply the same mapping if you referenced them directly.

**No Material Symbols equivalent** — `orden_ascendente`, `orden_descendente` (Spanish names, no standard icon with the same name). If you used them, replace them with an equivalent Material Symbols icon (e.g. `arrow_upward`/`arrow_downward` or `sort`) or with your own SVG registered through `OntimizeMatIconRegistry.addOntimizeSvgIcon(name, url)`.

### 3.8 Use a predefined theme (optional)

If you do not need custom palettes, you can use the Ontimize blue theme directly:

```scss
// styles.scss
@use 'ontimize-web-ngx/theming/themes/ontimize-blue' as theme;
@use 'ontimize-web-ngx/theming/ontimize-style' as ontimize-style;

// theme.$theme and theme.$dark-theme are available
@include ontimize-style.ontimize-theme-styles(theme.$theme);

.o-dark {
  @include ontimize-style.ontimize-theme-all-component-color(theme.$dark-theme);
}
```

### 3.9 Visual differences v15 vs v18

| Aspect | v15 | v18 |
|---|---|---|
| **Font** | Poppins | Noto Sans |
| **Icons** | Material Icons (ligature) | Material Symbols Outlined |
| **Sidenav** | Background derived from the primary colour + shadow + rounded corners (Material default) | Neutral background (`--o-bg-app-bar`), no shadow, square corners (`--mat-sidenav-container-shape: 0`) |
| **Buttons** | Custom styles (border, colour, hover) | 40 px high at scale 0 (Material default), 32 px at scales −1 to −5 via MDC tokens; Angular Material defaults otherwise |
| **Density** | Applied (checkbox, list, radio, menu, tree) | Configurable via `$density` in the factory |
| **Tabs** | Custom inactive background | Angular Material defaults |
| **Material theming** | M2 (`mat.m2-define-light-theme`) | **M3** (internal `mat.define-theme`) |
| **CSS tokens** | Sass variables at build time | **CSS custom properties `--o-*` and `--mat-*`** at runtime |
| **Background levels** | Derived from the primary via `mix()` | Fixed colours (`#f9FAFB`, `#f7f7f7`, `#f2f2f2`, `#e0e0e0`, `white`) independent of the palette |

### 3.10 Configure density in Angular 18 (optional)

Material 3 applies the density defined in the theme. The
`o-mat-light-theme` / `o-mat-dark-theme` factory accepts the `$density` parameter
(default `-2`, compact). Valid values: `0` (Material default), `-1`, `-2`, `-3`, `-4`, `-5`.

**Option A — Factory parameter (recommended)**

```scss
$theme: ontimize-style.o-mat-light-theme((
  primary: mat.$azure-palette,
  density: -4,
));

@include ontimize-style.ontimize-theme-styles($theme);
```

`ontimize-theme-styles` internally applies `ontimize-theme-density-extended($density)`, which emits Material's native tokens plus the extended overrides described below.

**Option B — Override density per scope**

To apply a different density in a specific area of the app after applying the theme:

```scss
@include ontimize-style.ontimize-theme-styles(theme.$theme);  // theme density

.compact-zone {
  @include ontimize-style.ontimize-theme-density-extended(-5);
}

.relaxed-zone {
  @include ontimize-style.ontimize-theme-density-extended(0);
}
```

**Option C — `map.merge` over an already built theme**

```scss
@use "sass:map";
@use "ontimize-web-ngx/theming/themes/oxygen" as theme;

$theme-compact: map.merge(theme.$theme, (density: -4));

@include ontimize-style.ontimize-theme-styles($theme-compact);
```

#### Extended density system

Angular Material defines its density tokens in `@angular/material/core/tokens/_density.scss` as lists indexed by scale.

Ontimize exports `ontimize-theme-density-extended($scale)` (used internally by `ontimize-theme-styles`), which adds button height overrides for scales −1 to −5.

| Token | scale 0 | -1 | -2 (default) | -3 | -4 | -5 |
|---|---|---|---|---|---|---|
| `--mdc-*-button-container-height` | 40px (Mat) | **32px** | **32px** | **32px** | **32px** | **32px** |

Notes:
- **Button height**: Material handles `--mdc-*-button-container-height` natively at scale 0 (40 px). Ontimize sets it to 32 px for every scale from −1 to −5 through `$_extended-density-tokens`. If you need a different value, override the token directly in the relevant scope.

**Option D — Per individual Material component**

```scss
@use '@angular/material' as mat;

.compact-form-zone {
  @include mat.form-field-density(-3);
}
```

#### `row-height` and `dense` inputs have no effect

The `row-height` input (`small | medium | large`) of `o-table` / `o-list` / `o-grid` and the `dense` attribute of `mat-list` / `mat-selection-list` **no longer have any effect**: with Material 3 (MDC), row heights are controlled by the **theme density**, not by per-component CSS classes.

Replacement depending on the scope you need:

- **Whole app**: the `density` parameter of the factory — Option A (`0` roomiest … `-5` most compact).
- **A screen or area**: `ontimize-theme-density-extended(<scale>)` in a selector — Option B.
- **A specific Material component**: per-component density mixin — Option D (e.g. `mat.list-density(-3)` for lists, `mat.table-density(-2)` for tables).

The `row-height` and `dense` attributes can be removed from the templates: they still compile but are inert.

---

## 4. Application bootstrap

### 4.1 Option A — Standalone bootstrap (recommended for Angular 18)

Replace `AppModule` + `platformBrowserDynamic().bootstrapModule()` with `bootstrapApplication()`:

**Before (`main.ts`):**
```typescript
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

platformBrowserDynamic().bootstrapModule(AppModule);
```

**After (`main.ts`):**
```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { ontimizePostBootstrap, provideOntimizeWeb } from 'ontimize-web-ngx';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { CONFIG } from './app/app.config';

bootstrapApplication(AppComponent, {
  providers: [
    provideOntimizeWeb(CONFIG),
    provideRouter(routes),
  ]
}).then(ref => ontimizePostBootstrap(ref));
```

> `provideOntimizeWeb(config)` is the standalone equivalent of `OntimizeWebModule.forRoot(config)`. It automatically includes `provideHttpClient`, `provideAnimations`, `TranslateModule`, `NgxMaterialTimepickerModule`, `APP_CONFIG`, all Ontimize services and the `APP_INITIALIZER`.

**`app.routes.ts`:**
```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'main', loadChildren: () => import('./main/main.module').then(m => m.MainModule) },
  { path: '', redirectTo: 'main', pathMatch: 'full' }
];
```

**`app.component.ts`** (must be standalone):
```typescript
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet />'
})
export class AppComponent {}
```

### 4.2 Option B — NgModule bootstrap (backward compatible)

If you prefer to keep the `AppModule`, `OntimizeWebModule` still works:

```typescript
// app.module.ts
import { NgModule } from '@angular/core';
import { OntimizeWebModule } from 'ontimize-web-ngx';
import { CONFIG } from './app.config';

@NgModule({
  imports: [
    OntimizeWebModule.forRoot(CONFIG)
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
```

> **Note**: `OntimizeWebModule` and all the wrapper modules (`OFormModule`, `OTableModule`, etc.) are marked as `@deprecated` in version 18. They keep working but will be removed in a future version.

---

## 5. Using standalone components directly

In Angular 18 you can import the components directly, without wrapper modules:

```typescript
// My standalone component
import { OFormComponent, OTextInputComponent, OButtonComponent } from 'ontimize-web-ngx';

@Component({
  standalone: true,
  imports: [OFormComponent, OTextInputComponent, OButtonComponent],
  template: `
    <o-form ...>
      <o-text-input attr="name" ...></o-text-input>
      <o-button label="Save" type="RAISED"></o-button>
    </o-form>
  `
})
export class MyFormComponent {}
```

If your application uses NgModules, keep using the wrapper modules for now:

```typescript
// my.module.ts — still works even though it is @deprecated
import { OFormModule, OInputsModule } from 'ontimize-web-ngx';
```

---

## 6. Routes — migrating from NgModule to standalone routes (optional)

If you have your own routing modules, you can migrate them to `.routes.ts` files:

**Before (`main-routing.module.ts`):**
```typescript
@NgModule({
  imports: [RouterModule.forChild([
    { path: '', component: MainComponent, children: [...] }
  ])],
  exports: [RouterModule]
})
export class MainRoutingModule {}
```

**After (`main.routes.ts`):**
```typescript
import { Routes } from '@angular/router';

export const MAIN_ROUTES: Routes = [
  { path: '', component: MainComponent, children: [...] }
];
```

**Referenced from the parent:**
```typescript
{ path: 'main', loadChildren: () => import('./main/main.routes').then(m => m.MAIN_ROUTES) }
```

---

## 7. Functional guards

Angular class-based guards are deprecated. If you use the Ontimize guards, the public API includes the functional versions:

```typescript
import { authGuard, permissionsGuard, canActivateFormLayoutChildGuard } from 'ontimize-web-ngx';

// In your routes:
{ path: 'protected', component: MyComponent, canActivate: [authGuard] }
{ path: 'admin', component: AdminComponent, canActivate: [permissionsGuard] }
```

---

## 8. Typed forms

Angular 18 requires typed `FormGroup`/`FormControl`. If your code has `UntypedFormGroup`/`UntypedFormControl`:

```bash
# Automatic migration (Angular schematic)
ng generate @angular/core:untyped-forms
```

Or replace them manually:
```typescript
// Before
new UntypedFormGroup({ name: new UntypedFormControl('') });

// After
new FormGroup({ name: new FormControl('') });
```

---

## 9. Material SCSS — M3 tokens via CSS custom properties

The framework emits **native Material 3** tokens (`--mat-sys-*`, `--mdc-*`) and custom Ontimize tokens (`--o-*` for surfaces, foreground, typography and sizing). **Your custom SCSS should consume those tokens instead of calling `mat.m2-*` at build time.**

| You need… | Use… |
|---|---|
| Primary colour | `var(--mat-sys-primary)` (text/icon on top: `var(--mat-sys-on-primary)`) |
| Primary tint (containers) | `var(--mat-sys-primary-container)` (text: `var(--mat-sys-on-primary-container)`) |
| Accent colour (M3 = tertiary) | `var(--mat-sys-tertiary)` / `var(--mat-sys-on-tertiary)` |
| Warn colour (M3 = error) | `var(--mat-sys-error)` / `var(--mat-sys-on-error)` |
| Foreground (text, icons, dividers) | `var(--o-fg-text)`, `var(--o-fg-secondary-text)`, `var(--o-fg-icon)`, `var(--o-fg-divider)`, `var(--o-fg-hint)`, `var(--o-fg-disabled)` |
| Surface background / levels | `var(--o-bg-card)`, `var(--o-bg-background)`, `var(--o-bg-level-0…1)`, `var(--o-bg-status-bar)` |
| Font size / weight / line height | `var(--mat-sys-body-medium-size)`, `var(--mat-sys-body-medium-weight)`, `var(--mat-sys-body-medium-line-height)`, `var(--o-font-family)` |

Example (before vs after):

```scss
// Before (M2)
.my-button {
  color: mat.m2-get-color-from-palette($primary, 500);
  font-size: mat.m2-font-size($typography, body-2);
}

// After (M3-ready, overridable at runtime)
.my-button {
  color: var(--mat-sys-primary);
  font-size: var(--mat-sys-body-small-size);
}
```

Ontimize Web NGX 18 applies native Material 3 theming: `mat.define-theme()` is built with the palette declared by the app (a predefined palette such as `mat.$azure-palette`, or a custom palette generated by `ng generate @angular/material:m3-theme`), so **every** `--mdc-*` / `--mat-sys-*` token automatically reflects the consumer's brand colour.

---

## 10. Migration checklist

```
[ ] Node.js >= 20 installed
[ ] ng update @angular/core@18 @angular/cli@18 @angular/material@18
[ ] npm install ontimize-web-ngx@18
[ ] npm install @angular/material-luxon-adapter@^18.2.0 (peer dependency,
    not installed automatically with --legacy-peer-deps — section 2.2)
[ ] npm uninstall @angular/flex-layout (if applicable)
[ ] styles.scss: import ontimize-style (ontimize-style-v8 no longer exists)
[ ] styles.scss: rewrite o-mat-light-theme/o-mat-dark-theme with a
    configuration map and M3 palettes (section 12)
[ ] index.html: switch to Material Symbols Outlined
[ ] index.html: remove the Material Icons font link
[ ] Search your templates for svgIcon="ontimize:..." — most were removed
    from the sprite; replace them with <mat-icon>name</mat-icon> (section 3.7)
[ ] main.ts: migrate to bootstrapApplication() + provideOntimizeWeb() (optional)
[ ] app.routes.ts: create a standalone routes file (optional)
[ ] Guards: use the authGuard/permissionsGuard functional guards
[ ] Custom SCSS: replace mat.m2-get-color-from-palette()/m2-font-size()
    with var(--mat-sys-primary)/var(--o-fg-*)/var(--o-font-*)
[ ] Remove row-height (o-table/o-list/o-grid) and dense (mat-list) from the
    templates — configure density in the theme (section 3.10)
[ ] If you customise format/value-format with moment tokens (or use
    o-calendar with value-type="string"): translate them to Luxon (section 20.2)
[ ] If you used o-daterange-legacy-input: migrate to o-daterange-input (section 20.4)
[ ] Dates in your code: oMoment → oLuxon, MomentService → LuxonService,
    moment() → DateTime, [date-class] receives a DateTime (sections 20.3 and 20.7)
[ ] o-form: add stay-in-record-after-edit="yes" to the details that must
    stay open after saving (section 21)
[ ] Custom components extending OFormDataComponent/OFormServiceComponent/
    OBooleanFormDataComponent: remove OFormComponent from the constructor (section 22)
[ ] o-date-input with value-type="date": review code that expects a number
    from getValue() (section 19.2)
[ ] o-form: review query-fallback-function callbacks that assume they always
    receive an HttpErrorResponse (section 17)
[ ] Visual smoke test: form, table, list, grid, sidenav
```

---

## 11. Known issues and solutions

### Icons show literal text instead of the icon

**Cause**: the `Material Icons` link has been replaced by `Material Symbols Outlined`. The old `class="material-icons"` CSS no longer loads the font.

**Solution**: make sure `index.html` includes:
```html
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,GRAD,FILL@20..48,100..700,-50..200,0..1"
        rel="stylesheet">
```
And that the old Material Icons link is **not** active.

### Error `NG0303: Can't bind to 'ngTemplateOutlet'`

**Cause**: when converting a component to standalone, `NgTemplateOutlet` is missing from its imports.

**Solution**:
```typescript
import { NgTemplateOutlet } from '@angular/common';

@Component({ standalone: true, imports: [NgTemplateOutlet, ...] })
```

### `NullInjectorError` in standalone bootstrap

**Cause**: some providers that used to come from `AppModule` or `FlexLayoutModule` are no longer available.

**Solution**: check that `provideOntimizeWeb(CONFIG)` is in the `providers` array of `bootstrapApplication`. You do not need to add `provideAnimations()`, `provideHttpClient()` or `ONTIMIZE_PROVIDERS` manually — they are all included in `provideOntimizeWeb()`.

### SCSS compilation error: `Can't find stylesheet to import`

**Cause**: if your `styles.scss` imports `theme.scss` directly (relative to the source), it can fail locally. `theme.scss` is generated during the framework's `npm run build` and only exists in the published npm package.

**Solution**: always use package-name imports:
```scss
// ✅ Correct
@use 'ontimize-web-ngx/theming/ontimize-style' as ontimize-style;

// ❌ Incorrect (path relative to the framework source)
@use '../node_modules/ontimize-web-ngx/theming/ontimize-style';
```

### SCSS error: `'Typography config does not have a level called "body-2"'`

**Cause**: your custom SCSS calls `mat.m2-font-size($typography, body-2)`.
The Ontimize 18 typography is no longer an M2 config: it is a flat map
`{ font-family, levels, table }`, and the M2 helper cannot read it.

**Solution**: use the M3 tokens that Material emits at runtime:

```scss
// Before
.my-class { font-size: mat.m2-font-size($typography, body-2); }
// After
.my-class { font-size: var(--mat-sys-body-small-size); }
```

### `mat-toolbar color="primary"` / `mat-icon color="accent"` does not apply the colour

**Cause**: Angular Material 18 uses an M3 theme internally. Material's `toolbar.color()` mixin only emits the `.mat-primary`/`.mat-accent`/`.mat-warn` selectors when the theme is M2 (`get-theme-version == 0`). With M3 those selectors are not generated.

The same problem affects `mat-icon`, `mat-progress-bar` and `mat-progress-spinner` to a lesser extent — although `mat.color-variants-backwards-compatibility()` does cover these.

**Solution**: the framework handles this internally. Nothing needs to be done in the consumer. If you hit this in an addon of your own, add to your theming:

```scss
// Restores color="primary|accent|warn" on mat-toolbar with an M3 theme
.mat-toolbar {
  &.mat-primary {
    --mat-toolbar-container-background-color: var(--mat-sys-primary);
    --mat-toolbar-container-text-color: var(--mat-sys-on-primary);
  }
  &.mat-accent {
    --mat-toolbar-container-background-color: var(--mat-sys-tertiary);
    --mat-toolbar-container-text-color: var(--mat-sys-on-tertiary);
  }
  &.mat-warn {
    --mat-toolbar-container-background-color: var(--mat-sys-error);
    --mat-toolbar-container-text-color: var(--mat-sys-on-error);
  }
}
```

> The `--mat-toolbar-container-background-color` and `--mat-toolbar-container-text-color` tokens are the ones the `mat-toolbar` component CSS reads internally. The text colour is inherited by the child elements through `color: var(--mat-toolbar-container-text-color)` on the host.

### Addon components with `*ngIf`/`*ngFor` in their templates

**Cause**: addons migrated to Angular 18 may still use the structural directive syntax (`*ngIf`, `*ngFor`, `*ngSwitch`). Although Angular 18 still supports it, it produces deprecation warnings and, in some cases, conflicts with `OnPush` + `@ViewChild`.

**Solution**: migrate the templates to the new control flow syntax:

| Before | After |
|---|---|
| `*ngIf="cond"` | `@if (cond) { ... }` |
| `*ngIf="cond; else tmpl"` | `@if (cond) { ... } @else { <ng-template> }` |
| `*ngFor="let x of list"` | `@for (x of list; track x) { ... }` |
| `[ngSwitch]="val"` + `*ngSwitchCase` | `@switch (val) { @case (a) { ... } @default { ... } }` |

`NgIf`, `NgFor` and `NgSwitch` from `@angular/common` no longer need to be imported explicitly in standalone components — the new syntax is native to the compiler.

---

## 12. Migrating the theme to native Material 3

Version 18 switches the theming API to native Material 3. `o-mat-light-theme` / `o-mat-dark-theme` no longer accept M2 palettes or positional parameters.

### 12.1 Rewrite the factory in `styles.scss` / `app.scss`

**Before (v15):**
```scss
@use '@angular/material' as mat;
@use 'ontimize-web-ngx/theming/ontimize-style' as ontimize-style;

$mat-custom-primary: ( 50: #..., 100: #..., 500: #1976d2, /* ... */ );
$primary: mat.define-palette($mat-custom-primary);
$accent:  mat.define-palette($mat-custom-primary);
$warn:    mat.define-palette(mat.$red-palette);

$theme: ontimize-style.o-mat-light-theme($primary, $accent, $warn);
```

> `ng update @angular/material@18` renames `mat.define-palette` to `mat.m2-define-palette`. Neither is accepted by the version 18 factory.

**After (v18):**
```scss
@use '@angular/material' as mat;
@use 'ontimize-web-ngx/theming/ontimize-style' as ontimize-style;

// Option A — predefined Material 3 palette (the fastest)
$theme: ontimize-style.o-mat-light-theme((
  primary:    mat.$azure-palette,
  tertiary:   mat.$blue-palette,           // optional
  typography: $typography,
  density:    -2,
));

// Option B — custom M3 palette generated with the Angular Material CLI
//   ng generate @angular/material:m3-theme
//   (generates an .scss file with the palette as a Sass map from a HEX seed)
@use './m3-theme' as m3;

$theme: ontimize-style.o-mat-light-theme((
  primary: m3.$primary-palette,
  density: -2,
));
```

> See [section 3.1 → How to create a Material 3 palette](#how-to-create-a-material-3-palette) for the details of each option and the full list of predefined palettes.

Key changes:
- Positional arguments → M3 configuration map
- `$accent` is gone — use `tertiary` (M3 role)
- `$warn` is gone — Material derives it automatically as `error`
- M2 palettes (`mat.define-palette` / `mat.m2-define-palette`) are **no longer accepted** — pass an M3 palette (predefined or generated by the CLI)
- `typography` and `density` go in the same map (see [3.2](#32-factory-options-typography-and-density))

The Material 3 theme is built with the palette declared by the app, so **every Material component automatically picks up the brand colour**, with no manual per-component overrides.

---

## 13. Migrating forms with native HTML inputs to Ontimize components (without o-form)

This section covers migrating forms that use native HTML inputs (`<input>`, `<select>`) to their Ontimize equivalents, without needing `<o-form>`. The binding pattern changes from `[value]` + native event to `[(ngModel)]` + `(onChange)`.

### 13.1 Quick equivalences

| Native HTML | Ontimize component | Notes |
|---|---|---|
| `<input type="text">` | `<o-text-input>` | |
| `<input type="number">` | `<o-integer-input>` / `<o-real-input>` | |
| `<input type="date">` | `<o-date-input>` | add `value-type="string"` if the value is an ISO string |
| `<select>` with static options | `<o-combo>` with `[static-data]` | the data must be an array of objects |
| `<select>` with custom search | `<o-combo>` | its built-in search replaces the custom panel |
| Read-only / computed `<div>` | `<o-text-input read-only="yes">` | |
| Derived `<select disabled>` | `<o-text-input read-only="yes">` | |

### 13.2 Binding changes

#### Before: `[value]` + native event

```html
<input
  type="text"
  [value]="serialNumber"
  (input)="onSerialNumberChange($any($event.target).value)"
/>
```

#### After: `[(ngModel)]` + `(onChange)`

```html
<o-text-input
  label="Serial number"
  [(ngModel)]="serialNumber"
  (onChange)="onSerialNumberChange($event.newValue)"
  required="yes"
  max-length="100"
></o-text-input>
```

The `(onChange)` event receives a `{ newValue, oldValue }` object. If you only need the new value:

```typescript
// before
onSerialNumberChange(value: string) { ... }

// after
onSerialNumberChange(event: { newValue: string }) {
  const value = event.newValue;
  ...
}
// or with destructuring
onSerialNumberChange({ newValue }: { newValue: string }) { ... }
```

### 13.3 Text input (`o-text-input`)

```html
<!-- BEFORE -->
<div class="field-group">
  <label>Serial number <span class="required-star"> *</span></label>
  <input
    type="text"
    [class.input--error]="!!serialNumberError"
    maxlength="100"
    [placeholder]="'PLACEHOLDER' | oTranslate"
    [value]="serialNumber"
    (input)="onSerialNumberChange($any($event.target).value)"
  />
  @if (serialNumberError) {
    <div class="field-error">{{ serialNumberError | oTranslate }}</div>
  }
</div>

<!-- AFTER -->
<o-text-input
  label="EQUIPMENT_SERIAL_NUMBER"
  [(ngModel)]="serialNumber"
  (onChange)="onSerialNumberChange($event.newValue)"
  required="yes"
  max-length="100"
  placeholder="EQUIPMENT_SERIAL_NUMBER_PLACEHOLDER"
></o-text-input>
```

> The label, the required asterisk and the error messages are handled by the component itself. Remove the `<label>`, the `<div class="field-error">` and the `serialNumberError` logic.

### 13.4 Select with string options (`o-combo`)

`o-combo` requires an array of objects. Transform the array of strings in the component:

```typescript
// BEFORE: array of strings
manufacturers: string[] = ['Petzl', '3M', 'Honeywell'];
selectedManufacturer = '';

onManufacturerChange(value: string) {
  this.selectedManufacturer = value;
  this.filterModels();
}

// AFTER: getter that wraps the strings
get manufacturersData() {
  return this.manufacturers.map(m => ({ value: m, label: m }));
}

onManufacturerChange({ newValue }: { newValue: string }) {
  this.selectedManufacturer = newValue;
  this.filterModels();
}
```

```html
<!-- BEFORE -->
<select
  [value]="selectedManufacturer"
  (change)="onManufacturerChange($any($event.target).value)"
>
  <option value="">{{ 'EQUIPMENT_MANUFACTURER_ALL' | oTranslate }}</option>
  @for (m of manufacturers; track m) {
    <option [value]="m">{{ m }}</option>
  }
</select>

<!-- AFTER -->
<o-combo
  label="manufacturer"
  columns="value;label"
  value-column="value"
  visible-columns="label"
  [static-data]="manufacturersData"
  [(ngModel)]="selectedManufacturer"
  (onChange)="onManufacturerChange($event)"
  empty-option="yes"
></o-combo>
```

`empty-option="yes"` automatically adds the empty option equivalent to `<option value="">`.

### 13.5 Select with custom search (`o-combo` with filter)

The custom search panel (trigger button + input + option list) is replaced entirely by `o-combo`, which has built-in search:

```html
<!-- BEFORE: custom panel with manual search -->
<div class="search-select">
  <button (click)="toggleModelDropdown()">
    {{ selectedModelName || ('PLACEHOLDER' | oTranslate) }}
    <mat-icon>expand_more</mat-icon>
  </button>
  @if (isModelDropdownOpen) {
    <div class="select-panel">
      <input [value]="modelSearch" (input)="onModelSearch($event.target.value)" />
      @for (model of filteredModels; track model) {
        <button (click)="selectModel(model.id)">{{ model.name }}</button>
      }
    </div>
  }
</div>

<!-- AFTER: o-combo with built-in search -->
<o-combo
  label="MODEL"
  columns="id;name"
  value-column="id"
  visible-columns="name"
  [static-data]="models"
  [(ngModel)]="selectedModelId"
  (onChange)="onModelChange($event.newValue)"
  required="yes"
  filter-case-sensitive="no"
></o-combo>
```

Remove from the component: `isModelDropdownOpen`, `modelSearch`, `filteredModels`, `toggleModelDropdown()`, `onModelSearch()`.

### 13.6 Date input (`o-date-input`)

```html
<!-- BEFORE -->
<input
  type="date"
  [class.input--error]="!!manufacturingDateError"
  [max]="todayISO"
  [value]="manufacturingDate"
  (change)="onManufacturingDateChange($any($event.target).value)"
/>

<!-- AFTER -->
<o-date-input
  label="EQUIPMENT_MANUFACTURING_DATE"
  [(ngModel)]="manufacturingDate"
  (onChange)="onManufacturingDateChange($event.newValue)"
  value-type="string"
  [max]="todayDate"
  required="yes"
></o-date-input>
```

> `value-type="string"` means the bound value is an ISO string (`"2024-03-15"`). If the model uses `Date` objects, omit the attribute or use `value-type="date"`.
> The `[max]` attribute of `o-date-input` takes a `Date` object, not an ISO string — adjust the type in the component:

```typescript
// before
todayISO = new Date().toISOString().split('T')[0]; // "2024-03-15"

// after
todayDate = new Date();
```

### 13.7 Computed / read-only fields

Derived fields (computed, not editable) are replaced by an `o-text-input` with `read-only="yes"`:

```html
<!-- BEFORE: div with manual formatting -->
<div class="readonly-field">
  {{ expirationDate ? formatDisplayDate(expirationDate) : ('PLACEHOLDER' | oTranslate) }}
</div>

<!-- AFTER -->
<o-text-input
  label="EQUIPMENT_EXPIRATION_DATE"
  [value]="expirationDate"
  read-only="yes"
></o-text-input>
```

> `o-date-input` also accepts `read-only="yes"` if you want to display the value with a date format.

Disabled/derived selects follow the same pattern:

```html
<!-- BEFORE: disabled select with a single option -->
<select [attr.disabled]="!maintenanceTemplateName ? '' : null">
  <option>{{ maintenanceTemplateName || ('PLACEHOLDER' | oTranslate) }}</option>
</select>

<!-- AFTER -->
<o-text-input
  label="maintenanceTemplate"
  [value]="maintenanceTemplateName"
  read-only="yes"
></o-text-input>
```

### 13.8 Validation and errors

With native HTML inputs, validation is manual (`xError` variables, error div, error CSS class). Ontimize components handle it automatically when used with `required="yes"` or `[(ngModel)]` with Angular validators:

```typescript
// BEFORE: manual validation
serialNumberError = '';

validate(): boolean {
  if (!this.serialNumber) {
    this.serialNumberError = 'SERIAL_NUMBER_REQUIRED';
    return false;
  }
  this.serialNumberError = '';
  return true;
}

// AFTER: Angular validation + ReactiveFormsModule (optional)
import { NgModel } from '@angular/forms';

@ViewChild('serialInput') serialInput!: NgModel;

validate(): boolean {
  // the component sets the invalid state automatically
  return this.serialInput.valid;
}
```

Or with `ReactiveFormsModule`:

```typescript
form = new FormGroup({
  serialNumber: new FormControl('', [Validators.required, Validators.maxLength(100)]),
  manufacturingDate: new FormControl('', Validators.required),
  modelId: new FormControl(null, Validators.required),
});

onSave() {
  if (this.form.invalid) return;
  const { serialNumber, manufacturingDate, modelId } = this.form.value;
  // ...
}
```

```html
<o-text-input
  formControlName="serialNumber"
  label="EQUIPMENT_SERIAL_NUMBER"
  required="yes"
></o-text-input>
```

### 13.9 Migration checklist

- [ ] Replace every `<input type="text">` with `<o-text-input>`
- [ ] Replace every `<input type="date">` with `<o-date-input value-type="string">`
- [ ] Replace every `<select>` with `<o-combo>` and `[static-data]` (transform strings into objects)
- [ ] Change `[value]="x" (input/change)="f($event.target.value)"` → `[(ngModel)]="x" (onChange)="f($event.newValue)"`
- [ ] Change `[max]="todayISO"` (string) to `[max]="todayDate"` (Date) in date inputs
- [ ] Remove `<label>`, required asterisks and `<div class="field-error">` — the component handles them
- [ ] Replace read-only divs and disabled selects with `<o-text-input read-only="yes">`
- [ ] Remove the manual validation logic if you use `required="yes"` + `NgModel` or `FormGroup`
- [ ] Remove the custom search panel if you migrate to `o-combo` with `filter-case-sensitive="no"`

---

## 14. Clear SaSS — neutral surfaces, scrollbar and neutral palette

Version 18 includes three optional theming improvements grouped under the name **Clear SaSS**: surfaces without the primary colour tint, a scrollbar with a brand-coloured thumb, and surface levels derived from the neutral palette.

### 14.1 Enable the `ontimize-neutral-surfaces` mixin

By default, Material 3 applies a tint of the primary colour to elevated surfaces (cards, menus, drawers…). The new `ontimize-neutral-surfaces` mixin removes that tint and adjusts several tokens for a clean, neutral look.

Call the mixin **after** `ontimize-theme-styles()` in your `styles.scss` / `app.scss`:

```scss
@use 'ontimize-web-ngx/theming/ontimize-style' as ontimize-style;

// Light theme
html {
  @include ontimize-style.ontimize-theme-styles($theme);
  @include ontimize-style.ontimize-neutral-surfaces($theme); // ← add
}

// Dark theme
html.o-dark {
  @include ontimize-style.ontimize-theme-styles($dark-theme);
  @include ontimize-style.ontimize-neutral-surfaces($dark-theme); // ← add
}
```

The mixin applies the following changes:

| Token | Value | Effect |
|---|---|---|
| `--mat-sys-surface-tint` | `transparent` | Removes the primary tint from elevated surfaces |
| `--mdc-elevated-card-container-elevation` | `0` | Flat cards with no shadow |
| `--mdc-slider-inactive-track-color` | neutral palette level-08 | Inactive slider track visible without the primary tint |
| `--mat-sys-outline-variant` | foreground divider (opacity, no colour) | Neutral borders and dividers |
| `--mat-sys-outline` | `var(--mat-sys-outline-variant)` | Chips, expansion panels, switches, steppers and button toggles aligned with the other neutral borders |
| `--mat-sys-background` | neutral palette level-0 | App background taken from the palette |
| `--mdc-outlined-text-field-outline-color` | `var(--mat-sys-outline-variant)` | Outline input border aligned with the dividers |
| `--mdc-filled-text-field-active-indicator-color` | `var(--mat-sys-outline-variant)` | Bottom indicator of fill inputs aligned with the dividers |

In addition, `o-apply-tokens` (a required mixin, called by `ontimize-theme-styles`) dims the input placeholders through `--o-fg-hint`:

| Token | Value | Effect |
|---|---|---|
| `--mdc-filled-text-field-input-text-placeholder-color` | `var(--o-fg-hint)` | Fill placeholder at 38% opacity (light/dark automatic) |
| `--mdc-outlined-text-field-input-text-placeholder-color` | `var(--o-fg-hint)` | Outline placeholder at 38% opacity (light/dark automatic) |

> To customise every hint/placeholder at once, override `--o-fg-hint` in the root selector of your theme.

### 14.2 Brand-coloured scrollbar

The global scrollbar implementation uses the `--o-scroll-thumb` token. This token is compiled at SCSS build time into a static `rgba()` value using the primary colour at 30% opacity.

> **Why static**: the `::-webkit-scrollbar-*` pseudo-elements do not inherit CSS custom properties at runtime. The value of `--mat-sys-primary` is not available in that context, so the colour is resolved at build time with `mat.get-theme-color()`.

The light/dark scrollbar comes for free because the dark theme uses tone 80 of the primary palette (lighter), while the light theme uses tone 40.

#### Customise the scrollbar colour

If you need a different colour, override the token in your stylesheet:

```scss
// In the selector where you apply the theme (e.g. html or :root)
html {
  @include ontimize-style.ontimize-theme-styles($theme);
  --o-scroll-thumb: rgba(0, 0, 0, 0.2); // ← custom value
}
```

### 14.3 Pass the neutral palette in custom themes

If you define your own theme with `o-mat-light-theme` / `o-mat-dark-theme`, pass the neutral palette so that the surface levels are derived from it instead of using fixed hex values:

```scss
$theme: ontimize-style.o-mat-light-theme((
  primary:  $_primary,
  tertiary: $_tertiary,
  neutral:  map.get($_palettes, neutral), // ← add
  density:  -4,
));

$dark-theme: ontimize-style.o-mat-dark-theme((
  primary:  $_primary,
  tertiary: $_tertiary,
  neutral:  map.get($_palettes, neutral), // ← add
  density:  -4,
));
```

The neutral palette must include the tones that map to the surface levels:

| Tone | Level | Theme |
|---|---|---|
| `97` | `level-0` / background | light |
| `96` | `level-04` | light |
| `93` | `level-06` | light |
| `85` | `level-08` | light |
| `100` | `level-1` / card | light |
| `13` | `level-0` / background | dark |
| `19` | `level-04` | dark |
| `20` | `level-06` | dark |
| `24` | `level-08` | dark |
| `15` | `level-1` / card | dark |

If the palette lacks any of these tones, the background functions fall back to the default hex values.

---

## 15. New `o-form` features

### 15.1 Catching insert / update / delete errors

`OFormComponent` exposes three new outputs, emitted when the persistence operation fails. They complement the existing `onInsert` / `onUpdate` / `onDelete` (which only emit on success):

| Output | When it is emitted |
|---|---|
| `onInsertError` | The insert fails |
| `onUpdateError` | The update fails |
| `onDeleteError` | The delete fails |

All three emit the raw error (`any`): it can be a `string` with the business message returned by the backend, an Angular `HttpErrorResponse` for network/server errors, or a `ServiceResponse` with `isSuccessful() === false`.

The framework's default error dialog acts as a **fallback**: it is only shown when **no listener** is subscribed to the corresponding event (checked with `EventEmitter.observed`). So:

- If you **do not subscribe** → same behaviour as 15.x (the dialog is shown).
- If you **subscribe** → you fully control the error UI; the framework dialog does not appear. This avoids duplicated feedback (dialog + your own snack bar/UI).

```html
<o-form entity="customers"
        keys="CUSTOMERID"
        (onInsertError)="onInsertError($event)"
        (onUpdateError)="onUpdateError($event)">
  <o-text attr="NAME"></o-text>
  <o-text attr="EMAIL"></o-text>
</o-form>
```

```typescript
import { HttpErrorResponse } from '@angular/common/http';

onInsertError(err: any) {
  if (err instanceof HttpErrorResponse) {
    this.snackBar.open(`Error ${err.status}: ${err.message}`, 'OK');
  } else {
    // business message string from the backend
    this.snackBar.open(err, 'OK');
  }
}
```

### 15.2 Injecting extra payload before insert / update

The `onBeforeInsert` / `onBeforeUpdate` event (already available in 15.x) is emitted **synchronously** with the `values` object that is about to be sent to the backend, passed by reference. By mutating the object in the handler you can inject audit fields, session context, etc., without creating hidden components or overriding the form:

```html
<o-form (onBeforeInsert)="inject($event)" (onBeforeUpdate)="inject($event)">
  ...
</o-form>
```

```typescript
inject(values: any) {
  values.TENANT_ID  = this.auth.tenantId;
  values.AUDIT_USER = this.auth.userId;
  values.AUDIT_TS   = new Date().toISOString();
}
```

> **Important**: you must **mutate** the received reference (`values.X = ...` or `Object.assign(values, {...})`), not reassign it (`values = {...values, X}` does not work — the reassignment is local to the handler).

Limitations: you cannot associate an `sqlType` with the fields injected this way, nor cancel the operation from the handler. If you need either, extend the form and override `getAttributesValuesToInsert` / `getAttributesSQLTypes`.

### 15.3 Controlling the back button with `show-back-button`

The toolbar's back button used to appear only when the form was rendered as a detail (navigation parameter `isdetail=true`). The new `show-back-button` input lets you control its visibility declaratively.

| Value | Behaviour |
|---|---|
| *(omitted)* or `'auto'` | Visible when `isDetail === true` (**default behaviour, same as 15.x**) |
| `'yes'` / `'true'` / `'all'` | Always visible |
| `'no'` / `'false'` | Never visible |
| List of modes separated by `;` with the codes `R` (INITIAL), `I` (INSERT), `U` (UPDATE) | Visible only when the form is in one of the listed modes |

The codes follow the same vocabulary as `header-actions` for consistency (`R` = viewing a record, `I` = insert, `U` = update).

```html
<!-- As in 15.x: visible only when it is a detail -->
<o-form>...</o-form>

<!-- Always visible -->
<o-form show-back-button="yes">...</o-form>

<!-- Never visible -->
<o-form show-back-button="no">...</o-form>

<!-- Only while editing/creating -->
<o-form show-back-button="I;U">...</o-form>

<!-- Only while viewing a record -->
<o-form show-back-button="R">...</o-form>
```

The input is propagated internally to `o-form-toolbar`. Existing forms need no changes.

---

## 16. `initial-filter-function` in selection components

Components that extend `OFormServiceComponent` (`o-combo`, `o-listpicker`, `o-radio`, etc.) now accept the `initial-filter-function` input, which already existed in table, list and grid. It takes a function `() => { [key: string]: any }` whose result is merged into the query filter on every data request, after `parent-keys` are resolved.

```html
<o-combo attr="COUNTRY"
         entity="countries"
         value-column="ID"
         columns="ID;NAME"
         [initial-filter-function]="activeCountriesFilter">
</o-combo>
```

```typescript
activeCountriesFilter = () => ({ ACTIVE: 1 });
```

---

## 17. Query errors in `o-form`

### 17.1 `postCorrectQuery` / `postIncorrectQuery` hooks, `onLoadError` event and `query-fallback-function`

Handling of the query response (`queryData`) has been extracted into two overridable `protected` methods, in line with the existing pattern for insert/update/delete (`postCorrectInsert` / `postIncorrectInsert`, etc.):

| Method | When it is called |
|---|---|
| `postCorrectQuery(data)` | The query succeeds (by default it calls `setData(data)`) |
| `postIncorrectQuery(result)` | The query fails (unsuccessful response or HTTP error) |

Subclasses of `OFormComponent` can override `postIncorrectQuery` to customise the load error behaviour without rewriting the whole query method.

The new `onLoadError` output is emitted when the query fails, with the **raw** error, just like `onInsertError` / `onUpdateError` / `onDeleteError`: a `ServiceResponse` with `isSuccessful() === false` or an `HttpErrorResponse`. To display the message, extract it from the object:

```typescript
import { HttpErrorResponse } from '@angular/common/http';

onLoadError(err: any) {
  const msg = err instanceof HttpErrorResponse ? err.message
            : (err && err.message) ? err.message
            : err;
  this.snackBar.open(msg, 'OK');
}
```

How they work together with `query-fallback-function`:

- **`onLoadError` and `query-fallback-function` are independent**: if both are present, both run (declarative notification vs. handling/recovery callback). The default error dialog only appears when there is **neither** an `onLoadError` listener **nor** a `query-fallback-function`.
- ⚠️ **`query-fallback-function` runs on both error branches** (unsuccessful response and HTTP error); in version 15 it only ran on HTTP errors. If your function assumes it always receives an `HttpErrorResponse`, check the type before using it.

---

## 18. Visual hierarchy of actions — `variant`, `importance` and `action-styles`

A unified system to describe actions (buttons) **semantically**, decoupled from the Angular Material button type. Instead of choosing `type="RAISED"` + `color="primary"` button by button, you define *how important* the action is and *what shape* you want, and the framework resolves the rest — including automatically highlighting the create action as the primary action.

### 18.1 The `OActionStyle` model

```typescript
type OActionVariant   = 'outline' | 'flat' | 'basic' | 'raised' | 'icon' | 'fab' | 'mini-fab';
type OActionImportance = 'primary' | 'warn' | 'default';

interface OActionStyle {
  variant?: OActionVariant;     // button shape (default: 'outline')
  importance?: OActionImportance; // semantic relevance (default: 'default')
  label?: string;                // action text — literal or translation key (see 18.10)
}
```

- **`importance`** colours the action:
  - `primary` → `var(--mat-sys-primary)`
  - `warn` → `var(--mat-sys-error)`
  - `default` → Ontimize foreground (`var(--o-fg-text)` / `var(--o-fg-icon)`)
- **`variant`** maps to the Material button directive: `outline` → `mat-stroked-button`, `flat` → `mat-flat-button`, `basic` → `mat-button`, `raised` → `mat-raised-button`, `icon` → `mat-icon-button`, `fab` / `mini-fab` → `mat-fab` / `mat-mini-fab`.

> **Where `importance` applies the colour**: on the light/transparent container shapes (`outline`, `basic`, `icon` and the elevated `raised`) the importance colours the **text and icon**. On the filled shapes (`flat`, `fab`, `mini-fab`) it colours the **container** (through Material's palette) and the text keeps its legible colour on that background. So a `flat` + `warn` button gets an error background with legible text, not error-coloured text on a light background.

### 18.2 `o-button`: new `variant` and `importance` inputs

`o-button` gets two inputs that replace (without breaking) `type` and `color`:

```html
<!-- Before (still works, but deprecated) -->
<o-button type="RAISED" color="primary" label="Save"></o-button>

<!-- Now -->
<o-button variant="raised" importance="primary" label="Save"></o-button>
```

| Deprecated input | New input | Notes |
|---|---|---|
| `type="STROKED"` | `variant="outline"` | |
| `type="FLAT"` | `variant="flat"` | |
| `type="BASIC"` | `variant="basic"` | |
| `type="RAISED"` | `variant="raised"` | |
| `type="ICON"` | `variant="icon"` | |
| `type="FAB"` / `type="FAB-MINI"` | `variant="fab"` / `variant="mini-fab"` | |
| `color="primary"` | `importance="primary"` | |
| `color="warn"` | `importance="warn"` | |
| `color="accent"` | *(no equivalent)* | `accent` has no `importance` equivalent; it keeps working through the legacy `color` input |

> `type` and `color` keep working for compatibility. If you set both, **the new input wins** (`variant` / `importance`).

### 18.3 `action-styles` on host components

`o-form`, `o-table`, `o-grid`, `o-list` and `o-tree` accept the optional `action-styles` input: a `Record<string, OActionStyle>` keyed by the action's `attr`. It lets you configure the look of the built-in buttons **without** wrapping them in an `o-button`.

```html
<o-grid entity="customers"
        [action-styles]="{
          insert:  { variant: 'flat', importance: 'primary' },
          refresh: { variant: 'basic' },
          delete:  { importance: 'warn' }
        }">
  ...
</o-grid>
```

The keys are the exact internal `attr` of each action:

| Component | Built-in actions (`attr`) |
|---|---|
| `o-form` (toolbar) | `insert`, `update`, `edit`, `delete`, `refresh`, `undo`, `cancel` |
| `o-table` | `insert`, `refresh`, `delete`, … (an `o-table-button` resolves by its own `attr`) |
| `o-list` | `insert`, `refresh`, `delete` |
| `o-grid` | `insert`, `refresh` (it has no built-in `delete` button) |
| `o-tree` | `insert`, `refresh`, `delete` |

> The input accepts both an object and a JSON string: `[action-styles]="{ insert: { variant: 'flat' } }"` or `action-styles='{"insert":{"variant":"flat"}}'`.

### 18.4 Style resolution and automatic rules

The final style of each action is resolved with this precedence (pure util `resolveActionStyle`):

1. **Explicit configuration** in `action-styles` (by `attr`).
2. **Automatic rules** of the component.
3. **Global default**: `outline` + `default`.

By default, **the create action is automatically highlighted as the only primary action**, with nothing to configure:

| Component | Automatic rule |
|---|---|
| `o-table` / `o-grid` / `o-list` / `o-tree` | the create action (`insert` / `add` / `new`) → `importance: primary` |
| `o-form` | the confirm button is primary in INSERT mode (`attr=insert`) and in UPDATE / editable-detail mode (`attr=update`) |

The other actions (refresh, edit, delete…) stay `default`. To change that, override them with `action-styles`:

```html
<!-- Remove the primary highlight from insert and mark delete as warn -->
<o-list [action-styles]="{ insert: { importance: 'default' }, delete: { importance: 'warn' } }">
```

### 18.5 Projected custom buttons — `OActionStyleProvider`

An `o-button` (or an `o-table-button`) **projected inside** an `o-table` / `o-grid` / `o-list` / `o-tree` / `o-form` resolves its style by its `attr` from the host, through the `OActionStyleProvider` DI token. So a custom button automatically adopts the host's `action-styles` without configuring each button:

```html
<o-table entity="invoices" [action-styles]="{ export: { variant: 'flat', importance: 'primary' } }">
  <o-table-button attr="export" icon="download" (onClick)="export()"></o-table-button>
  <!-- the export button is flat + primary with no extra config -->
</o-table>
```

An explicit `variant` / `importance` / `label` on the button **always wins** over the host (see [18.10](#1810-action-label-configuration--label) for `label`).

### 18.6 `variant` scope per component

`importance` (colour) and `label` (text, see [18.10](#1810-action-label-configuration--label)) apply to **all** built-in actions. `variant` (shape) applies wherever the button can switch Material directive:

| Where | `importance` | `variant` | `label` |
|---|---|---|---|
| `o-button` | ✅ | ✅ | ✅ |
| `o-table-button` (table) | ✅ | ✅ | ✅ |
| `o-list` / `o-grid` toolbar (text mode, `show-buttons-text`) | ✅ | ✅ | ✅ |
| `o-form` toolbar (text mode, `show-header-actions-text`) | ✅ | ✅ | ✅ |
| `o-tree` built-in buttons | ✅ | — (always `outline`) | ✅ |

> In icon-only mode (`show-buttons-text="no"` in list/grid, `show-header-actions-text="no"` in o-form) the toolbar buttons are always `mat-icon-button`; `variant` applies in text mode and to the floating insert FAB. `label` does not depend on icon/text mode: it is only **shown** in text mode, but it is resolved the same way in both (in icon mode no text is rendered, whether or not `label` is configured).

### 18.7 CSS classes for advanced cases

The importance is materialised in three shared classes (defined in `o-button-theme.scss`), in case you need to colour your own Material button like the framework ones:

```html
<button mat-stroked-button class="o-button--importance-primary">…</button>
<button mat-stroked-button class="o-button--importance-warn">…</button>
<button mat-stroked-button class="o-button--importance-default">…</button>
```

> If in v15 you used classes such as `o-button-primary`, `o-button-danger` or `o-button-default` on dialog/custom buttons, migrate to `o-button--importance-primary` / `o-button--importance-warn` / `o-button--importance-default` respectively.

### 18.8 App-wide configuration (`O_ACTION_STYLES_CONFIG`)

Instead of repeating `[action-styles]` on every component, you can set the defaults **once** for the whole application through an injection token. Useful for branding/consistency.

```typescript
import { provideOntimizeWeb, provideOActionStyles } from 'ontimize-web-ngx';

bootstrapApplication(AppComponent, {
  providers: [
    provideOntimizeWeb(CONFIG),
    provideOActionStyles({
      // baseline for ALL actions (replaces outline + default)
      default: { variant: 'flat' },
      // per-attr overrides, app-wide
      actions: {
        insert: { variant: 'flat', importance: 'primary' },
        delete: { importance: 'warn' }
      }
    }),
  ]
});
```

In an `AppModule` (NgModule) it is the same, inside `providers: [ provideOActionStyles({ … }) ]`. If you prefer not to use the helper, provide the token directly:

```typescript
import { O_ACTION_STYLES_CONFIG } from 'ontimize-web-ngx';

{ provide: O_ACTION_STYLES_CONFIG, useValue: { actions: { insert: { variant: 'flat' } } } }
```

| Key | Effect |
|---|---|
| `default` | Base style applied to **all** actions when nothing else defines it (e.g. `{ variant: 'flat' }` makes every button flat). |
| `actions[attr]` | **Per-action** default across the app (e.g. every `insert` flat, every `delete` warn). |

**Full precedence** (highest to lowest), resolved field by field:

| Level | Source |
|---|---|
| 1 | Instance `[action-styles]` (template) |
| 2 | Token `actions[attr]` (app-wide per attr) |
| 3 | Component auto-rules (create action → `primary`) |
| 4 | Token `default` (app-wide baseline) |
| 5 | Framework default (`outline + default`) |

So a component's own `[action-styles]` **always wins** over the token for that instance; the per-attr token (level 2) can override even the automatic primary highlight of the create button; and the token's `default` (level 4) does not override that automatic highlight (it sits below the auto-rules).

> The exact global equivalent of `[action-styles]="{ insert: { variant: 'flat' } }"` on a component is `provideOActionStyles({ actions: { insert: { variant: 'flat' } } })`. Use `default` only if you want the variant/importance to apply to **all** actions, not just insert.

### 18.9 `flat` + `default` action: neutral solid button (and how to recolour it)

In Material 3, a filled button (`mat-flat-button`) with no colour takes the **primary** tone by default. So that a `flat` action with `importance: default` does not look primary, the framework paints it as a **dark neutral solid button** (charcoal `#2C2A29` with white text/icon) through the `.o-action--filled-default` class, and keeps it **dark in both light and dark mode** (an adaptive token such as `inverse-surface` would flip to light in dark mode).

Only `flat` is neutralised. The `fab` / `mini-fab` variants — including the floating insert FAB of `o-list` / `o-grid` — **keep Material's default background**.

**Customise the colour** (e.g. to your brand's neutral): use the indirection tokens in `:root`, **not** `--mdc-filled-button-container-color` directly:

```scss
:root {
  --o-action-filled-default-bg: #1b1b1b;   // container
  --o-action-filled-default-fg: #ffffff;   // text + icon
}
```

> **Why the indirection tokens and not the MDC token directly**: the dark theme re-emits `.o-action--filled-default` under `.o-dark` (specificity `0,2,0`), so a `.o-action--filled-default { --mdc-filled-button-container-color: … }` (`0,1,0`) would lose in dark mode. The `--o-action-filled-default-bg/-fg` tokens, defined in `:root` and inherited, resolve the same way in both modes.

> This applies to `flat` + `default` in `o-button`, `o-table-button` and the `o-form` / `o-list` / `o-grid` toolbars. For `flat` + `primary` / `warn` the colour goes to the container through Material's palette (`[color]`), not through these tokens.

### 18.10 Action label configuration — `label`

`OActionStyle` includes a third field, `label`, which configures the action **text** with the same mechanism — and the same precedence — as `variant` and `importance`. This lets you rename the text of a built-in button (e.g. change "Add" to "New customer") without touching translations or wrapping the action in an `o-button`.

```html
<!-- Change the insert text without touching variant/importance -->
<o-list [action-styles]="{ insert: { label: 'New customer' } }">
```

`label` accepts both a literal and a translation key — it is always resolved with `oTranslate`, which shows the literal as is when the key is not found in the translation bundle.

Each component exposes a new `getActionLabel(attr)` method (next to `getActionVariant` / `getActionImportanceClass`) and resolves the text of its built-in buttons through it instead of a hardcoded translation key. The defaults per `attr` (the component's automatic rule, level 3 of the precedence) are the same texts version 15 displayed — so no existing app sees a text change unless it configures `label` explicitly:

| Component | `attr` → default text |
|---|---|
| `o-form` / `o-form` toolbar | `undo`→`UNDO`, `refresh`→`REFRESH`, `insert`→`ADD`, `edit`→`EDIT`, `delete`→`DELETE`, `update`→`SAVE`, `cancel`→`CANCEL` |
| `o-table` | `insert`→`TABLE.BUTTONS.ADD`, `refresh`→`TABLE.BUTTONS.REFRESH`, `delete`→`TABLE.BUTTONS.DELETE` |
| `o-list` / `o-grid` | `insert`→`ADD`, `refresh`→`REFRESH`, `delete`→`DELETE` (`o-grid` has no `delete` button) |
| `o-tree` | `insert`→`INSERT`, `refresh`→`REFRESH`, `delete`→`DELETE` |

> **`o-form` confirm button**: it always shows the save icon and the `SAVE` text, in both INSERT and UPDATE / editable-detail mode; in version 15 it always showed the check icon and the `INSERT` text, whatever the mode. It resolves its text by `attr=update` in **both** modes, so a `label` override on `action-styles.update` affects this button in both modes, while one on `action-styles.insert` does not. The button's `attr` HTML attribute (used for `importance`/colour and for CSS/E2E hooks) still alternates `insert`/`update` per mode — only the icon and the text are unified. If your app depended on that button reading `INSERT` (E2E tests, CSS), update it to `SAVE`.

The global configuration also supports `label`, just like `variant` and `importance`:

```typescript
provideOActionStyles({
  actions: {
    insert: { label: 'TABLE.BUTTONS.NEW' } // renames the "create" text across the app
  }
})
```

**Projected `o-button`**: if you do not set `label`, an `o-button` (or `o-table-button`) projected inside a host resolves its text like its `variant`/`importance` — by its `attr`, through `OActionStyleProvider` — or, outside a host, from `O_ACTION_STYLES_CONFIG`. An explicit `label` on the button always wins:

```html
<o-table entity="invoices" [action-styles]="{ export: { label: 'Export invoice' } }">
  <o-table-button attr="export" icon="download" (onClick)="export()"></o-table-button>
  <!-- the export button shows "Export invoice" with no extra config -->
</o-table>
```

---

## 19. Other changes

### 19.1 `o-button`: `aria-label` for screen readers

`o-button` now exposes an accessible name through `aria-label`, essential for icon-only buttons. It is additive (no changes required), but you can customise it:

```html
<!-- Icon-only button: with no label, the accessible name falls back to attr → icon -->
<o-button attr="refresh" icon="refresh"></o-button>

<!-- Explicit accessible name (translated with oTranslate) -->
<o-button icon="delete" aria-label="BUTTONS.DELETE"></o-button>
```

Accessible name precedence: explicit `aria-label` → `label` → `attr` → icon name.

### 19.2 `o-date-input`: `getValue()` no longer converts a `Date`

In version 15, `getValue()` returned a timestamp whenever the stored value was a `Date`, whatever the `value-type` was. In version 18 it returns the stored value as is, like every other input.

This only affects inputs that hold a `Date`, typically those with `value-type="date"`. If your code expects a number, convert it yourself:

```typescript
// Before: number, even with value-type="date"
const startTime: number = this.startDate.getValue();

// After: Date with value-type="date"
const startTime: number = this.startDate.getValue()?.getTime();
```

The other types (`timestamp`, `string` and `iso-8601`) are not affected.

### 19.3 `o-table`: `empty-cell` class based on the displayed content

The `empty-cell` class (which reserves a minimum height for empty cells) is now applied based on the **displayed** content, not on the raw `row[column.name]` value. Action columns and columns not bound to a data field are never marked as empty, and for columns with a renderer the formatted value is evaluated. Internal change; no action required unless your own CSS relied on the previous behaviour.

---

## 20. Luxon as the default date engine

### 20.1 What changes

[Luxon](https://moment.github.io/luxon/) becomes the framework's **default** date engine, replacing moment.js. `o-date-input`, `o-daterange-input`, `o-hour-input`, `o-time-input`, `o-table-cell-editor-date`/`-time`, the `o-table` filter-by-column dialog and the date/time renderers (table, combo, list-picker) now use Luxon internally, as do `Util.parseByValueType` and the year/month grouping of `o-table`.

**moment.js is not removed.** `MomentService`, `OMomentPipe`/`oMoment` and `OntimizeMomentDateAdapter` (with its format factory `OntimizeMatDateFormats`/`dateFormatFactory`) are marked `@deprecated` but keep working exactly as before — moment.js is still a real dependency of the package for those who use them explicitly.

For most apps that do **not** customise the date format, this is transparent: `o-date-input`/`o-daterange-input` keep working with their localized default format, now resolved by Luxon instead of moment. You only need to act if:
- You pass an explicit `format`/`value-format` built with moment tokens.
- You have a `[date-class]` callback that calls `Moment` methods — see [20.3](#203-date-class-still-works-but-receives-a-different-object).
- You used `o-daterange-legacy-input` (`date-range-legacy`) — see [20.4](#204-o-daterange-legacy-input-removed--breaking).
- You use `oMoment`, `MomentService` or `moment()` in your own code — see [20.7](#207-migrating-your-application-code-from-momentjs-to-luxon).

### 20.2 Moment → Luxon format token equivalences

If you build a `format` (`o-date-input`, `o-table-cell-editor-date`, date/time renderers) or `value-format` (`o-calendar` from extra-components) with moment tokens, translate them to Luxon — the day and year tokens **change from upper case to lower case**, the month stays the same:

| Meaning | Moment token | Luxon token |
|---|---|---|
| Localized short date (macro) | `L` | `D` |
| Localized long date (macro) | `LL` | `DD` |
| Year, 4 digits | `YYYY` | `yyyy` |
| Month, 2 digits | `MM` | `MM` (unchanged) |
| Day of month, 2 digits | `DD` | `dd` |
| Hour 24h, 2 digits | `HH` | `HH` (unchanged) |
| Hour 12h, 2 digits | `hh` | `hh` (unchanged) |
| Minutes, 2 digits | `mm` | `mm` (unchanged) |
| Meridiem am/pm | `a` | `a` (unchanged) |

```diff
- <o-date-input format="LL" ...></o-date-input>
+ <o-date-input format="DD" ...></o-date-input>

- <o-daterange-input format="DD/MM/YYYY" value-type="string" ...></o-daterange-input>
+ <o-daterange-input format="dd/MM/yyyy" value-type="string" ...></o-daterange-input>
```

The default value of `format`/`oformat` in every component changed from `'L'` (moment) to `'D'` (Luxon) — if you did not customise the format, there is nothing to do.

> A moment format left untranslated does **not** throw an error — it renders a wrong value. For example, Luxon reads `DD` as the localized date and `L` as the month number. Check the full [Luxon table of tokens](https://moment.github.io/luxon/#/formatting?id=table-of-tokens).

### 20.3 `[date-class]` still works, but receives a different object

`DateCustomClassFunction` (the type of the `[date-class]` input of `o-date-input`/`o-daterange-input`) changed its parameter type from `Moment` to `any`, precisely so as not to break anyone: an existing callback annotated `(date: Moment) => ...` still compiles. But at **runtime** the object received depends on the active adapter:

- With the default adapter (`OntimizeLuxonDateAdapter`, Luxon) you receive a Luxon `DateTime`.
- If you explicitly provide `OntimizeMomentDateAdapter` (see [20.5](#205-choosing-the-adapter-luxon-or-momentjs--provideodateadapter)) you receive a `Moment`.

If your `[date-class]` calls moment methods (`.date()`, `.month()`, `.isoWeekday()`...) on the parameter, it fails at runtime with the Luxon adapter active — switch to the equivalent Luxon API:

```diff
- customDateClass = (m: Moment) => {
-   const date = m.date();
-   return (date === 1) ? 'example-custom-date-class' : undefined;
- }
+ customDateClass = (dt: DateTime) => {
+   return (dt.day === 1) ? 'example-custom-date-class' : undefined;
+ }
```

### 20.4 `o-daterange-legacy-input` removed — **breaking**

The already deprecated `o-daterange-legacy-input` component (`ODateRangeLegacyInputComponent`, `ODateRangeLegacyInputModule`, its directive and config) is removed from the framework. Use `o-daterange-input` — its date API is equivalent and already supports ranges, format, `value-type` and `[date-class]`.

### 20.5 Choosing the adapter (Luxon or moment.js) — `provideODateAdapter`

The framework's date components resolve their `DateAdapter` / `MAT_DATE_FORMATS` from the **`O_DATE_ADAPTER`** injection token (`'luxon' | 'moment'`, Luxon when not provided). The `provideODateAdapter(...)` helper lets you choose the adapter **without changing anything else** — the components work the same with both:

```typescript
import { provideODateAdapter } from 'ontimize-web-ngx';

// Whole app (standalone)
bootstrapApplication(AppComponent, {
  providers: [
    provideOntimizeWeb(CONFIG),
    provideODateAdapter('moment'),
    provideRouter(routes),
  ]
});

// Whole app (NgModule): add provideODateAdapter('moment') to the AppModule providers

// A single scope only: a route (the Route's providers) or any ancestor component
@Component({
  // ...
  providers: [provideODateAdapter('moment')]
})
export class LegacyDatesSectionComponent { /* the <o-date-input>s in this subtree use moment */ }
```

It affects: `o-date-input`, `o-daterange-input`, `o-time-input`, `o-table-cell-editor-date`/`-time`, the filter-by-column dialog, the date/time renderers (table/combo/list-picker, which format with `oMoment` instead of `oLuxon`) and the ambient `DateAdapter` for your own native datepickers (`OCustomMaterialModule` / `provideOntimizeWeb`).

Things to keep in mind when choosing `'moment'`:

- **Format tokens**: the `format`/`date-format`/`value-format` inputs are interpreted with the active adapter — with `'moment'` the default goes back to `'L'`/`'LL'` and your custom formats must use moment tokens (`'DD/MM/YYYY'`); with Luxon, Luxon tokens (`'dd/MM/yyyy'`). See [20.2](#202-moment--luxon-format-token-equivalences).
- **`[date-class]`**: the callback receives a `Moment` with `'moment'` and a Luxon `DateTime` with `'luxon'` (see [20.3](#203-date-class-still-works-but-receives-a-different-object)).
- The moment path is still **deprecated** (`OntimizeMomentDateAdapter`/`MomentService`/`OMomentPipe`): `provideODateAdapter('moment')` is a transition mechanism for apps with moment formats/callbacks that cannot be migrated all at once, not a long-term option.
- For standalone formatting/parsing logic in your own code you can still use `MomentService`/`OMomentPipe` (`oMoment`) directly, unchanged.

Working example in the playground: `main/inputs/02.date` → "Opting into moment.js explicitly" (an `o-date-input` with `provideODateAdapter('moment')` on the container component).

### 20.6 `o-calendar` (ontimize-web-ngx-extra-components)

With `value-type="string"`, `o-calendar` formats the boundaries of its date range filter with Luxon. Its default `value-format` is still `'L'`, a moment token that Luxon reads as the month number, so set it explicitly with Luxon tokens (table in [20.2](#202-moment--luxon-format-token-equivalences)):

```html
<o-calendar ... value-type="string" value-format="dd/MM/yyyy"></o-calendar>
```

The integration of `o-calendar` with `angular-calendar` (the rendering of the calendar itself) still uses moment.js internally, unchanged — it is not affected.

### 20.7 Migrating your application code from Moment.js to Luxon

The framework's date components need no changes. This section covers the moment.js code **in your own application**: pipes, services and direct `moment` calls. If you cannot migrate everything at once, keep moment.js in part of the app with `provideODateAdapter('moment')` (see [20.5](#205-choosing-the-adapter-luxon-or-momentjs--provideodateadapter)) and migrate one section at a time.

#### Dependencies

`luxon` and `moment` are dependencies of `ontimize-web-ngx` and are installed automatically (for `@angular/material-luxon-adapter`, see section 2.2). If your own code imports Luxon, declare it as a direct dependency and add its typings (Luxon does not ship its own):

```bash
npm install luxon@^3.7.2
npm install --save-dev @types/luxon
```

#### `oMoment` pipe → `oLuxon`

`oLuxon` takes the same `{ format }` argument as `oMoment`, with Luxon tokens:

```diff
- {{ order.date | oMoment:{ format: 'DD/MM/YYYY' } }}
+ {{ order.date | oLuxon:{ format: 'dd/MM/yyyy' } }}
```

In standalone components, import `OLuxonPipe` instead of `OMomentPipe`. The argument interface `IMomentPipeArgument` becomes `ILuxonPipeArgument`.

#### `MomentService` → `LuxonService`

`LuxonService` has the same API as `MomentService` (`parseDate(value, format?, locale?)`, `load(locale)`, `getLocale()`) and is also kept in sync with the application language. Only the format tokens change:

```diff
- import { MomentService } from 'ontimize-web-ngx';
+ import { LuxonService } from 'ontimize-web-ngx';

  export class OrdersComponent {
-   private momentService = inject(MomentService);
+   private luxonService = inject(LuxonService);

    getLabel(value: number): string {
-     return this.momentService.parseDate(value, 'DD/MM/YYYY');
+     return this.luxonService.parseDate(value, 'dd/MM/yyyy');
    }
  }
```

#### Direct moment.js calls

Look for `import ... from 'moment'` and `moment(` in your code and replace them with the Luxon `DateTime` API:

| Moment.js | Luxon |
|---|---|
| `moment()` | `DateTime.now()` |
| `moment(jsDate)` | `DateTime.fromJSDate(jsDate)` |
| `moment(millis)` | `DateTime.fromMillis(millis)` |
| `moment(isoString)` | `DateTime.fromISO(isoString)` |
| `moment(text, 'DD/MM/YYYY')` | `DateTime.fromFormat(text, 'dd/MM/yyyy')` |
| `m.format('DD/MM/YYYY')` | `dt.toFormat('dd/MM/yyyy')` |
| `m.toDate()` / `m.valueOf()` | `dt.toJSDate()` / `dt.toMillis()` |
| `m.toISOString()` | `dt.toUTC().toISO()` |
| `m.isValid()` | `dt.isValid` (property) |
| `m.date()` / `m.month()` / `m.year()` | `dt.day` / `dt.month` / `dt.year` |
| `m.isoWeekday()` | `dt.weekday` (1 = Monday … 7 = Sunday) |
| `m.add(1, 'days')` / `m.subtract(1, 'months')` | `dt.plus({ days: 1 })` / `dt.minus({ months: 1 })` |
| `m.startOf('month')` / `m.endOf('day')` | `dt.startOf('month')` / `dt.endOf('day')` |
| `a.isBefore(b)` / `a.isAfter(b)` | `a < b` / `a > b` |
| `a.isSame(b, 'day')` | `a.hasSame(b, 'day')` |
| `b.diff(a, 'days')` | `b.diff(a, 'days').days` |
| `m.locale('es')` | `dt.setLocale('es')` |

Watch out for these differences:

- **Luxon objects are immutable.** `m.add(...)` modifies `m`, but `dt.plus(...)`, `minus`, `startOf`, `set` and `setLocale` return a **new** `DateTime` — assign the result (`dt = dt.plus({ days: 1 })`).
- **Months are 1-based** in Luxon (1 = January) and 0-based in moment.js (0 = January). Review every `month()` call and every month computed by hand.
- **Weeks start on Monday**: `startOf('week')` uses ISO weeks, while moment.js followed the locale. Use `startOf('week', { useLocaleWeeks: true })` to keep the locale-dependent behaviour.
- **Locale**: the framework keeps `LuxonService` in sync with the application language, but it does not change Luxon's global locale. When you create a `DateTime` yourself, pass the locale explicitly, e.g. `DateTime.fromMillis(value, { locale: this.luxonService.getLocale() })`.

The ambient `DateAdapter` provided by the framework is Luxon-based too. If your app uses its own `mat-datepicker`, its value is now a `DateTime` instead of a `Moment`, and any custom `MAT_DATE_FORMATS` you provide must use Luxon tokens.

#### Clean up

Once nothing in your code uses moment.js:

- Remove any `provideODateAdapter('moment')` you added during the transition.
- Remove `moment` from your app's `package.json` (`npm uninstall moment`). It stays installed as a dependency of `ontimize-web-ngx`.
- Keep `@angular/material-moment-adapter`: it is still a peerDependency of `ontimize-web-ngx`.

Finally, test the screens that show or edit dates: date and date range inputs, table date columns and their filters, and any date-based query sent to the server.

---

## 21. `o-form` closes the detail after saving — **breaking**

In version 18, an `o-form` closes its detail after a successful update, unless `stay-in-record-after-edit="yes"` is set.

`stay-in-record-after-edit` has always been documented with `no` as its default value, but version 15 ignored it on any form with `editable-detail="yes"`, which is also the default. In practice, almost every detail form stayed open after saving. Version 18 respects the input:

| `editable-detail` | `stay-in-record-after-edit` | After saving in v15 | After saving in v18 |
|---|---|---|---|
| `yes` (default) | not set | Stays in the record | **Closes the detail** |
| `yes` (default) | `yes` | Stays in the record | Stays in the record |
| `no` | not set | Closes the detail | Closes the detail |
| `no` | `yes` | Stays in the record | Stays in the record |

Nothing fails at compile time or at runtime: the only symptom is that the user is sent back to the list after saving. To keep the version 15 behaviour, set the input on the form:

```html
<!-- Before: stayed in the record because editable-detail defaults to yes -->
<o-form attr="customerDetail" service="customers" entity="customer" keys="CUSTOMERID">

<!-- After: ask for it explicitly -->
<o-form attr="customerDetail" service="customers" entity="customer" keys="CUSTOMERID"
  stay-in-record-after-edit="yes">
```

> It is set form by form: `O_FORM_GLOBAL_CONFIG` does not include it.

---

## 22. Custom components extending the form base classes — **breaking**

Ontimize input components no longer take `OFormComponent` as a constructor parameter. This only affects projects with **custom components** that extend `OFormDataComponent`, `OFormServiceComponent` or `OBooleanFormDataComponent`; apps that only use the framework's components need no changes.

**Before (v15):**
```typescript
@Component({ selector: 'my-custom-input', ... })
export class MyCustomInputComponent extends OFormDataComponent {
  constructor(
    @Optional() @Inject(forwardRef(() => OFormComponent)) form: OFormComponent,
    elRef: ElementRef,
    injector: Injector
  ) {
    super(form, elRef, injector);
  }
}
```

**After (v18):**
```typescript
@Component({ selector: 'my-custom-input', ... })
export class MyCustomInputComponent extends OFormDataComponent {
  constructor(elRef: ElementRef, injector: Injector) {
    super(elRef, injector);
  }
}
```

The base class resolves the parent form by itself with `inject(O_FORM_CONTEXT, { optional: true })`, through the new `IOFormParent` interface and the `O_FORM_CONTEXT` injection token. Remove the `@Optional() @Inject(forwardRef(() => OFormComponent))` parameter (and the `form` argument passed to `super(...)`) from every custom component that extends those classes.
