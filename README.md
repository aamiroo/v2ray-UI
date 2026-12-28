# Nexroute

<p align="center">
  <img src="assets/logo.svg" alt="Nexroute logo" width="96">
</p>

<p align="center">
  A desktop-style web interface for managing and reviewing server connection profiles, built with HTML, CSS, and vanilla JavaScript.
</p>

## Overview

Nexroute is a standalone front-end interface project that presents a desktop-inspired workspace for connection profile management. It includes a menu-driven command layout, a filterable profile table, group tabs, context actions, and a status bar with local session controls.

The current project is a visual interface implementation. It demonstrates layout, interaction patterns, and local UI state behavior without performing network connections or system-level configuration changes.

## Features

### Workspace layout
- Desktop-style application frame with a title bar and project logo.
- Menu bar with **Configuration**, **SubscriptionGroup**, **Settings**, and **Help** menus.
- Toolbar actions for reload, add, filter, sort, and speed-test controls (visual/demo actions).
- Subscription group tabs (**All**, **Sample Group A**, **Sample Group B**) with a visible item count.
- Profile table with columns for selection, type, remarks, address, port, transport, TLS, sub group, delay, speed, today's upload/download, and total.

### Profile interactions
- Preloaded sample profile entries for common protocol labels (VLESS, VMess, Trojan, Shadowsocks, Hysteria2, and WireGuard).
- Row selection by click.
- Double-click a row or use the context menu to mark a profile as active in the interface.
- Active-profile indicator and status message updates.
- Right-click context menu with profile actions (set active, edit, duplicate, share, latency/speed test, delete) presented as demo interactions.
- Text filter across visible profile fields.
- Clear/reset filter control, **Enter** to apply, and **Escape** to clear.
- Select-all checkbox for visible rows.

### Status and session controls
- Local inbound display (`[mixed:10808]`).
- **EnableTun** toggle with on/off visual state.
- System proxy mode selector with options:
  - Clear system proxy
  - Set system proxy
  - Do not change system proxy
  - Set system proxy (PAC mode)
- Status area reflecting the current active profile.
- Toast notifications for demo actions.

### Theme support
- Dark and light themes.
- Theme toggle button in the toolbar.
- The selected theme is stored in browser local storage.
- When no saved preference exists, the interface follows the system color-scheme preference.

## Technology Stack

| Layer | Implementation |
|---|---|
| Markup | HTML (`index.html`) |
| Styling | CSS (`styles.css`) |
| Behavior | Vanilla JavaScript (`script.js`) |
| Branding asset | SVG logo (`assets/logo.svg`, primary) and PNG alternative (`assets/logo.png`) |

No build step, package manager, or external runtime dependency is required by the project files.

## Project Structure

```text
.
├── assets/
│   ├── logo.svg        # Primary project logo (SVG)
│   └── logo.png        # Alternative logo asset (PNG)
├── index.html          # Interface markup
├── script.js           # Sample data and UI interaction logic
├── styles.css          # Theme styles and layout
└── README.md           # Project documentation
```

## Running Locally

This is a static front-end project and can be opened directly in a browser.

### Option 1: Open the file directly

1. Download or copy the project files to a local folder.
2. Open `index.html` in a modern desktop browser.

### Option 2: Serve the folder with a local static server

From the project root, start any static file server you have available and open the local address it provides.

Example (if Python is installed):

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Usage Notes

- Profile rows are sample data defined in `script.js`.
- Menu items, toolbar buttons, context-menu actions, and session controls update local UI state or display demo notifications.
- The filter matches text across profile fields such as type, remarks, address, port, transport, TLS, and group.
- Theme preference is saved locally in the browser when the theme toggle is used.

## Limitations

- **Visual/demo scope:** the interface does not implement real connection, subscription, routing, or configuration management backends.
- **No network operations:** no servers are contacted, tested, imported, or connected.
- **No system changes:** proxy, TUN, administrator, backup/restore, and update actions are not performed.
- **No persistence for profile data:** profile edits, active selection, filter state, and toggle state are not saved as application data.
- **Desktop-oriented layout:** the main workspace uses a wide desktop layout (minimum app width: 1100px). The status bar wraps on narrower widths, but the interface is primarily intended for desktop viewing.


## License

GameStat is licensed under the **GPL-3.0 License**.

See the [LICENSE](LICENSE) file for details.
