# Tinox-UI Component Gallery

A Vaadin-Sampler-style demo app for [Tinox](https://github.com/subnix-work/tinox)'s `tinox.core.ui` widget library: every widget, live and interactive, with its own source code sample.

## Layout

- `tinoxuidemo.catalog` — `CatalogEntry`/`ComponentCatalog`: the one list of every widget + category, driving both the sidebar and the page dispatch.
- `tinoxuidemo.ui` — reusable chrome: `Sidebar` (categorized nav), `DocPage` (title + description + live demo + source, shared by every page), `CodeBlock` (the syntax-highlighted code viewer, itself a `JsComponent`).
- `tinoxuidemo.pages` — one small class per widget (`ButtonPage`, `TextFieldPage`, `DataGridPage`, ...), each exposing `title()`/`description()`/`demo(...)`/`sourceCode()`.
- `tinoxuidemo.TinoxUiDemoApp` — the `@TinoxUIApp` orchestrator: all interactive state lives here as flat fields, dispatch delegates straight to the page classes above.
- `assets/codeblock.js` — the `<tinox-code>` custom element (lazy-loads highlight.js from cdnjs, registers a small Tinox grammar).

## Run

```bash
tinox install   # resolve tinox.core deps declared in tinox.toml
tinox run       # http://localhost:8480/
```

`src/Main.tnx` also starts a small companion `HttpServer` on port 8482 serving `assets/codeblock.js` — `@TinoxUIApp`'s own HTTP shell is compiler-generated and can't take extra routes, so the code viewer's JS module is loaded cross-port instead (see `tinoxuidemo.ui.CodeBlock`'s doc comment).

## Covered widgets (25)

Typography & Layout: Heading, Label, Spacer, VBox, HBox
Buttons & Links: Button, Link
Inputs & Forms: TextField, TextArea, NumberField, IntField, Checkbox, RadioGroup, Dropdown, DatePicker, FileUpload
Data Display: ProgressBar, Image, Notification, DataGrid
Overlays & Navigation: Tabs, Dialog, Accordion
Advanced: JsComponent, Html (raw)
