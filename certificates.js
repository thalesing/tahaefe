/**
 * J.A.R.V.I.S. Core Blue — Sertifikalar & Yetkinlikler Modülü (certificates.js)
 * -----------------------------------------------------------------------------
 * - Verileri `blog/certs.json` dosyasından otomatik çeker.
 * - Göreli görsel yollarının başına otomatik `blog/` ekler (örn: sertifikalar/sql.jpg -> blog/sertifikalar/sql.jpg).
 * - Karta tıklandığında tam ekran HUD Lightbox önizleme modalı açar (ESC & dışarı tıklama & ←/→ destekli).
 * - Site diline (TR / EN) otomatik senkronize olur.
 * - Yükleme başarısız olursa kırık görünüm yerine HUD durum mesajı gösterir.
 */
(function () {
    const DATA_URL = "blog/certs.json";
    const FETCH_TIMEOUT_MS = 8000;

    const LABELS = {
        tr: {
            sectionTitle: "◈   SERTİFİKALAR & YETKİNLİKLER   ◈",
            subtitle: "Doğrulanmış eğitim ve teknik sertifika arşivi",
            countSuffix: "SERTİFİKA",
            allFilter: "Tümü",
            previewPill: "🔍 BÜYÜT / ÖNİZLE",
            inspect: "ÖNİZLE ↗",
            verified: "✓ DOĞRULANABİLİR",
            loadingTag: "[ TELEMETRİ YÜKLENİYOR ]",
            loadingMsg: "Sertifika veri tabanına bağlanılıyor...",
            errorTag: "[ HUD DURUMU · VERİ BAĞLANTISI BEKLEMEDE ]",
            errorMsg: "Sertifika arşivi şu anda yüklenemedi. Dosyayı yerel olarak açıyorsanız bir HTTP sunucu üzerinden çalıştırın veya yeniden deneyin.",
            emptyTag: "[ KAYIT BULUNAMADI ]",
            emptyMsg: "Bu filtreye uygun sertifika kaydı bulunmuyor.",
            retryBtn: "↻ YENİDEN DENE",
            imgMissing: "Sertifika görseli hazır değil",
            verifyBtn: "↗ SERTİFİKAYI DOĞRULA",
            closeAria: "Önizlemeyi kapat",
            prevAria: "Önceki sertifika",
            nextAria: "Sonraki sertifika"
        },
        en: {
            sectionTitle: "◈   CERTIFICATES & CREDENTIALS   ◈",
            subtitle: "Verified training and technical certification archive",
            countSuffix: "CERTIFICATES",
            allFilter: "All",
            previewPill: "🔍 INSPECT / ZOOM",
            inspect: "PREVIEW ↗",
            verified: "✓ VERIFIABLE",
            loadingTag: "[ LOADING TELEMETRY ]",
            loadingMsg: "Connecting to certification database...",
            errorTag: "[ HUD STATUS · ARCHIVE STANDBY ]",
            errorMsg: "Unable to load the certification archive right now. Please retry or serve the site over HTTP if viewing locally.",
            emptyTag: "[ NO RECORDS ]",
            emptyMsg: "No certificates found for this filter.",
            retryBtn: "↻ RETRY LINK",
            imgMissing: "Certificate preview unavailable",
            verifyBtn: "↗ VERIFY CREDENTIAL",
            closeAria: "Close preview",
            prevAria: "Previous certificate",
            nextAria: "Next certificate"
        }
    };

    const state = {
        certs: [],
        filtered: [],
        activeIssuer: "all",
        status: "loading", // 'loading' | 'ready' | 'error'
        lightboxIndex: -1
    };

    function getLang() {
        if (window.JARVIS_APP && typeof window.JARVIS_APP.getLang === "function") {
            return window.JARVIS_APP.getLang() === "en" ? "en" : "tr";
        }
        return document.documentElement.lang === "en" ? "en" : "tr";
    }

    function getDict() {
        return LABELS[getLang()] || LABELS.tr;
    }

    function esc(str) {
        return String(str == null ? "" : str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function resolveImagePath(imgPath) {
        const clean = String(imgPath || "").trim();
        if (!clean) return "";
        if (/^(https?:\/\/|\/|data:|blog\/)/i.test(clean)) {
            return clean;
        }
        return "blog/" + clean.replace(/^\.?\//, "");
    }

    function isSafeUrl(url) {
        return /^https?:\/\//i.test(String(url || "").trim());
    }

    function ensureSectionMarkup() {
        const section = document.getElementById("certificates-section");
        if (!section) return null;

        if (!section.querySelector(".cert-grid")) {
            section.innerHTML = `
                <div class="cert-section-header">
                    <div class="section-title"><span id="cert-section-title"></span></div>
                    <div class="cert-subbar">
                        <span id="cert-section-subtitle"></span>
                        <span class="cert-count-badge" id="cert-count-badge" style="display:none;">
                            <span class="cert-count-dot"></span>
                            <span id="cert-count-text">0</span>
                        </span>
                    </div>
                </div>
                <div class="cert-filters" id="cert-filters" role="tablist"></div>
                <div class="cert-grid" id="cert-grid"></div>
            `;
        }
        return section;
    }

    function ensureLightbox() {
        let lb = document.getElementById("cert-lightbox");
        if (lb) return lb;

        lb = document.createElement("div");
        lb.id = "cert-lightbox";
        lb.className = "cert-lightbox";
        lb.setAttribute("role", "dialog");
        lb.setAttribute("aria-modal", "true");
        lb.setAttribute("aria-hidden", "true");
        lb.innerHTML = `
            <div class="cert-lb-dialog">
                <div class="cert-lb-top">
                    <div>
                        <div class="cert-lb-kicker" id="cert-lb-kicker"></div>
                        <h3 class="cert-lb-title" id="cert-lb-title"></h3>
                    </div>
                    <div class="cert-lb-controls">
                        <button type="button" class="cert-lb-nav" id="cert-lb-prev" aria-label="Önceki">&#8249;</button>
                        <button type="button" class="cert-lb-nav" id="cert-lb-next" aria-label="Sonraki">&#8250;</button>
                        <button type="button" class="cert-lb-close" id="cert-lb-close" aria-label="Kapat">&times;</button>
                    </div>
                </div>
                <div class="cert-lb-stage" id="cert-lb-stage"></div>
                <p class="cert-lb-desc" id="cert-lb-desc"></p>
                <div class="cert-lb-actions">
                    <span class="cert-lb-counter" id="cert-lb-counter"></span>
                    <a class="cert-lb-verify" id="cert-lb-verify" href="#" target="_blank" rel="noopener"></a>
                </div>
            </div>
        `;

        lb.addEventListener("click", (e) => {
            if (e.target === lb) closeLightbox();
        });
        lb.querySelector("#cert-lb-close").addEventListener("click", closeLightbox);
        lb.querySelector("#cert-lb-prev").addEventListener("click", () => stepLightbox(-1));
        lb.querySelector("#cert-lb-next").addEventListener("click", () => stepLightbox(1));

        document.body.appendChild(lb);
        return lb;
    }

    function renderFilters() {
        const bar = document.getElementById("cert-filters");
        if (!bar) return;
        const dict = getDict();

        if (state.status !== "ready" || state.certs.length <= 1) {
            bar.innerHTML = "";
            return;
        }

        const counts = new Map();
        state.certs.forEach((c) => {
            const org = String(c.o || "").trim();
            if (org) counts.set(org, (counts.get(org) || 0) + 1);
        });

        const items = [{ key: "all", label: `${dict.allFilter} (${state.certs.length})` }];
        counts.forEach((cnt, org) => {
            items.push({ key: org, label: `${org} (${cnt})` });
        });

        bar.innerHTML = items
            .map((item) => {
                const active = state.activeIssuer === item.key ? " active" : "";
                return `<button type="button" class="cert-filter-btn${active}" data-issuer="${esc(item.key)}">${esc(item.label)}</button>`;
            })
            .join("");

        bar.querySelectorAll(".cert-filter-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                state.activeIssuer = btn.getAttribute("data-issuer") || "all";
                renderFilters();
                renderGrid();
            });
        });
    }

    function renderHeader() {
        const dict = getDict();
        const titleEl = document.getElementById("cert-section-title");
        const subEl = document.getElementById("cert-section-subtitle");
        const badgeEl = document.getElementById("cert-count-badge");
        const countEl = document.getElementById("cert-count-text");

        if (titleEl) titleEl.textContent = dict.sectionTitle;
        if (subEl) subEl.textContent = dict.subtitle;

        if (badgeEl && countEl) {
            if (state.status === "ready" && state.certs.length > 0) {
                badgeEl.style.display = "inline-flex";
                countEl.textContent = `${state.certs.length} ${dict.countSuffix}`;
            } else {
                badgeEl.style.display = "none";
            }
        }
    }

    function renderGrid() {
        const grid = document.getElementById("cert-grid");
        if (!grid) return;
        const dict = getDict();

        if (state.status === "loading") {
            grid.innerHTML = `
                <div class="cert-status-box">
                    <div class="cert-status-tag">${esc(dict.loadingTag)}</div>
                    <p class="cert-status-msg">${esc(dict.loadingMsg)}</p>
                </div>
            `;
            return;
        }

        if (state.status === "error") {
            grid.innerHTML = `
                <div class="cert-status-box is-standby">
                    <div class="cert-status-tag">${esc(dict.errorTag)}</div>
                    <p class="cert-status-msg">${esc(dict.errorMsg)}</p>
                    <button type="button" class="cert-retry-btn" id="cert-retry-btn">${esc(dict.retryBtn)}</button>
                </div>
            `;
            const retryBtn = document.getElementById("cert-retry-btn");
            if (retryBtn) retryBtn.addEventListener("click", loadCertificates);
            return;
        }

        state.filtered =
            state.activeIssuer === "all"
                ? state.certs.slice()
                : state.certs.filter((c) => String(c.o || "").trim() === state.activeIssuer);

        if (!state.filtered.length) {
            grid.innerHTML = `
                <div class="cert-status-box">
                    <div class="cert-status-tag">${esc(dict.emptyTag)}</div>
                    <p class="cert-status-msg">${esc(dict.emptyMsg)}</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = state.filtered
            .map((cert, idx) => {
                const imgSrc = resolveImagePath(cert.img);
                const hasVerify = isSafeUrl(cert.u);
                const thumbHtml = imgSrc
                    ? `<img class="cert-thumb" src="${esc(imgSrc)}" alt="${esc(cert.t || "Certificate")}" loading="lazy">`
                    : `<div class="cert-thumb-fallback"><span class="cert-thumb-fallback-icon">📜</span><span>${esc(dict.imgMissing)}</span></div>`;

                return `
                    <article class="cert-card" tabindex="0" role="button" data-cert-idx="${idx}" aria-label="${esc(cert.t || "Certificate")}">
                        <div class="cert-corner" aria-hidden="true"></div>
                        <div class="cert-thumb-wrap">
                            ${thumbHtml}
                            <div class="cert-hover-overlay">
                                <span class="cert-preview-pill">${esc(dict.previewPill)}</span>
                            </div>
                        </div>
                        <div class="cert-body">
                            <div class="cert-issuer-row">
                                <span class="cert-issuer">${esc(cert.o || "CERTIFIED")}</span>
                                ${hasVerify ? `<span class="cert-verified-dot">${esc(dict.verified)}</span>` : ""}
                            </div>
                            <h3 class="cert-title">${esc(cert.t || "")}</h3>
                            <div class="cert-footer">
                                <span>${esc(cert.d || "")}</span>
                                <span class="cert-inspect-label">${esc(dict.inspect)}</span>
                            </div>
                        </div>
                    </article>
                `;
            })
            .join("");

        // Görsel yüklenemezse kart içinde temiz fallback göster
        grid.querySelectorAll(".cert-thumb").forEach((img) => {
            img.addEventListener("error", () => {
                const wrap = img.parentNode;
                if (!wrap) return;
                img.remove();
                const fb = document.createElement("div");
                fb.className = "cert-thumb-fallback";
                fb.innerHTML = `<span class="cert-thumb-fallback-icon">📜</span><span>${esc(dict.imgMissing)}</span>`;
                wrap.insertBefore(fb, wrap.firstChild);
            });
        });

        grid.querySelectorAll(".cert-card").forEach((card) => {
            const idx = Number(card.getAttribute("data-cert-idx"));
            card.addEventListener("click", () => openLightbox(idx));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightbox(idx);
                }
            });
        });
    }

    function openLightbox(index) {
        if (index < 0 || index >= state.filtered.length) return;
        const lb = ensureLightbox();
        state.lightboxIndex = index;
        renderLightboxContent();
        lb.classList.add("open");
        lb.setAttribute("aria-hidden", "false");
    }

    function renderLightboxContent() {
        const lb = document.getElementById("cert-lightbox");
        if (!lb || state.lightboxIndex < 0 || state.lightboxIndex >= state.filtered.length) return;

        const cert = state.filtered[state.lightboxIndex];
        const dict = getDict();
        const imgSrc = resolveImagePath(cert.img);

        const kicker = [cert.o, cert.d].filter(Boolean).join(" · ");
        lb.querySelector("#cert-lb-kicker").textContent = kicker;
        lb.querySelector("#cert-lb-title").textContent = cert.t || "";
        lb.querySelector("#cert-lb-desc").textContent = cert.x || "";
        lb.querySelector("#cert-lb-counter").textContent = `${state.lightboxIndex + 1} / ${state.filtered.length}`;

        lb.querySelector("#cert-lb-close").setAttribute("aria-label", dict.closeAria);
        lb.querySelector("#cert-lb-prev").setAttribute("aria-label", dict.prevAria);
        lb.querySelector("#cert-lb-next").setAttribute("aria-label", dict.nextAria);

        const stage = lb.querySelector("#cert-lb-stage");
        stage.innerHTML = "";
        if (imgSrc) {
            const im = new Image();
            im.className = "cert-lb-img";
            im.alt = cert.t || "Certificate";
            im.onerror = () => {
                stage.innerHTML = `<div class="cert-thumb-fallback"><span class="cert-thumb-fallback-icon">📜</span><span>${esc(dict.imgMissing)}</span></div>`;
            };
            im.src = imgSrc;
            stage.appendChild(im);
        } else {
            stage.innerHTML = `<div class="cert-thumb-fallback"><span class="cert-thumb-fallback-icon">📜</span><span>${esc(dict.imgMissing)}</span></div>`;
        }

        const verifyLink = lb.querySelector("#cert-lb-verify");
        if (isSafeUrl(cert.u)) {
            verifyLink.href = cert.u;
            verifyLink.textContent = dict.verifyBtn;
            verifyLink.style.display = "inline-flex";
        } else {
            verifyLink.style.display = "none";
        }

        const multi = state.filtered.length > 1;
        lb.querySelector("#cert-lb-prev").style.display = multi ? "inline-flex" : "none";
        lb.querySelector("#cert-lb-next").style.display = multi ? "inline-flex" : "none";
    }

    function stepLightbox(delta) {
        if (state.lightboxIndex < 0 || state.filtered.length <= 1) return;
        state.lightboxIndex = (state.lightboxIndex + delta + state.filtered.length) % state.filtered.length;
        renderLightboxContent();
    }

    function closeLightbox() {
        const lb = document.getElementById("cert-lightbox");
        if (!lb) return;
        lb.classList.remove("open");
        lb.setAttribute("aria-hidden", "true");
        state.lightboxIndex = -1;
    }

    function renderAll() {
        renderHeader();
        renderFilters();
        renderGrid();
        if (state.lightboxIndex >= 0) {
            renderLightboxContent();
        }
    }

    async function loadCertificates() {
        state.status = "loading";
        renderAll();

        const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS) : null;

        try {
            const res = await fetch(DATA_URL, {
                cache: "no-store",
                signal: controller ? controller.signal : undefined
            });
            if (!res.ok) throw new Error("HTTP " + res.status);
            const data = await res.json();
            if (!Array.isArray(data)) throw new Error("Invalid JSON format");

            state.certs = data;
            state.status = "ready";
        } catch (err) {
            state.certs = [];
            state.status = "error";
        } finally {
            if (timer) clearTimeout(timer);
            renderAll();
        }
    }

    function bindGlobalEvents() {
        document.addEventListener("keydown", (e) => {
            if (state.lightboxIndex < 0) return;
            if (e.key === "Escape") {
                closeLightbox();
            } else if (e.key === "ArrowLeft") {
                stepLightbox(-1);
            } else if (e.key === "ArrowRight") {
                stepLightbox(1);
            }
        });

        // Site dili (<html lang="tr|en">) değiştiğinde otomatik güncelle
        if (typeof MutationObserver !== "undefined") {
            const observer = new MutationObserver((mutations) => {
                for (let i = 0; i < mutations.length; i++) {
                    if (mutations[i].attributeName === "lang") {
                        renderAll();
                        break;
                    }
                }
            });
            observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
        }
    }

    function init() {
        if (!ensureSectionMarkup()) return;
        ensureLightbox();
        bindGlobalEvents();
        loadCertificates();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
