/**
 * J.A.R.V.I.S. Core Blue — İnteraktif Yetkinlik Radarı (radar.js)
 * ---------------------------------------------------------------
 * - Harici kütüphane olmadan saf SVG + Vanilla JS ile 5 eksenli (beşgen)
 *   neon mavi (#00bfff) HUD radar grafiği ve tarama (sweep) efekti çizer.
 * - Köşelere veya alt seçim butonlarına tıklandığında / üzerine gelindiğinde
 *   yan HUD bilgi panelini anlık günceller.
 * - Site diline (TR / EN) otomatik senkronize olur.
 */
(function () {
    const CX = 240;
    const CY = 208;
    const MAX_R = 112;
    const RINGS = [20, 40, 60, 80, 100];

    const UI_TEXT = {
        tr: {
            heading: "🎯 Yetkinlik Radarı",
            subtag: "5-EKSENLİ SİSTEM TELEMETRİSİ",
            toolsLabel: "SOMUT ARAÇLAR & TEKNOLOJİLER",
            hintText: "Detay için radar köşelerine veya butonlara tıklayın",
            axisPrefix: "EKSEN"
        },
        en: {
            heading: "🎯 Skill Radar Matrix",
            subtag: "5-AXIS SYSTEM TELEMETRY",
            toolsLabel: "CONCRETE TOOLS & STACK",
            hintText: "Hover or click any radar vertex or button to inspect",
            axisPrefix: "AXIS"
        }
    };

    // 5 Ana Eksen Verisi (TR / EN)
    const AXES = [
        {
            id: "hardware",
            icon: "⚡",
            score: 84,
            tier: { tr: "AKTİF DONANIM", en: "ACTIVE HARDWARE" },
            name: { tr: "Donanım & PCB", en: "Hardware & PCB" },
            svgLines: {
                tr: ["Donanım &", "PCB"],
                en: ["Hardware &", "PCB"]
            },
            desc: {
                tr: "Elektronik devre tasarımı, Proteus simülasyonları, 5V/güç dağıtım katmanları ve otonom su altı aracı (AUV) için saha koşullarına dayanıklı donanım mimarisi.",
                en: "Electronic circuit design, Proteus simulation, 5V/power distribution stages, and field-ready hardware architecture for Autonomous Underwater Vehicle (AUV) platforms."
            },
            tools: {
                tr: ["Proteus", "Devre Tasarımı", "5V Güç Dağıtımı", "AUV Elektroniği", "PCB Tasarımı", "Donanım Testi"],
                en: ["Proteus", "Circuit Design", "5V Power Distribution", "AUV Electronics", "PCB Layout", "Hardware Testing"]
            }
        },
        {
            id: "embedded",
            icon: "🔌",
            score: 86,
            tier: { tr: "ÇEKİRDEK ALAN", en: "CORE DOMAIN" },
            name: { tr: "Gömülü Sistemler", en: "Embedded Systems" },
            svgLines: {
                tr: ["Gömülü", "Sistemler"],
                en: ["Embedded", "Systems"]
            },
            desc: {
                tr: "Mikrodenetleyici tabanlı düşük seviye kontrol yazılımları, çoklu sensör entegrasyonu, motor/ESC sürüşü ve gerçek zamanlı AUV kontrol döngüleri.",
                en: "Microcontroller-based low-level firmware, multi-sensor integration, motor/ESC actuation, and real-time AUV control loops."
            },
            tools: {
                tr: ["Mikrodenetleyiciler", "Sensör Entegrasyonu", "AUV Kontrol", "C / C++", "ESC & İtici Sürüşü", "Seri İletişim"],
                en: ["Microcontrollers", "Sensor Integration", "AUV Control", "C / C++", "ESC & Thrusters", "Serial Comm"]
            }
        },
        {
            id: "software",
            icon: "💻",
            score: 90,
            tier: { tr: "ÇEKİRDEK ALAN", en: "CORE DOMAIN" },
            name: { tr: "Yazılım", en: "Software" },
            svgLines: {
                tr: ["Yazılım"],
                en: ["Software"]
            },
            desc: {
                tr: "Masaüstü arayüzler, veri tabanı mimarisi, otomasyon araçları ve modern web teknolojileriyle uçtan uca ölçeklenebilir yazılım geliştirme.",
                en: "End-to-end software development across desktop interfaces, relational databases, automation scripts, and responsive web applications."
            },
            tools: {
                tr: ["Python", "C#", "SQL", "HTML/CSS", "Otomasyon", "JavaScript", "PyQt5"],
                en: ["Python", "C#", "SQL", "HTML/CSS", "Automation", "JavaScript", "PyQt5"]
            }
        },
        {
            id: "cybersecurity",
            icon: "🛡️",
            score: 78,
            tier: { tr: "AKTİF GELİŞİM", en: "ACTIVE FOCUS" },
            name: { tr: "Siber Güvenlik", en: "Cybersecurity" },
            svgLines: {
                tr: ["Siber", "Güvenlik"],
                en: ["Cyber-", "security"]
            },
            desc: {
                tr: "Siber Vatan ekosistemi doğrultusunda açık kaynak istihbaratı (OSINT), ağ güvenliği, güvenlik duvarı mimarisi ve etik hacking temelleri üzerine uygulamalı analizler.",
                en: "Hands-on security analysis aligned with Siber Vatan training, covering OSINT, network defense, firewall fundamentals, and ethical hacking methodologies."
            },
            tools: {
                tr: ["Siber Vatan", "OSINT", "Ağ Güvenliği", "Etik Hacking", "Güvenlik Duvarı", "Sistem Analizi"],
                en: ["Siber Vatan", "OSINT", "Network Security", "Ethical Hacking", "Firewalls", "System Analysis"]
            }
        },
        {
            id: "ai",
            icon: "🧠",
            score: 88,
            tier: { tr: "ÇEKİRDEK ALAN", en: "CORE DOMAIN" },
            name: { tr: "Yapay Zekâ", en: "Artificial Intelligence" },
            svgLines: {
                tr: ["Yapay", "Zekâ"],
                en: ["Artificial", "Intelligence"]
            },
            desc: {
                tr: "Büyük dil modelleri (LLM) ile sesli ve otonom asistan sistemleri, yapay zekâ destekli iş akışları ve veri analizi odaklı akıllı uygulama mimarileri.",
                en: "Voice and autonomous assistant engineering powered by Large Language Models (LLMs), AI-assisted workflows, and data-driven application pipelines."
            },
            tools: {
                tr: ["AI Destekli Uygulamalar", "LLM Entegrasyonu", "Veri Analizi", "Groq / Llama", "Whisper STT", "Edge-TTS"],
                en: ["AI-Powered Apps", "LLM Integration", "Data Analysis", "Groq / Llama", "Whisper STT", "Edge-TTS"]
            }
        }
    ];

    let activeIndex = 0;

    function getLang() {
        if (window.JARVIS_APP && typeof window.JARVIS_APP.getLang === "function") {
            return window.JARVIS_APP.getLang() === "en" ? "en" : "tr";
        }
        return document.documentElement.lang === "en" ? "en" : "tr";
    }

    function esc(str) {
        return String(str == null ? "" : str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    // Beşgen köşe koordinatı (0 = üst -90°)
    function polarPoint(index, radius) {
        const angleRad = ((-90 + index * 72) * Math.PI) / 180;
        return {
            x: CX + radius * Math.cos(angleRad),
            y: CY + radius * Math.sin(angleRad)
        };
    }

    function polygonPoints(radii) {
        return radii
            .map((r, idx) => {
                const pt = polarPoint(idx, r);
                return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
            })
            .join(" ");
    }

    function buildSvg(lang) {
        // Kalibrasyon dış çember tikleri
        let ticksSvg = "";
        for (let deg = 0; deg < 360; deg += 15) {
            const rad = (deg * Math.PI) / 180;
            const inner = deg % 45 === 0 ? MAX_R + 5 : MAX_R + 8;
            const outer = MAX_R + 13;
            const x1 = (CX + inner * Math.cos(rad)).toFixed(1);
            const y1 = (CY + inner * Math.sin(rad)).toFixed(1);
            const x2 = (CX + outer * Math.cos(rad)).toFixed(1);
            const y2 = (CY + outer * Math.sin(rad)).toFixed(1);
            ticksSvg += `<line class="radar-tick" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />`;
        }

        // Eşmerkezli 5 beşgen ızgara halkası
        const ringsSvg = RINGS.map((pct) => {
            const r = (MAX_R * pct) / 100;
            const cls = pct === 100 ? "radar-grid-poly outer" : "radar-grid-poly";
            return `<polygon class="${cls}" points="${polygonPoints([r, r, r, r, r])}" />`;
        }).join("");

        // Yüzde ölçek etiketleri (üst eksen boyunca hafif sağda)
        const ringLabelsSvg = [40, 80].map((pct) => {
            const y = (CY - (MAX_R * pct) / 100 + 3).toFixed(1);
            return `<text class="radar-ring-label" x="${CX + 6}" y="${y}">${pct}%</text>`;
        }).join("");

        // 5 Eksen çizgisi
        const axesLinesSvg = AXES.map((axis, idx) => {
            const end = polarPoint(idx, MAX_R);
            const act = idx === activeIndex ? " active" : "";
            return `<line class="radar-axis-line${act}" data-axis-line="${idx}" x1="${CX}" y1="${CY}" x2="${end.x.toFixed(1)}" y2="${end.y.toFixed(1)}" />`;
        }).join("");

        // Hafif dönen radar tarama (sweep) dilimi (55° konik dilim)
        const sweepR = MAX_R + 4;
        const sweepRad = (-35 * Math.PI) / 180;
        const sx = (CX + sweepR * Math.cos(sweepRad)).toFixed(1);
        const sy = (CY + sweepR * Math.sin(sweepRad)).toFixed(1);
        const sweepPath = `M ${CX} ${CY} L ${CX} ${(CY - sweepR).toFixed(1)} A ${sweepR} ${sweepR} 0 0 1 ${sx} ${sy} Z`;

        // Veri çokgeni
        const dataRadii = AXES.map((a) => (MAX_R * a.score) / 100);
        const dataPoly = `<polygon class="radar-data-poly" points="${polygonPoints(dataRadii)}" />`;

        // Etkileşimli köşe düğümleri
        const nodesSvg = AXES.map((axis, idx) => {
            const pt = polarPoint(idx, (MAX_R * axis.score) / 100);
            const act = idx === activeIndex ? " active" : "";
            return `
                <g class="radar-node${act}" data-radar-idx="${idx}" tabindex="0" role="button" aria-label="${esc(axis.name[lang])} ${axis.score}%">
                    <circle class="radar-node-pulse" cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="9" />
                    <circle class="radar-node-dot" cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="5" />
                    <circle class="radar-node-hit" cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="19" />
                </g>
            `;
        }).join("");

        // Eksen etiketleri (taşmayı önleyen özel hizalama)
        const labelAnchors = ["middle", "start", "start", "end", "end"];
        const labelOffsets = [
            { dx: 0, dy: -26 },
            { dx: 18, dy: -6 },
            { dx: 14, dy: 18 },
            { dx: -14, dy: 18 },
            { dx: -18, dy: -6 }
        ];

        const labelsSvg = AXES.map((axis, idx) => {
            const outer = polarPoint(idx, MAX_R);
            const lx = (outer.x + labelOffsets[idx].dx).toFixed(1);
            const ly = (outer.y + labelOffsets[idx].dy).toFixed(1);
            const lines = axis.svgLines[lang] || [axis.name[lang]];
            const act = idx === activeIndex ? " active" : "";

            const tspans = lines
                .map((line, lineIdx) => {
                    const dy = lineIdx === 0 ? "0" : "13";
                    return `<tspan x="${lx}" dy="${dy}">${esc(line)}</tspan>`;
                })
                .join("");

            return `
                <text class="radar-axis-label${act}" data-radar-idx="${idx}" x="${lx}" y="${ly}" text-anchor="${labelAnchors[idx]}">
                    ${tspans}
                    <tspan class="radar-axis-score-sub" x="${lx}" dy="13">${axis.score}%</tspan>
                </text>
            `;
        }).join("");

        return `
            <svg class="radar-svg" viewBox="0 0 480 410" role="img" aria-label="Skill Radar Chart">
                <defs>
                    <linearGradient id="skillRadarSweepGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stop-color="#00bfff" stop-opacity="0.28" />
                        <stop offset="100%" stop-color="#00bfff" stop-opacity="0" />
                    </linearGradient>
                    <clipPath id="skillRadarClip">
                        <circle cx="${CX}" cy="${CY}" r="${sweepR}" />
                    </clipPath>
                </defs>

                <circle class="radar-outer-ring" cx="${CX}" cy="${CY}" r="${MAX_R + 14}" />
                ${ticksSvg}

                <g clip-path="url(#skillRadarClip)">
                    <g class="radar-sweep-group">
                        <path d="${sweepPath}" fill="url(#skillRadarSweepGrad)" />
                    </g>
                </g>

                ${ringsSvg}
                ${axesLinesSvg}
                ${ringLabelsSvg}
                ${dataPoly}
                ${nodesSvg}
                ${labelsSvg}
            </svg>
        `;
    }

    function updateActivePanel() {
        const lang = getLang();
        const ui = UI_TEXT[lang] || UI_TEXT.tr;
        const axis = AXES[activeIndex] || AXES[0];

        const codeEl = document.getElementById("radar-detail-code");
        const titleEl = document.getElementById("radar-detail-title");
        const scoreEl = document.getElementById("radar-score-badge");
        const meterEl = document.getElementById("radar-meter-fill");
        const descEl = document.getElementById("radar-detail-desc");
        const toolsLblEl = document.getElementById("radar-tools-label");
        const toolsListEl = document.getElementById("radar-tools-list");
        const tierEl = document.getElementById("radar-tier-pill");
        const hintEl = document.getElementById("radar-hint-text");

        if (codeEl) codeEl.textContent = `${ui.axisPrefix} 0${activeIndex + 1} / 0${AXES.length}`;
        if (titleEl) titleEl.innerHTML = `<span>${axis.icon}</span><span>${esc(axis.name[lang])}</span>`;
        if (scoreEl) scoreEl.textContent = `${axis.score}%`;
        if (meterEl) meterEl.style.width = `${axis.score}%`;
        if (descEl) descEl.textContent = axis.desc[lang];
        if (toolsLblEl) toolsLblEl.textContent = ui.toolsLabel;
        if (toolsListEl) {
            toolsListEl.innerHTML = (axis.tools[lang] || [])
                .map((tool) => `<span class="radar-tool-chip">${esc(tool)}</span>`)
                .join("");
        }
        if (tierEl) tierEl.textContent = `[ ${axis.tier[lang]} ]`;
        if (hintEl) hintEl.textContent = ui.hintText;

        // Aktif sınıfları SVG ve butonlarda senkronize et
        const section = document.getElementById("radar-section");
        if (!section) return;

        section.querySelectorAll("[data-axis-line]").forEach((el) => {
            el.classList.toggle("active", Number(el.getAttribute("data-axis-line")) === activeIndex);
        });
        section.querySelectorAll("[data-radar-idx]").forEach((el) => {
            el.classList.toggle("active", Number(el.getAttribute("data-radar-idx")) === activeIndex);
        });
        section.querySelectorAll(".radar-pill-btn").forEach((btn) => {
            const isAct = Number(btn.getAttribute("data-pill-idx")) === activeIndex;
            btn.classList.toggle("active", isAct);
            btn.setAttribute("aria-pressed", String(isAct));
        });
    }

    function selectAxis(idx) {
        if (idx < 0 || idx >= AXES.length) return;
        activeIndex = idx;
        updateActivePanel();
    }

    function render() {
        const section = document.getElementById("radar-section");
        if (!section) return;

        const lang = getLang();
        const ui = UI_TEXT[lang] || UI_TEXT.tr;

        const pillsHtml = AXES.map((axis, idx) => {
            const act = idx === activeIndex ? " active" : "";
            return `<button type="button" class="radar-pill-btn${act}" data-pill-idx="${idx}" aria-pressed="${idx === activeIndex}">${axis.icon} ${esc(axis.name[lang])}</button>`;
        }).join("");

        section.innerHTML = `
            <div class="radar-module-card">
                <div class="radar-head">
                    <h2>${esc(ui.heading)}</h2>
                    <span class="radar-head-tag">${esc(ui.subtag)}</span>
                </div>
                <div class="radar-layout">
                    <div class="radar-stage">
                        <div class="radar-svg-wrap" id="radar-svg-wrap">${buildSvg(lang)}</div>
                        <div class="radar-axis-pills" role="group" aria-label="${esc(ui.heading)}">
                            ${pillsHtml}
                        </div>
                    </div>
                    <div class="radar-detail-panel" aria-live="polite">
                        <div class="radar-detail-top">
                            <div>
                                <div class="radar-detail-code" id="radar-detail-code"></div>
                                <h3 class="radar-detail-title" id="radar-detail-title"></h3>
                            </div>
                            <span class="radar-score-badge" id="radar-score-badge"></span>
                        </div>
                        <div class="radar-meter-track">
                            <div class="radar-meter-fill" id="radar-meter-fill" style="width: 0%;"></div>
                        </div>
                        <p class="radar-detail-desc" id="radar-detail-desc"></p>
                        <div>
                            <div class="radar-tools-label" id="radar-tools-label"></div>
                            <div class="radar-tools-list" id="radar-tools-list"></div>
                        </div>
                        <div class="radar-detail-hint">
                            <span id="radar-hint-text"></span>
                            <span class="radar-tier-pill" id="radar-tier-pill"></span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Etkileşimleri bağla (hover + click + klavye)
        section.querySelectorAll("[data-radar-idx]").forEach((el) => {
            const idx = Number(el.getAttribute("data-radar-idx"));
            el.addEventListener("mouseenter", () => selectAxis(idx));
            el.addEventListener("click", () => selectAxis(idx));
            el.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectAxis(idx);
                }
            });
        });

        section.querySelectorAll(".radar-pill-btn").forEach((btn) => {
            const idx = Number(btn.getAttribute("data-pill-idx"));
            btn.addEventListener("mouseenter", () => selectAxis(idx));
            btn.addEventListener("click", () => selectAxis(idx));
        });

        updateActivePanel();
    }

    function init() {
        if (!document.getElementById("radar-section")) return;
        render();

        // Site dili (<html lang="tr|en">) değiştiğinde otomatik senkronize et
        if (typeof MutationObserver !== "undefined") {
            const observer = new MutationObserver((mutations) => {
                for (let i = 0; i < mutations.length; i++) {
                    if (mutations[i].attributeName === "lang") {
                        render();
                        break;
                    }
                }
            });
            observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
