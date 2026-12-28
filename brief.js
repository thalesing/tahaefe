/**
 * J.A.R.V.I.S. Core Blue — 30 Saniyede Taha / Executive Brief (brief.js)
 * ----------------------------------------------------------------------
 * - Üst bardaki tetikleyici butonla İK ve teknik ekipler için tek tıkla
 *   Executive Brief özet modalını açar.
 * - Site diline (TR / EN) otomatik senkronize olur; modal içinde de
 *   anlık TR / EN geçişi sunar.
 * - ESC, kapatma butonu veya dışarı tıklama ile kapanır.
 * - Alt kısımda CV (TR), CV (EN), GitHub, LinkedIn ve tek tıkla
 *   E-posta Kopyala butonlarını içerir.
 */
(function () {
    const EMAIL = "tahakarabacak7842@gmail.com";
    const CV_TR_URL = "cv/Taha_Efe_Karabacak_CV_TR.pdf?v=2";
    const CV_EN_URL = "cv/Taha_Efe_Karabacak_CV_EN.pdf?v=2";

    const CONTENT = {
        tr: {
            triggerLabel: "30s Özet",
            triggerTitle: "30 Saniyede Taha — Hızlı Özet (Executive Brief)",
            kicker: "EXECUTIVE BRIEF // HIZLI ÖZET",
            title: "30 SANİYEDE TAHA EFE KARABACAK",
            summary:
                "Karabük Üniversitesi Elektrik-Elektronik Mühendisliği 1. sınıf öğrencisiyim. Donanım tasarımı, gömülü sistemler, yazılım geliştirme ve siber güvenlik alanlarını birleştirerek otonom sistemler ve Ar-Ge odaklı projeler üretiyorum.",
            eduHeading: "🎓 EĞİTİM",
            eduItems: [
                "Karabük Üniversitesi — Elektrik-Elektronik Mühendisliği (1. Sınıf)",
                "İngilizce Hazırlık: 3.5 GNO ile tamamlandı"
            ],
            focusHeading: "🎯 ODAK & HEDEF",
            focusText:
                "Savunma sanayi ve Ar-Ge standartlarında gömülü sistemler / donanım geliştirme; teknik staj ve proje iş birliklerine açık.",
            rolesHeading: "⚡ AKTİF GÖREVLER & PROGRAMLAR",
            rolesItems: [
                {
                    lead: "Deep Dive Dynamics (AUV Takımı):",
                    body: "Elektrik-Elektronik Mühendisi — Otonom su altı aracının uçtan uca elektronik sistemleri, PCB tasarımı, manyetik anahtarlama (reed switch) ve simülasyonu doğrulanmış hidrofon devresi geliştirme (RoboSub hazırlığı)."
                },
                {
                    lead: "Türkiye Siber Vatan Programı (2027 Dönemi):",
                    body: "13.000+ katılımcı arasında 234. sırada (ilk %2'lik dilim) yer alan aktif katılımcı — Siber güvenlik, ağ güvenliği ve OSINT odaklı teknik eğitimler."
                }
            ],
            stackHeading: "🛠️ TEKNİK YIĞIN",
            stackRows: [
                {
                    cat: "Donanım & Gömülü",
                    val: "PCB Tasarımı (Altium Designer, KiCad), LTspice, Proteus, AutoCAD, Devre Analizi & Simülasyon, Gömülü Sistemler"
                },
                {
                    cat: "Yazılım & AI",
                    val: "Python, C#, SQL, HTML/CSS, Yapay Zekâ & Otomasyon"
                },
                {
                    cat: "Siber Güvenlik",
                    val: "OSINT, Ağ Güvenliği, Etik Hacking"
                }
            ],
            copyBtn: "✉ E-posta Kopyala",
            copiedBtn: "✓ Kopyalandı!",
            closeAria: "Özeti kapat"
        },
        en: {
            triggerLabel: "30s Brief",
            triggerTitle: "Taha in 30 Seconds — Executive Brief",
            kicker: "EXECUTIVE BRIEF // 30s SNAPSHOT",
            title: "TAHA EFE KARABACAK IN 30 SECONDS",
            summary:
                "First-year Electrical & Electronics Engineering student at Karabük University. Combining hardware design, embedded systems, software development, and cybersecurity to build autonomous systems and R&D-driven engineering projects.",
            eduHeading: "🎓 EDUCATION",
            eduItems: [
                "Karabük University — B.Sc. in Electrical & Electronics Engineering (1st Year)",
                "English Preparatory Program: Completed with 3.5 GPA"
            ],
            focusHeading: "🎯 FOCUS & GOAL",
            focusText:
                "Developing embedded systems and hardware aligned with defense industry and R&D standards; open to technical internships and project collaborations.",
            rolesHeading: "⚡ ACTIVE ROLES & PROGRAMS",
            rolesItems: [
                {
                    lead: "Deep Dive Dynamics (AUV Team):",
                    body: "Electrical & Electronics Engineer — End-to-end electronics for an autonomous underwater vehicle, PCB design, magnetic switching (reed switch), and simulation-verified hydrophone circuit development (RoboSub preparation)."
                },
                {
                    lead: "Türkiye Siber Vatan Program (2027 Cohort):",
                    body: "Active participant ranking 234th out of 13,000+ participants (Top 2%) — Technical training in cybersecurity, network security, and OSINT."
                }
            ],
            stackHeading: "🛠️ CORE STACK",
            stackRows: [
                {
                    cat: "Hardware & Embedded",
                    val: "PCB Design (Altium Designer, KiCad), LTspice, Proteus, AutoCAD, Circuit Analysis & Simulation, Embedded Systems"
                },
                {
                    cat: "Software & AI",
                    val: "Python, C#, SQL, HTML/CSS, AI & Automation"
                },
                {
                    cat: "Cybersecurity",
                    val: "OSINT, Network Security, Ethical Hacking"
                }
            ],
            copyBtn: "✉ Copy Email",
            copiedBtn: "✓ Copied!",
            closeAria: "Close summary"
        }
    };

    let modalLang = "tr";
    let isOpen = false;
    let copyTimer = null;

    function getSiteLang() {
        if (window.JARVIS_APP && typeof window.JARVIS_APP.getLang === "function") {
            return window.JARVIS_APP.getLang() === "en" ? "en" : "tr";
        }
        return document.documentElement.lang === "en" ? "en" : "tr";
    }

    function getLinks() {
        const cfgLinks = (window.JARVIS_CONFIG && window.JARVIS_CONFIG.links) || {};
        return {
            github: cfgLinks.github || "https://github.com/thalesing",
            linkedin: cfgLinks.linkedin || "https://www.linkedin.com/in/taha-efe-karabacak-4b1a4a389/"
        };
    }

    function esc(str) {
        return String(str == null ? "" : str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function updateTriggerLabel() {
        const siteLang = getSiteLang();
        const data = CONTENT[siteLang] || CONTENT.tr;
        const btn = document.getElementById("brief-trigger-btn");
        const label = document.getElementById("brief-trigger-label");
        if (label) label.textContent = data.triggerLabel;
        if (btn) btn.title = data.triggerTitle;
    }

    function ensureModal() {
        let overlay = document.getElementById("executive-brief-modal");
        if (overlay) return overlay;

        overlay = document.createElement("div");
        overlay.id = "executive-brief-modal";
        overlay.className = "brief-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-hidden", "true");
        overlay.setAttribute("aria-labelledby", "brief-modal-title");

        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) closeModal();
        });

        document.body.appendChild(overlay);
        return overlay;
    }

    function renderModal() {
        const overlay = ensureModal();
        const d = CONTENT[modalLang] || CONTENT.tr;
        const links = getLinks();

        const eduHtml = d.eduItems.map((item) => `<li>${esc(item)}</li>`).join("");
        const rolesHtml = d.rolesItems
            .map((r) => `<li><strong>${esc(r.lead)}</strong> ${esc(r.body)}</li>`)
            .join("");
        const stackHtml = d.stackRows
            .map(
                (row) => `
                    <div class="brief-stack-row">
                        <span class="brief-stack-cat">${esc(row.cat)}</span>
                        <span class="brief-stack-val">${esc(row.val)}</span>
                    </div>
                `
            )
            .join("");

        overlay.innerHTML = `
            <div class="brief-dialog">
                <div class="brief-header">
                    <div>
                        <div class="brief-kicker">
                            <span class="brief-trigger-dot" aria-hidden="true"></span>
                            <span>${esc(d.kicker)}</span>
                        </div>
                        <h2 class="brief-title" id="brief-modal-title">${esc(d.title)}</h2>
                    </div>
                    <div class="brief-header-actions">
                        <div class="brief-lang-switch" role="group" aria-label="Language">
                            <button type="button" class="brief-lang-btn${modalLang === "tr" ? " active" : ""}" data-brief-lang="tr">TR</button>
                            <button type="button" class="brief-lang-btn${modalLang === "en" ? " active" : ""}" data-brief-lang="en">EN</button>
                        </div>
                        <button type="button" class="brief-close-btn" id="brief-close-btn" aria-label="${esc(d.closeAria)}">&times;</button>
                    </div>
                </div>

                <p class="brief-summary">${esc(d.summary)}</p>

                <div class="brief-grid-2">
                    <div class="brief-block">
                        <h3 class="brief-block-title">${esc(d.eduHeading)}</h3>
                        <ul class="brief-list">${eduHtml}</ul>
                    </div>
                    <div class="brief-block">
                        <h3 class="brief-block-title">${esc(d.focusHeading)}</h3>
                        <p class="brief-focus-text">${esc(d.focusText)}</p>
                    </div>
                </div>

                <div class="brief-block">
                    <h3 class="brief-block-title">${esc(d.rolesHeading)}</h3>
                    <ul class="brief-list">${rolesHtml}</ul>
                </div>

                <div class="brief-block" style="margin-bottom:0;">
                    <h3 class="brief-block-title">${esc(d.stackHeading)}</h3>
                    <div class="brief-stack-rows">${stackHtml}</div>
                </div>

                <div class="brief-footer">
                    <div class="brief-actions">
                        <a href="${esc(CV_TR_URL)}" download class="brief-action-btn primary">⬇ CV (TR)</a>
                        <a href="${esc(CV_EN_URL)}" download class="brief-action-btn primary">⬇ CV (EN)</a>
                        <a href="${esc(links.github)}" target="_blank" rel="noopener" class="brief-action-btn">⌘ GitHub</a>
                        <a href="${esc(links.linkedin)}" target="_blank" rel="noopener" class="brief-action-btn">in LinkedIn</a>
                        <button type="button" id="brief-copy-email" class="brief-action-btn copy-btn">${esc(d.copyBtn)}</button>
                    </div>
                </div>
            </div>
        `;

        // Modal içi olay dinleyicileri
        const closeBtn = overlay.querySelector("#brief-close-btn");
        if (closeBtn) closeBtn.addEventListener("click", closeModal);

        overlay.querySelectorAll("[data-brief-lang]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const target = btn.getAttribute("data-brief-lang");
                if (target === "tr" || target === "en") {
                    modalLang = target;
                    renderModal();
                }
            });
        });

        const copyBtn = overlay.querySelector("#brief-copy-email");
        if (copyBtn) {
            copyBtn.addEventListener("click", () => handleCopyEmail(copyBtn));
        }
    }

    function handleCopyEmail(btn) {
        const d = CONTENT[modalLang] || CONTENT.tr;
        const onSuccess = () => {
            clearTimeout(copyTimer);
            btn.classList.add("copied");
            btn.textContent = d.copiedBtn;
            copyTimer = setTimeout(() => {
                btn.classList.remove("copied");
                btn.textContent = (CONTENT[modalLang] || CONTENT.tr).copyBtn;
            }, 2200);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(EMAIL).then(onSuccess).catch(() => fallbackCopy(EMAIL, onSuccess));
        } else {
            fallbackCopy(EMAIL, onSuccess);
        }
    }

    function fallbackCopy(text, cb) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand("copy");
            cb();
        } catch (e) {}
        ta.remove();
    }

    function openModal() {
        modalLang = getSiteLang();
        const overlay = ensureModal();
        renderModal();
        isOpen = true;
        overlay.classList.add("open");
        overlay.setAttribute("aria-hidden", "false");
        document.body.classList.add("brief-modal-open");
        const closeBtn = overlay.querySelector("#brief-close-btn");
        if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
        const overlay = document.getElementById("executive-brief-modal");
        if (!overlay || !isOpen) return;
        isOpen = false;
        overlay.classList.remove("open");
        overlay.setAttribute("aria-hidden", "true");
        document.body.classList.remove("brief-modal-open");
        const trigger = document.getElementById("brief-trigger-btn");
        if (trigger) trigger.focus();
    }

    function init() {
        const trigger = document.getElementById("brief-trigger-btn");
        if (trigger) {
            trigger.addEventListener("click", openModal);
        }

        updateTriggerLabel();
        ensureModal();

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && isOpen) {
                closeModal();
            }
        });

        // Site dili (<html lang="tr|en">) değiştiğinde tetikleyici ve açık modalı senkronize et
        if (typeof MutationObserver !== "undefined") {
            const observer = new MutationObserver((mutations) => {
                for (let i = 0; i < mutations.length; i++) {
                    if (mutations[i].attributeName === "lang") {
                        updateTriggerLabel();
                        modalLang = getSiteLang();
                        if (isOpen) renderModal();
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
