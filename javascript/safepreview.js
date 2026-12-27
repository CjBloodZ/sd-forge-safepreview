(function () {
    "use strict";

    const STORAGE_KEY = "safepreview_enabled";
    const ACTIVE_CLASS = "safepreview-active";
    const RADIUS_VAR = "--safepreview-radius";
    const DEFAULT_STRENGTH = 35;
    const MAX_BLUR_PX = 60;

    const PANELS = [
        {
            name: "txt2img",
            galleryContainerSelector: "#txt2img_gallery_container",
        },
        {
            name: "img2img",
            galleryContainerSelector: "#img2img_gallery_container",
        },
        {
            name: "extras",
            galleryContainerSelector: "#extras_gallery_container",
        },
    ];

    function appRoot() {
        return typeof gradioApp === "function" ? gradioApp() : document;
    }

    function readEnabled() {
        try {
            return localStorage.getItem(STORAGE_KEY) === "1";
        } catch (_err) {
            return false;
        }
    }

    function writeEnabled(enabled) {
        try {
            localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
        } catch (_err) {
            // ignore storage errors
        }
    }

    function getStrengthPercent() {
        const raw =
            typeof opts !== "undefined" && opts && typeof opts === "object"
                ? opts.safepreview_strength
                : undefined;
        if (raw === undefined || raw === null || raw === "") {
            return DEFAULT_STRENGTH;
        }
        const num = Number(raw);
        if (!Number.isFinite(num)) {
            return DEFAULT_STRENGTH;
        }
        return Math.min(100, Math.max(0, Math.round(num)));
    }

    function strengthToPx(percent) {
        if (percent <= 0) {
            return 0;
        }
        return Math.round((percent / 100) * MAX_BLUR_PX * 10) / 10;
    }

    function buildTooltip(strength) {
        return `Apply Gaussian blur to generated previews (${strength}%). Configure in Settings → SafePreview`;
    }

    function applyBlurState() {
        const enabled = readEnabled();
        const strength = getStrengthPercent();
        const radiusPx = strengthToPx(strength);
        const shouldBlur = enabled && radiusPx > 0;
        const radiusValue = `${radiusPx}px`;

        const docEl = document.documentElement;
        if (docEl.style.getPropertyValue(RADIUS_VAR) !== radiusValue) {
            docEl.style.setProperty(RADIUS_VAR, radiusValue);
        }

        if (document.body) {
            if (document.body.classList.contains(ACTIVE_CLASS) !== shouldBlur) {
                document.body.classList.toggle(ACTIVE_CLASS, shouldBlur);
            }
        }

        const root = appRoot();
        const tooltip = buildTooltip(strength);
        const pctText = `${strength}%`;

        for (const panel of PANELS) {
            const cb = root.querySelector(`#safepreview_cb_${panel.name}`);
            if (cb) {
                if (cb.checked !== enabled) {
                    cb.checked = enabled;
                }
                if (cb.getAttribute("aria-label") !== tooltip) {
                    cb.setAttribute("aria-label", tooltip);
                }
            }
            const label = root.querySelector(`#safepreview_label_${panel.name}`);
            if (label && label.title !== tooltip) {
                label.title = tooltip;
            }
            const pct = root.querySelector(`#safepreview_pct_${panel.name}`);
            if (pct && pct.textContent !== pctText) {
                pct.textContent = pctText;
            }
        }
    }

    function buildToggleBar(panel) {
        const bar = document.createElement("div");
        bar.id = `safepreview_bar_${panel.name}`;
        bar.className = "safepreview-bar";
        bar.dataset.safepreviewTab = panel.name;

        const label = document.createElement("label");
        label.id = `safepreview_label_${panel.name}`;
        label.className = "safepreview-switch";

        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.id = `safepreview_cb_${panel.name}`;
        cb.checked = readEnabled();

        const text = document.createElement("span");
        text.className = "safepreview-label";
        text.textContent = "SafePreview";

        const pct = document.createElement("span");
        pct.id = `safepreview_pct_${panel.name}`;
        pct.className = "safepreview-pct";
        pct.textContent = `${getStrengthPercent()}%`;

        const tooltip = buildTooltip(getStrengthPercent());
        label.title = tooltip;
        cb.setAttribute("aria-label", tooltip);

        cb.addEventListener("change", () => {
            writeEnabled(Boolean(cb.checked));
            applyBlurState();
        });

        label.appendChild(cb);
        label.appendChild(text);
        label.appendChild(pct);
        bar.appendChild(label);

        return bar;
    }

    function mountPanelToggle(root, panel) {
        const galleryContainer = root.querySelector(panel.galleryContainerSelector);
        if (!galleryContainer || !galleryContainer.parentElement) {
            return;
        }

        let bar = root.querySelector(`#safepreview_bar_${panel.name}`);
        if (!bar) {
            bar = buildToggleBar(panel);
        }

        if (
            bar.parentElement !== galleryContainer.parentElement ||
            bar.nextElementSibling !== galleryContainer
        ) {
            galleryContainer.parentElement.insertBefore(bar, galleryContainer);
        }
    }

    function syncAll() {
        const root = appRoot();
        for (const panel of PANELS) {
            mountPanelToggle(root, panel);
        }
        applyBlurState();
    }

    window.addEventListener("storage", (event) => {
        if (event.key === STORAGE_KEY) {
            applyBlurState();
        }
    });

    if (typeof onOptionsAvailable === "function") {
        onOptionsAvailable(applyBlurState);
    }
    if (typeof onOptionsChanged === "function") {
        onOptionsChanged(applyBlurState);
    }
    if (typeof onUiLoaded === "function") {
        onUiLoaded(syncAll);
    }
    if (typeof onAfterUiUpdate === "function") {
        onAfterUiUpdate(syncAll);
    }
    if (typeof onUiTabChange === "function") {
        onUiTabChange(syncAll);
    }
    if (document.readyState !== "loading") {
        syncAll();
    } else {
        document.addEventListener("DOMContentLoaded", syncAll);
    }
})();
