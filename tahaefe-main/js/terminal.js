/**
 * J.A.R.V.I.S. Core Blue — İnteraktif Mini CLI Terminali
 * ------------------------------------------------------
 * Desteklenen komutlar: help, about, skills, projects, contact, cv, clear, status
 * Bonus komutlar: mode, lang, diag, nehir, fenerbahce
 * Özellikler: Tıklanabilir hızlı komut butonları (chips), komut geçmişi (↑/↓),
 * Tab otomatik tamamlama, Ctrl+K kısayolu ve TR/EN uyumlu çıktı.
 */
(function () {
    const COMMANDS = ["help", "about", "skills", "projects", "contact", "cv", "status", "clear"];
    const history = [];
    let historyIdx = -1;
    let isOpen = false;
    let booted = false;

    function getLang() {
        return (window.JARVIS_APP && window.JARVIS_APP.getLang) ? window.JARVIS_APP.getLang() : "tr";
    }

    function getDict() {
        return window.JARVIS_I18N[getLang()] || window.JARVIS_I18N.tr;
    }

    function esc(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function getEls() {
        return {
            widget: document.getElementById("jarvis-terminal"),
            toggleBtn: document.getElementById("terminal-fab"),
            output: document.getElementById("terminal-output"),
            input: document.getElementById("terminal-input"),
            chips: document.getElementById("terminal-chips")
        };
    }

    function appendLine(html, cls) {
        const { output } = getEls();
        if (!output) return;
        const div = document.createElement("div");
        div.className = "term-line" + (cls ? " " + cls : "");
        div.innerHTML = html;
        output.appendChild(div);
        output.scrollTop = output.scrollHeight;
    }

    function appendLines(lines, cls) {
        lines.forEach((line) => appendLine(esc(line), cls));
    }

    function renderChips() {
        const { chips } = getEls();
        if (!chips) return;
        chips.innerHTML = COMMANDS.map(
            (cmd) => `<button type="button" class="term-chip" data-cmd="${cmd}">${cmd}</button>`
        ).join("");
        chips.querySelectorAll(".term-chip").forEach((btn) => {
            btn.addEventListener("click", () => {
                runCommand(btn.getAttribute("data-cmd"));
                const { input } = getEls();
                if (input) input.focus();
            });
        });
    }

    function printWelcome() {
        const dict = getDict();
        appendLine(`<span class="term-accent">[J.A.R.V.I.S. OS v3.0]</span> ${esc(dict.terminal.welcome)}`, "term-sys");
    }

    function runCommand(rawInput) {
        const trimmed = String(rawInput || "").trim();
        if (!trimmed) return;

        const cmd = trimmed.toLowerCase();
        const lang = getLang();
        const dict = getDict();
        const cfg = window.JARVIS_CONFIG;

        if (history[history.length - 1] !== trimmed) {
            history.push(trimmed);
        }
        historyIdx = history.length;

        appendLine(`<span class="term-prompt">taha@jarvis:~$</span> ${esc(trimmed)}`, "term-cmd");

        switch (cmd) {
            case "help":
            case "?":
                appendLines(dict.terminal.helpText, "term-info");
                break;

            case "about":
            case "whoami":
                appendLines(dict.terminal.aboutText, "term-info");
                break;

            case "skills":
                (window.JARVIS_SKILLS_DATA || []).forEach((s) => {
                    const tier = dict.skills.levels[s.level] || s.level.toUpperCase();
                    appendLine(
                        `<span class="term-accent">[${esc(tier)}]</span> ${esc(s.name[lang])} <span class="term-muted">(${s.percent}%) — ${esc(s.tools.slice(0, 4).join(", "))}</span>`,
                        "term-info"
                    );
                });
                break;

            case "projects":
            case "ls":
                (window.JARVIS_PROJECTS_DATA || []).forEach((p, idx) => {
                    appendLine(
                        `<span class="term-accent">[0${idx + 1}]</span> ${esc(p.title[lang])} <span class="term-muted">(${esc(p.category.toUpperCase())} · ${esc(p.version)})</span> <button type="button" class="term-inline-link" data-project-id="${esc(p.id)}">[${esc(dict.projects.inspectBtn)}]</button>`,
                        "term-info"
                    );
                });
                bindInlineProjectLinks();
                break;

            case "contact":
                appendLines(dict.terminal.contactText, "term-info");
                appendLine(
                    `<span class="term-accent">→</span> <a class="term-link" href="${esc(cfg.links.github)}" target="_blank" rel="noopener">GitHub</a> · <a class="term-link" href="${esc(cfg.links.linkedin)}" target="_blank" rel="noopener">LinkedIn</a> · <a class="term-link" href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a>`,
                    "term-info"
                );
                const commEl = document.getElementById("comm-link-section");
                if (commEl) {
                    commEl.scrollIntoView({ behavior: "smooth", block: "center" });
                }
                break;

            case "cv":
            case "resume":
            case "dossier": {
                const cvUrl = lang === "en" ? cfg.links.cvEn : cfg.links.cvTr;
                appendLine(esc(dict.terminal.cvTriggered), "term-ok");
                appendLine(
                    `<a class="term-link" href="${esc(cfg.links.cvTr)}" download>📄 CV (TR · PDF)</a> &nbsp;|&nbsp; <a class="term-link" href="${esc(cfg.links.cvEn)}" download>📄 CV (EN · PDF)</a>`,
                    "term-info"
                );
                // İndirmeyi tetikle
                const a = document.createElement("a");
                a.href = cvUrl;
                a.setAttribute("download", "");
                document.body.appendChild(a);
                a.click();
                a.remove();
                break;
            }

            case "status": {
                const timeStr = document.getElementById("hud-time")?.textContent || "--:--:--";
                const cpuStr = document.getElementById("hud-cpu")?.textContent || "--";
                const ramStr = document.getElementById("hud-ram")?.textContent || "--";
                const weatherStr = window.JARVIS_WEATHER ? window.JARVIS_WEATHER.getSummary() : "--";
                const modeStr = document.body.classList.contains("clean-mode") ? "CLEAN MODE" : "HUD MODE (CLASSIC BLUE)";
                appendLines([
                    `■ INTERFACE : Mark XIX // ${modeStr}`,
                    `■ LANGUAGE  : ${lang.toUpperCase()}`,
                    `■ TIME      : ${timeStr}`,
                    `■ LOCATION  : ${cfg.location.city} (${cfg.location.coordsLabel})`,
                    `■ WEATHER   : ${weatherStr}`,
                    `■ RESOURCES : CPU ${cpuStr} | RAM ${ramStr}`,
                    `■ NETWORK   : ${navigator.onLine ? "ONLINE ●" : "OFFLINE (CACHE STANDBY)"}`
                ], "term-ok");
                break;
            }

            case "clear":
            case "cls": {
                const { output } = getEls();
                if (output) output.innerHTML = "";
                break;
            }

            case "mode":
                if (window.JARVIS_APP && window.JARVIS_APP.toggleMode) {
                    window.JARVIS_APP.toggleMode();
                    const isClean = document.body.classList.contains("clean-mode");
                    appendLine(`■ MODE SWITCHED → ${isClean ? "CLEAN MODE" : "HUD MODE"}`, "term-ok");
                }
                break;

            case "lang":
                if (window.JARVIS_APP && window.JARVIS_APP.toggleLang) {
                    window.JARVIS_APP.toggleLang();
                    appendLine(`■ LANGUAGE SWITCHED → ${getLang().toUpperCase()}`, "term-ok");
                }
                break;

            case "diag":
            case "jarvis":
                if (typeof window.sistemKontrol === "function") {
                    window.sistemKontrol();
                    appendLine("■ Running J.A.R.V.I.S. System Diagnostic...", "term-ok");
                }
                break;

            case "nehir":
                appendLine(esc(dict.terminal.easterNehir), "term-pink");
                break;

            case "fenerbahce":
            case "fb":
                appendLine(esc(dict.terminal.easterFb), "term-ok");
                break;

            case "exit":
            case "close":
                close();
                break;

            default:
                appendLine(esc(dict.terminal.unknownCmd.replace("{cmd}", trimmed)), "term-err");
                break;
        }
    }

    function bindInlineProjectLinks() {
        const { output } = getEls();
        if (!output) return;
        output.querySelectorAll(".term-inline-link:not([data-bound])").forEach((btn) => {
            btn.setAttribute("data-bound", "1");
            btn.addEventListener("click", () => {
                const id = btn.getAttribute("data-project-id");
                if (window.JARVIS_APP && window.JARVIS_APP.openProjectModal) {
                    window.JARVIS_APP.openProjectModal(id);
                }
            });
        });
    }

    function open() {
        const { widget, toggleBtn, input } = getEls();
        if (!widget) return;
        isOpen = true;
        widget.classList.add("open");
        widget.setAttribute("aria-hidden", "false");
        if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
        if (!booted) {
            booted = true;
            printWelcome();
        }
        setTimeout(() => {
            if (input) input.focus();
        }, 120);
    }

    function close() {
        const { widget, toggleBtn } = getEls();
        if (!widget) return;
        isOpen = false;
        widget.classList.remove("open");
        widget.setAttribute("aria-hidden", "true");
        if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
    }

    function toggle() {
        if (isOpen) close();
        else open();
    }

    function updateLabels() {
        const dict = getDict();
        const titleEl = document.getElementById("terminal-title");
        const { input } = getEls();
        if (titleEl) titleEl.textContent = dict.terminal.title;
        if (input) input.placeholder = dict.terminal.placeholder;
    }

    function init() {
        const { toggleBtn, input } = getEls();
        const closeBtn = document.getElementById("terminal-close-btn");
        const topTermBtn = document.getElementById("top-terminal-btn");
        const form = document.getElementById("terminal-form");

        renderChips();
        updateLabels();

        if (toggleBtn) toggleBtn.addEventListener("click", toggle);
        if (topTermBtn) topTermBtn.addEventListener("click", toggle);
        if (closeBtn) closeBtn.addEventListener("click", close);

        if (form) {
            form.addEventListener("submit", (e) => {
                e.preventDefault();
                if (!input) return;
                const val = input.value;
                input.value = "";
                runCommand(val);
            });
        }

        if (input) {
            input.addEventListener("keydown", (e) => {
                if (e.key === "ArrowUp") {
                    e.preventDefault();
                    if (history.length > 0 && historyIdx > 0) {
                        historyIdx--;
                        input.value = history[historyIdx];
                    }
                } else if (e.key === "ArrowDown") {
                    e.preventDefault();
                    if (historyIdx < history.length - 1) {
                        historyIdx++;
                        input.value = history[historyIdx];
                    } else {
                        historyIdx = history.length;
                        input.value = "";
                    }
                } else if (e.key === "Tab") {
                    e.preventDefault();
                    const cur = input.value.trim().toLowerCase();
                    if (!cur) return;
                    const match = COMMANDS.find((c) => c.startsWith(cur));
                    if (match) input.value = match;
                }
            });
        }

        document.addEventListener("keydown", (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                toggle();
            } else if (e.key === "Escape" && isOpen) {
                close();
            }
        });
    }

    window.JARVIS_TERMINAL = {
        init,
        open,
        close,
        toggle,
        runCommand,
        updateLabels
    };
})();
