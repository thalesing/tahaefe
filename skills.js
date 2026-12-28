/**
 * J.A.R.V.I.S. Core Blue — Teknik Envanter & Yetkinlik Rozetleri (skills.js)
 * --------------------------------------------------------------------------
 * - Yüzdelik bar olmadan, 2x2 grid düzeninde 4 kategorize HUD kartı sunar.
 * - Üst kategori filtresi (Tümü / Donanım / Yazılım / Siber / Araçlar) ile
 *   ilgili kategori kartını vurgular.
 * - Site diline (TR / EN) otomatik senkronize olur.
 */
(function () {
    const UI_TEXT = {
        tr: {
            kicker: "TEKNİK ENVANTER // YETKİNLİK ROZETLERİ",
            heading: "⚡ Teknik Envanter",
            filters: {
                all: "Tümü",
                hardware: "Donanım",
                software: "Yazılım",
                cyber: "Siber",
                tools: "Araçlar"
            }
        },
        en: {
            kicker: "TECHNICAL INVENTORY // SKILL BADGES",
            heading: "⚡ Technical Inventory",
            filters: {
                all: "All",
                hardware: "Hardware",
                software: "Software",
                cyber: "Cyber",
                tools: "Tools"
            }
        }
    };

    const CATEGORIES = [
        {
            id: "hardware",
            code: "MOD-01",
            icon: "⚡",
            title: {
                tr: "Donanım & Gömülü Sistemler",
                en: "Hardware & Embedded"
            },
            badges: {
                tr: [
                    "Altium Designer",
                    "Proteus",
                    "PCB Tasarımı",
                    "Gömülü Sistemler",
                    "Güç Elektroniği",
                    "Sensör Entegrasyonu",
                    "Arduino / MCU"
                ],
                en: [
                    "Altium Designer",
                    "Proteus",
                    "PCB Design",
                    "Embedded Systems",
                    "Power Electronics",
                    "Sensor Integration",
                    "Arduino / MCU"
                ]
            }
        },
        {
            id: "software",
            code: "MOD-02",
            icon: "💻",
            title: {
                tr: "Yazılım & Otomasyon",
                en: "Software & Automation"
            },
            badges: {
                tr: [
                    "Python",
                    "C#",
                    "SQL",
                    "HTML / CSS",
                    "Yapay Zekâ & Otomasyon",
                    "Git / GitHub"
                ],
                en: [
                    "Python",
                    "C#",
                    "SQL",
                    "HTML / CSS",
                    "AI & Automation",
                    "Git / GitHub"
                ]
            }
        },
        {
            id: "cyber",
            code: "MOD-03",
            icon: "🛡️",
            title: {
                tr: "Siber Güvenlik & Sistem",
                en: "Cybersecurity & Systems"
            },
            badges: {
                tr: [
                    "OSINT",
                    "Linux CLI",
                    "Etik Hack Temelleri",
                    "Ağ Güvenliği",
                    "Siber Vatan"
                ],
                en: [
                    "OSINT",
                    "Linux CLI",
                    "Ethical Hacking Basics",
                    "Network Security",
                    "Siber Vatan"
                ]
            }
        },
        {
            id: "tools",
            code: "MOD-04",
            icon: "🛠️",
            title: {
                tr: "Mühendislik & Araçlar",
                en: "Engineering & Tools"
            },
            badges: {
                tr: [
                    "AUV Sistem Entegrasyonu",
                    "Donanım Test & Doğrulama",
                    "VS Code",
                    "Teknik Dokümantasyon"
                ],
                en: [
                    "AUV System Integration",
                    "Hardware Testing & Verification",
                    "VS Code",
                    "Technical Documentation"
                ]
            }
        }
    ];

    let activeFilter = "all";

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

    function render() {
        const section = document.getElementById("skills-matrix-section");
        if (!section) return;

        const lang = getLang();
        const ui = UI_TEXT[lang] || UI_TEXT.tr;
        const filterOrder = ["all", "hardware", "software", "cyber", "tools"];

        const filtersHtml = filterOrder
            .map((key) => {
                const isAct = activeFilter === key;
                return `<button type="button" class="sm-filter-btn${isAct ? " active" : ""}" data-sm-filter="${key}" aria-pressed="${isAct}">${esc(ui.filters[key])}</button>`;
            })
            .join("");

        const cardsHtml = CATEGORIES.map((cat) => {
            let stateClass = "";
            if (activeFilter !== "all") {
                stateClass = activeFilter === cat.id ? " highlighted" : " dimmed";
            }

            const badgesHtml = (cat.badges[lang] || [])
                .map(
                    (badge) =>
                        `<span class="sm-badge"><span class="sm-badge-dot" aria-hidden="true"></span>${esc(badge)}</span>`
                )
                .join("");

            return `
                <article class="sm-card${stateClass}" data-sm-cat="${cat.id}">
                    <div class="sm-card-head">
                        <h3 class="sm-card-title">
                            <span class="sm-card-icon" aria-hidden="true">${cat.icon}</span>
                            <span>${esc(cat.title[lang])}</span>
                        </h3>
                        <span class="sm-card-code">${esc(cat.code)}</span>
                    </div>
                    <div class="sm-badges">${badgesHtml}</div>
                </article>
            `;
        }).join("");

        section.innerHTML = `
            <div class="sm-shell">
                <div class="sm-header">
                    <div class="sm-title-wrap">
                        <span class="sm-kicker">${esc(ui.kicker)}</span>
                        <h2 class="sm-heading">${esc(ui.heading)}</h2>
                    </div>
                    <div class="sm-filters" role="group" aria-label="${esc(ui.heading)}">
                        ${filtersHtml}
                    </div>
                </div>
                <div class="sm-grid">${cardsHtml}</div>
            </div>
        `;

        section.querySelectorAll(".sm-filter-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const next = btn.getAttribute("data-sm-filter") || "all";
                activeFilter = activeFilter === next && next !== "all" ? "all" : next;
                render();
            });
        });
    }

    function init() {
        if (!document.getElementById("skills-matrix-section")) return;
        render();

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
