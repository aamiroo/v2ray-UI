/**
 * Nexroute - visual-only frontend
 * No proxy functionality, no network operations, no system changes.
 */

const MOCK_PROFILES = [
  {
    id: 1,
    active: true,
    type: "VLESS",
    remarks: "Sample Node - Tokyo",
    address: "example-tokyo.invalid",
    port: 443,
    transport: "ws",
    tls: "tls",
    group: "Sample Group A",
    delay: 128,
    speed: "",
    up: "0 B",
    down: "0 B",
    total: "0 B"
  },
  {
    id: 2,
    active: false,
    type: "VMess",
    remarks: "Sample Node - Frankfurt",
    address: "example-fra.invalid",
    port: 443,
    transport: "grpc",
    tls: "tls",
    group: "Sample Group A",
    delay: 214,
    speed: "",
    up: "0 B",
    down: "0 B",
    total: "0 B"
  },
  {
    id: 3,
    active: false,
    type: "Trojan",
    remarks: "Sample Node - Singapore",
    address: "example-sgp.invalid",
    port: 8443,
    transport: "tcp",
    tls: "tls",
    group: "Sample Group A",
    delay: 96,
    speed: "",
    up: "0 B",
    down: "0 B",
    total: "0 B"
  },
  {
    id: 4,
    active: false,
    type: "Shadowsocks",
    remarks: "Sample Node - US East",
    address: "example-use.invalid",
    port: 8388,
    transport: "tcp",
    tls: "",
    group: "Sample Group B",
    delay: 251,
    speed: "",
    up: "0 B",
    down: "0 B",
    total: "0 B"
  },
  {
    id: 5,
    active: false,
    type: "Hysteria2",
    remarks: "Sample Node - London",
    address: "example-lon.invalid",
    port: 443,
    transport: "udp",
    tls: "tls",
    group: "Sample Group B",
    delay: 189,
    speed: "",
    up: "0 B",
    down: "0 B",
    total: "0 B"
  },
  {
    id: 6,
    active: false,
    type: "WireGuard",
    remarks: "Sample Node - Local Lab",
    address: "10.0.0.2",
    port: 51820,
    transport: "udp",
    tls: "",
    group: "Sample Group B",
    delay: "",
    speed: "",
    up: "0 B",
    down: "0 B",
    total: "0 B"
  }
];

const state = {
  profiles: [...MOCK_PROFILES],
  selectedId: 1,
  activeGroup: "all",
  filter: "",
  tunEnabled: false,
  proxyMode: "clear", // clear | set | none | pac
  menuOpen: null
};

const els = {
  body: document.getElementById("profilesBody"),
  empty: document.getElementById("emptyState"),
  filter: document.getElementById("filterInput"),
  filterClear: document.getElementById("filterClear"),
  groupTabs: document.getElementById("groupTabs"),
  groupCount: document.getElementById("groupCount"),
  statusMsg: document.getElementById("statusMsg"),
  statusMsgText: document.getElementById("statusMsgText"),
  statusProxyText: document.getElementById("statusProxyText"),
  tunToggle: document.getElementById("tunToggle"),
  proxyPopup: document.getElementById("proxyPopup"),
  contextMenu: document.getElementById("contextMenu"),
  toast: document.getElementById("toast"),
  checkAll: document.getElementById("checkAll"),
  themeBtn: document.getElementById("btnTheme")
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function typeClass(type) {
  const t = String(type).toLowerCase();
  if (t === "vmess") return "type-vmess";
  if (t === "vless") return "type-vless";
  if (t === "trojan") return "type-trojan";
  if (t === "shadowsocks" || t === "ss") return "type-shadowsocks";
  if (t === "hysteria2") return "type-hysteria2";
  if (t === "wireguard") return "type-wireguard";
  return "";
}

function getVisibleProfiles() {
  const q = state.filter.trim().toLowerCase();
  return state.profiles.filter((p) => {
    const groupOk = state.activeGroup === "all" || slugGroup(p.group) === state.activeGroup;
    if (!groupOk) return false;
    if (!q) return true;
    const hay = [p.type, p.remarks, p.address, p.port, p.transport, p.tls, p.group]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

function slugGroup(name) {
  return String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function render() {
  const rows = getVisibleProfiles();
  els.body.innerHTML = rows.map((p) => {
    const selected = p.id === state.selectedId ? " selected" : "";
    const active = p.active ? " active-server" : "";
    const delay = p.delay === "" ? "" : String(p.delay);
    return `
      <tr data-id="${p.id}" class="${selected}${active}">
        <td class="col-check"><input type="checkbox" class="row-check" data-id="${p.id}" aria-label="Select row"></td>
        <td class="col-type"><span class="type-pill ${typeClass(p.type)}">${escapeHtml(p.type)}</span></td>
        <td class="col-remarks"><span class="remarks-wrap"><span class="remarks-text" title="${escapeHtml(p.remarks)}">${escapeHtml(p.remarks)}</span></span></td>
        <td class="col-address" title="${escapeHtml(p.address)}">${escapeHtml(p.address)}</td>
        <td class="col-port">${escapeHtml(p.port)}</td>
        <td class="col-transport">${escapeHtml(p.transport)}</td>
        <td class="col-tls ${p.tls ? "" : "muted"}">${escapeHtml(p.tls || "")}</td>
        <td class="col-sub" title="${escapeHtml(p.group)}">${escapeHtml(p.group)}</td>
        <td class="col-delay ${delay === "" ? "muted" : ""}">${escapeHtml(delay)}</td>
        <td class="col-speed muted">${escapeHtml(p.speed)}</td>
        <td class="col-today-up muted">${escapeHtml(p.up)}</td>
        <td class="col-today-down muted">${escapeHtml(p.down)}</td>
        <td class="col-total muted">${escapeHtml(p.total)}</td>
      </tr>
    `;
  }).join("");

  els.empty.classList.toggle("show", rows.length === 0);
  els.groupCount.textContent = rows.length + (rows.length === 1 ? " item" : " items");

  // Status message reflects active server
  const active = state.profiles.find((p) => p.active);
  if (active) {
    setStatus(`Active: ${active.remarks}`, "ok");
  } else {
    setStatus("Invalid configuration, please check or reselect", "warn");
  }
}

function setStatus(message, tone) {
  els.statusMsgText.textContent = message;
  const dot = els.statusMsg.querySelector(".status-dot");
  dot.className = "status-dot " + (tone === "ok" ? "status-dot-ok" : "status-dot-warn");
  els.statusMsg.style.color = tone === "ok" ? "var(--ok)" : "var(--warn)";
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => els.toast.classList.remove("show"), 1800);
}

function getPreferredTheme() {
  const stored = localStorage.getItem("nexroute-theme");
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isLight = theme === "light";
  if (els.themeBtn) {
    els.themeBtn.title = isLight ? "Switch to dark theme" : "Switch to light theme";
    els.themeBtn.setAttribute("aria-label", els.themeBtn.title);
    els.themeBtn.innerHTML = isLight
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  localStorage.setItem("nexroute-theme", next);
  applyTheme(next);
  showToast("Theme switched to " + next + " mode.");
}

function closeMenus() {
  document.querySelectorAll(".dropdown").forEach((d) => d.classList.remove("open"));
  document.querySelectorAll(".menu-item").forEach((m) => m.classList.remove("active"));
  state.menuOpen = null;
}

function openMenu(name, anchor) {
  const dropdown = document.getElementById("dropdown-" + name);
  if (!dropdown) return;
  const wasOpen = state.menuOpen === name;
  closeMenus();
  if (wasOpen) return;

  // Position dropdown under anchor
  const appRect = document.getElementById("app").getBoundingClientRect();
  const btnRect = anchor.getBoundingClientRect();
  dropdown.style.left = Math.max(8, btnRect.left - appRect.left) + "px";
  dropdown.style.top = (btnRect.bottom - appRect.top + 2) + "px";

  dropdown.classList.add("open");
  anchor.classList.add("active");
  state.menuOpen = name;
}

function closePopups() {
  els.proxyPopup.classList.remove("open");
  els.contextMenu.classList.remove("open");
}

function positionPopup(popup, x, y) {
  const app = document.getElementById("app");
  const rect = app.getBoundingClientRect();
  popup.style.left = x - rect.left + "px";
  popup.style.top = y - rect.top + "px";
  popup.classList.add("open");

  // Keep within app bounds
  requestAnimationFrame(() => {
    const pRect = popup.getBoundingClientRect();
    let left = x - rect.left;
    let top = y - rect.top;
    if (pRect.right > rect.right - 8) left = rect.width - pRect.width - 8;
    if (pRect.bottom > rect.bottom - 8) top = rect.height - pRect.height - 8;
    if (left < 8) left = 8;
    if (top < 8) top = 8;
    popup.style.left = left + "px";
    popup.style.top = top + "px";
  });
}

function updateProxyPopup() {
  els.proxyPopup.querySelectorAll(".popup-item").forEach((item) => {
    item.classList.toggle("selected", item.dataset.proxy === state.proxyMode);
  });
  const labels = {
    clear: "Clear system proxy",
    set: "Set system proxy",
    none: "Do not change system proxy",
    pac: "Set system proxy (PAC mode)"
  };
  els.statusProxyText.textContent = labels[state.proxyMode] || labels.clear;
}

function wireEvents() {
  // Menu bar
  document.querySelectorAll(".menu-item[data-menu]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openMenu(btn.dataset.menu, btn);
      closePopups();
    });
  });

  // Dropdown items (visual only)
  document.querySelectorAll(".dropdown .dd-item").forEach((item) => {
    item.addEventListener("click", () => {
      closeMenus();
      showToast("This is a visual demo interface. No action was performed.");
    });
  });

  // Reload / Promotion / Exit
  document.getElementById("btnReload").addEventListener("click", () => {
    closeMenus();
    closePopups();
    render();
    showToast("Reloaded (visual demo).");
  });

  document.getElementById("btnPromotion").addEventListener("click", () => {
    closeMenus();
    closePopups();
    showToast("Promotion link is not opened in this visual demo.");
  });

  document.getElementById("btnExit").addEventListener("click", () => {
    closeMenus();
    closePopups();
    showToast("Exit action is disabled in this visual demo.");
  });

  // Toolbar add button
  document.getElementById("btnAdd").addEventListener("click", () => {
    closePopups();
    showToast("Add-server dialog is not implemented in this visual demo.");
  });

  // Filter
  els.filter.addEventListener("input", (e) => {
    state.filter = e.target.value;
    render();
  });

  els.filter.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      state.filter = e.target.value;
      render();
      showToast("Filter applied.");
    }
    if (e.key === "Escape") {
      els.filter.value = "";
      state.filter = "";
      render();
    }
  });

  els.filterClear.addEventListener("click", () => {
    els.filter.value = "";
    state.filter = "";
    render();
    els.filter.focus();
  });

  // Group tabs
  els.groupTabs.addEventListener("click", (e) => {
    const tab = e.target.closest(".group-tab");
    if (!tab) return;
    state.activeGroup = tab.dataset.group;
    els.groupTabs.querySelectorAll(".group-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.group === state.activeGroup);
    });
    render();
  });

  // Table row selection / double-click
  els.body.addEventListener("click", (e) => {
    const row = e.target.closest("tr[data-id]");
    if (!row) return;
    if (e.target.closest(".row-check")) return;
    state.selectedId = Number(row.dataset.id);
    render();
  });

  els.body.addEventListener("dblclick", (e) => {
    const row = e.target.closest("tr[data-id]");
    if (!row) return;
    const id = Number(row.dataset.id);
    state.profiles = state.profiles.map((p) => ({ ...p, active: p.id === id }));
    state.selectedId = id;
    render();
    const active = state.profiles.find((p) => p.active);
    showToast("Active server set (visual demo): " + (active ? active.remarks : ""));
  });

  // Prevent checkbox from changing selection logic unexpectedly
  els.body.addEventListener("change", (e) => {
    if (e.target.classList.contains("row-check")) {
      // Visual only; no bulk action implemented.
    }
  });

  // Check all (visual only)
  els.checkAll.addEventListener("change", (e) => {
    const checked = e.target.checked;
    els.body.querySelectorAll(".row-check").forEach((cb) => { cb.checked = checked; });
  });

  // Context menu
  els.body.addEventListener("contextmenu", (e) => {
    const row = e.target.closest("tr[data-id]");
    if (!row) return;
    e.preventDefault();
    state.selectedId = Number(row.dataset.id);
    render();
    closeMenus();
    els.proxyPopup.classList.remove("open");
    positionPopup(els.contextMenu, e.clientX, e.clientY);
  });

  els.contextMenu.addEventListener("click", (e) => {
    const item = e.target.closest(".dd-item[data-action]");
    if (!item) return;
    const action = item.dataset.action;
    const selected = state.profiles.find((p) => p.id === state.selectedId);
    closePopups();

    if (action === "set-active" && selected) {
      state.profiles = state.profiles.map((p) => ({ ...p, active: p.id === selected.id }));
      render();
      showToast("Active server set (visual demo): " + selected.remarks);
      return;
    }

    if (action === "delete" && selected) {
      showToast("Delete is disabled in this visual demo.");
      return;
    }

    showToast("This is a visual demo interface. No action was performed.");
  });

  // TUN toggle (visual only)
  els.tunToggle.addEventListener("click", () => {
    state.tunEnabled = !state.tunEnabled;
    els.tunToggle.classList.toggle("on", state.tunEnabled);
    els.tunToggle.setAttribute("aria-checked", String(state.tunEnabled));
    showToast("Enable Tun: " + (state.tunEnabled ? "On" : "Off") + " (visual demo only)");
  });

  // System proxy popup
  document.getElementById("btnSystemProxy").addEventListener("click", (e) => {
    e.stopPropagation();
    closeMenus();
    els.contextMenu.classList.remove("open");
    const wasOpen = els.proxyPopup.classList.contains("open");
    closePopups();
    if (wasOpen) return;
    updateProxyPopup();
    const rect = e.currentTarget.getBoundingClientRect();
    positionPopup(els.proxyPopup, rect.left, rect.top - 8);
    // Open upward
    requestAnimationFrame(() => {
      const app = document.getElementById("app").getBoundingClientRect();
      const p = els.proxyPopup.getBoundingClientRect();
      els.proxyPopup.style.top = (rect.top - app.top - p.height - 6) + "px";
      els.proxyPopup.style.left = (rect.left - app.left) + "px";
    });
  });

  els.proxyPopup.addEventListener("click", (e) => {
    const item = e.target.closest(".popup-item[data-proxy]");
    if (!item) return;
    state.proxyMode = item.dataset.proxy;
    updateProxyPopup();
    closePopups();
    showToast("System proxy mode changed (visual demo only): " + els.statusProxyText.textContent);
  });

  // Global click to close menus/popups
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".dropdown") && !e.target.closest(".menu-item")) {
      closeMenus();
    }
    if (!e.target.closest(".popup") && !e.target.closest("#btnSystemProxy")) {
      els.proxyPopup.classList.remove("open");
    }
    if (!e.target.closest(".context-menu")) {
      els.contextMenu.classList.remove("open");
    }
  });

  // Escape closes
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenus();
      closePopups();
    }
  });

  // Theme toggle
  if (els.themeBtn) {
    els.themeBtn.addEventListener("click", () => {
      toggleTheme();
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(getPreferredTheme());
  wireEvents();
  updateProxyPopup();
  render();
});
