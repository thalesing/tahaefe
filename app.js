/**
 * J.A.R.V.I.S. Core Blue — Ana Uygulama Kontrolcüsü (app.js)
 * ----------------------------------------------------------
 * - Boot Screen, Özel İmleç, Performanslı Canvas Parçacık Ağı, 3D Tilt
 * - TR / EN i18n Dil Değiştirici
 * - HUD MODE / CLEAN MODE (İK & Mühendislik Yöneticisi Görünümü)
 * - Dinamik Yetenek Kalibrasyonu (Seviye Etiketi + Araç Çipleri)
 * - Filtrelenebilir Proje Veri Tabanı & HUD Detay Modalı
 * - Secure Comm-Link (E-posta Kopyala + Web3Forms / Formspree Formu)
 * - Mevcut tüm easter egg'ler ve modal fonksiyonları korunmuştur.
 */
(function () {
    const LANG_KEY = "jarvis_lang_v1";
    const MODE_KEY = "jarvis_mode_v1";

    const isTouchDevice = () =>
        window.matchMedia("(hover: none), (pointer: coarse)").matches ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0;

    let currentLang = "tr";
    let currentCategory = "all";
    let cleanMode = false;
    let academicOpen = false;
    let typewriterTimeout = null;
    let currentProjectId = null;

    // --- PARTICLE ENGINE STATE ---
    let particleRafId = null;
    let particlesArray = [];
    const mouse = { x: null, y: null, radius: 110 };

    function loadPreferences() {
        try {
            const savedLang = localStorage.getItem(LANG_KEY);
            if (savedLang === "tr" || savedLang === "en") currentLang = savedLang;
            const savedMode = localStorage.getItem(MODE_KEY);
            if (savedMode === "clean") cleanMode = true;
        } catch (e) {
            // ignore storage errors
        }
    }

    function getDict() {
        const i18n = window.JARVIS_I18N;
        if (!i18n) return { boot: { logs: [] } };
        return i18n[currentLang] || i18n.tr || { boot: { logs: [] } };
    }

    function esc(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    // =========================================================================
    // 1. BOOT SCREEN
    // =========================================================================
    function initBootScreen() {
        const bootScreen = document.getElementById("boot-screen");
        const bootBarFill = document.getElementById("boot-bar-fill");
        const bootLog = document.getElementById("boot-log");
        if (!bootScreen) return;

        // Clean Mode tercih edildiyse açılış ekranını anında geç
        if (cleanMode) {
            bootScreen.classList.add("hidden");
            if (window.JARVIS_WEATHER) window.JARVIS_WEATHER.refresh();
            return;
        }

        const dict = getDict();
        const logs = (dict && dict.boot && Array.isArray(dict.boot.logs)) ? dict.boot.logs : [];
        let progress = 0;
        let logIndex = 0;
        let finished = false;
        let failsafeTimer = null;

        function finishBoot() {
            if (finished) return;
            finished = true;
            clearInterval(bootInterval);
            clearTimeout(failsafeTimer);
            if (bootBarFill) bootBarFill.style.width = "100%";
            setTimeout(() => {
                bootScreen.classList.add("hidden");
            }, 220);
            if (window.JARVIS_WEATHER) window.JARVIS_WEATHER.refresh();
        }

        bootScreen.addEventListener("click", finishBoot);
        failsafeTimer = setTimeout(finishBoot, 1800);

        const bootInterval = setInterval(() => {
            progress += 4;
            if (bootBarFill) bootBarFill.style.width = Math.min(progress, 100) + "%";
            if (progress % 20 === 0 && logIndex < logs.length && bootLog) {
                bootLog.textContent = "> " + logs[logIndex];
                logIndex++;
            }
            if (progress >= 100) {
                finishBoot();
            }
        }, 28);
    }

    // =========================================================================
    // 2. ÖZEL İMLEÇ (Dokunmatik cihazda ve Clean Mode'da otomatik kapalı)
    // =========================================================================
    function initCustomCursor() {
        const cursor = document.getElementById("custom-cursor");
        if (!cursor) return;

        if (isTouchDevice()) {
            cursor.style.display = "none";
            return;
        }

        document.addEventListener("mousemove", (e) => {
            if (cleanMode) return;
            cursor.style.left = e.clientX + "px";
            cursor.style.top = e.clientY + "px";
        });

        document.addEventListener("mousedown", () => {
            if (!cleanMode) document.body.classList.add("clicking");
        });
        document.addEventListener("mouseup", () => {
            document.body.classList.remove("clicking");
        });
    }

    // =========================================================================
    // 3. CANVAS PARÇACIK AĞI (Mobil & Performans Optimizasyonlu)
    // =========================================================================
    function initParticles() {
        const canvas = document.getElementById("particle-canvas");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            mouse.radius = Math.min(130, (canvas.height / 140) * (canvas.width / 140));
            buildParticles();
        }

        class Particle {
            constructor(x, y, dx, dy, s) {
                this.x = x;
                this.y = y;
                this.dx = dx;
                this.dy = dy;
                this.s = s;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.s, 0, Math.PI * 2, false);
                ctx.fillStyle = "#00bfff";
                ctx.fill();
            }
            update() {
                if (this.x > canvas.width || this.x < 0) this.dx = -this.dx;
                if (this.y > canvas.height || this.y < 0) this.dy = -this.dy;

                if (mouse.x !== null && mouse.y !== null && !isTouchDevice()) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < mouse.radius + this.s) {
                        if (mouse.x < this.x && this.x < canvas.width - this.s * 10) this.x += 6;
                        if (mouse.x > this.x && this.x > this.s * 10) this.x -= 6;
                        if (mouse.y < this.y && this.y < canvas.height - this.s * 10) this.y += 6;
                        if (mouse.y > this.y && this.y > this.s * 10) this.y -= 6;
                    }
                }
                this.x += this.dx;
                this.y += this.dy;
                this.draw();
            }
        }

        function buildParticles() {
            particlesArray = [];
            const isMobile = window.innerWidth <= 768 || isTouchDevice();
            // Mobilde parçacık sayısını performans için ciddi oranda azalt
            const divisor = isMobile ? 28000 : 12500;
            const maxParticles = isMobile ? 28 : 88;
            const count = Math.min(maxParticles, Math.max(14, Math.floor((canvas.height * canvas.width) / divisor)));

            for (let i = 0; i < count; i++) {
                const s = Math.random() * 1.9 + 0.9;
                const x = Math.random() * (canvas.width - s * 4) + s * 2;
                const y = Math.random() * (canvas.height - s * 4) + s * 2;
                const speed = isMobile ? 0.55 : 0.85;
                const dx = (Math.random() * 2 - 1) * speed;
                const dy = (Math.random() * 2 - 1) * speed;
                particlesArray.push(new Particle(x, y, dx, dy, s));
            }
        }

        function connectParticles() {
            const maxDistSq = Math.min(22000, (canvas.width / 7) * (canvas.height / 7));
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a + 1; b < particlesArray.length; b++) {
                    const dx = particlesArray[a].x - particlesArray[b].x;
                    const dy = particlesArray[a].y - particlesArray[b].y;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < maxDistSq) {
                        const opacity = Math.max(0, (1 - distSq / maxDistSq) * 0.72);
                        ctx.strokeStyle = `rgba(0, 191, 255, ${opacity.toFixed(3)})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            if (cleanMode || document.hidden) {
                particleRafId = null;
                return;
            }
            particleRafId = requestAnimationFrame(animate);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
            }
            connectParticles();
        }

        window.JARVIS_PARTICLES = {
            start() {
                if (!particleRafId && !cleanMode && !document.hidden) {
                    animate();
                }
            },
            stop() {
                if (particleRafId) {
                    cancelAnimationFrame(particleRafId);
                    particleRafId = null;
                }
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        };

        window.addEventListener("mousemove", (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });
        window.addEventListener("mouseout", () => {
            mouse.x = null;
            mouse.y = null;
        });

        let resizeTimer;
        window.addEventListener("resize", () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(resizeCanvas, 160);
        });

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                window.JARVIS_PARTICLES.stop();
            } else if (!cleanMode) {
                window.JARVIS_PARTICLES.start();
            }
        });

        resizeCanvas();
        if (!cleanMode) animate();
    }

    // =========================================================================
    // 4. 3D TILT KART EFEKTİ (Dokunmatik ve Clean Mode'da devre dışı)
    // =========================================================================
    function bindTiltCards(root) {
        if (isTouchDevice()) return;
        const cards = (root || document).querySelectorAll(".tilt-card:not([data-tilt-bound])");
        cards.forEach((card) => {
            card.setAttribute("data-tilt-bound", "1");
            card.addEventListener("mousemove", (e) => {
                if (cleanMode) return;
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const cx = rect.width / 2;
                const cy = rect.height / 2;
                const rotateX = ((y - cy) / cy) * -6;
                const rotateY = ((x - cx) / cx) * 6;
                card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.015)`;
            });
            card.addEventListener("mouseleave", () => {
                card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
            });
        });
    }

    // =========================================================================
    // 5. CANLI HUD TELEMETRİSİ (Saat, Tarih, CPU, RAM)
    // =========================================================================
    function initHudTelemetry() {
        function updateHUD() {
            const now = new Date();
            const timeEl = document.getElementById("hud-time");
            const dateEl = document.getElementById("hud-date");
            const cpuEl = document.getElementById("hud-cpu");
            const ramEl = document.getElementById("hud-ram");

            if (timeEl) timeEl.textContent = now.toLocaleTimeString("en-GB", { hour12: false });
            if (dateEl) {
                const y = now.getFullYear();
                const m = String(now.getMonth() + 1).padStart(2, "0");
                const d = String(now.getDate()).padStart(2, "0");
                dateEl.textContent = `${y}-${m}-${d}`;
            }
            if (Math.random() > 0.5) {
                if (cpuEl) cpuEl.textContent = (Math.floor(Math.random() * 15) + 5) + "%";
                if (ramEl) ramEl.textContent = (Math.random() * (4.5 - 3.8) + 3.8).toFixed(1) + " GB / 32 GB";
            }
        }
        updateHUD();
        setInterval(updateHUD, 1000);
    }

    // =========================================================================
    // 6. YETENEK KALİBRASYONU (Render — Seviye Etiketleri + Araç Çipleri)
    // =========================================================================
    function renderSkills() {
        const container = document.getElementById("skills-list");
        if (!container) return;
        const dict = getDict();
        const skills = window.JARVIS_SKILLS_DATA || [];

        container.innerHTML = skills
            .map((s) => {
                const badgeText = dict.skills.levels[s.level] || s.level.toUpperCase();
                const badgeTip = dict.skills.levelTooltips[s.level] || "";
                const chipsHtml = (s.tools || [])
                    .map((tool) => `<span class="skill-chip">${esc(tool)}</span>`)
                    .join("");

                return `
                    <div class="skill-box-pro">
                        <div class="sb-header">
                            <div class="sb-title-group">
                                <span class="sb-name">${esc(s.name[currentLang])}</span>
                                <span class="skill-level-badge level-${esc(s.level)}" title="${esc(badgeTip)}">${esc(badgeText)}</span>
                            </div>
                        </div>
                        <div class="sb-track">
                            <div class="sb-fill" style="width: ${s.percent}%;"></div>
                        </div>
                        <div class="sb-chips">${chipsHtml}</div>
                    </div>
                `;
            })
            .join("");
    }

    // =========================================================================
    // 7. PROJE VERİ TABANI (Filtreleme & HUD Detay Modalı)
    // =========================================================================
    function renderProjectFilters() {
        const bar = document.getElementById("project-filters");
        if (!bar) return;
        const dict = getDict();
        const categories = ["all", "ai", "embedded", "web"];

        bar.innerHTML = categories
            .map((cat) => {
                const active = cat === currentCategory ? " active" : "";
                return `<button type="button" class="filter-btn${active}" data-cat="${cat}">${esc(dict.projects.filters[cat])}</button>`;
            })
            .join("");

        bar.querySelectorAll(".filter-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                currentCategory = btn.getAttribute("data-cat") || "all";
                renderProjectFilters();
                renderProjects();
            });
        });
    }

    function renderProjects() {
        const grid = document.getElementById("project-grid");
        if (!grid) return;
        const dict = getDict();
        const allProjects = window.JARVIS_PROJECTS_DATA || [];
        const filtered =
            currentCategory === "all"
                ? allProjects
                : allProjects.filter((p) => p.category === currentCategory);

        if (!filtered.length) {
            grid.innerHTML = `<div class="empty-projects">${esc(dict.projects.emptyMsg)}</div>`;
            return;
        }

        grid.innerHTML = filtered
            .map((p) => {
                const statusLabel = dict.projects.status[p.status] || p.status.toUpperCase();
                const descLines = (p.shortDesc[currentLang] || [])
                    .map((line) => `&gt; ${esc(line)}`)
                    .join("<br>");
                const tagsHtml = (p.techStack || [])
                    .slice(0, 6)
                    .map((t) => `<span class="tag">${esc(t)}</span>`)
                    .join("");

                return `
                    <article class="project-card tilt-card" data-project-id="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.title[currentLang])}">
                        <div class="project-corner"></div>
                        <div class="project-top-row">
                            <span class="project-icon">${p.icon}</span>
                            <div class="project-status status-${esc(p.status)}">
                                <span class="status-dot"></span> ${esc(statusLabel)}
                            </div>
                        </div>
                        <div class="project-name">${esc(p.title[currentLang])}</div>
                        <div class="project-desc">${descLines}</div>
                        <div class="project-tags">${tagsHtml}</div>
                        <div class="project-meta">
                            <span>// ${esc(p.version)} &nbsp;·&nbsp; ${esc(p.year)}</span>
                            <button type="button" class="project-btn" data-open-project="${esc(p.id)}">${esc(dict.projects.inspectBtn)}</button>
                        </div>
                    </article>
                `;
            })
            .join("");

        grid.querySelectorAll(".project-card").forEach((card) => {
            const id = card.getAttribute("data-project-id");
            card.addEventListener("click", () => openProjectModal(id));
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openProjectModal(id);
                }
            });
        });

        bindTiltCards(grid);
    }

    function openProjectModal(projectId) {
        const project = (window.JARVIS_PROJECTS_DATA || []).find((p) => p.id === projectId);
        const overlay = document.getElementById("project-detail-modal");
        if (!project || !overlay) return;

        currentProjectId = projectId;
        const dict = getDict();
        const m = dict.projects.modal;
        const statusLabel = dict.projects.status[project.status] || project.status;

        document.getElementById("pm-icon").textContent = project.icon;
        document.getElementById("pm-title").textContent = project.title[currentLang];
        document.getElementById("pm-meta").textContent = `// ${project.version} · ${project.year} · ${statusLabel}`;

        document.getElementById("pm-lbl-overview").textContent = m.overview;
        document.getElementById("pm-summary").textContent = project.summary[currentLang];

        document.getElementById("pm-lbl-tech").textContent = m.techStack;
        document.getElementById("pm-tech-tags").innerHTML = (project.techStack || [])
            .map((t) => `<span class="tag">${esc(t)}</span>`)
            .join("");

        document.getElementById("pm-lbl-challenge").textContent =
            (project.challengeTitle && project.challengeTitle[currentLang]) || m.challenge;
        document.getElementById("pm-challenge").textContent = project.challenge[currentLang];

        document.getElementById("pm-lbl-solution").textContent =
            (project.solutionTitle && project.solutionTitle[currentLang]) || m.solution;
        document.getElementById("pm-solution").textContent = project.solution[currentLang];

        const ghBtn = document.getElementById("pm-github-btn");
        if (project.githubUrl) {
            ghBtn.href = project.githubUrl;
            ghBtn.textContent = "⌘ " + m.githubBtn;
            ghBtn.classList.remove("disabled");
        } else {
            ghBtn.removeAttribute("href");
            ghBtn.textContent = "🔒 " + m.privateRepo;
            ghBtn.classList.add("disabled");
        }

        const demoBtn = document.getElementById("pm-demo-btn");
        if (project.demoUrl) {
            demoBtn.href = project.demoUrl;
            demoBtn.textContent = "↗ " + m.demoBtn;
            demoBtn.style.display = "inline-flex";
        } else {
            demoBtn.style.display = "none";
        }

        overlay.classList.add("open");
        overlay.setAttribute("aria-hidden", "false");
    }

    function closeProjectModal() {
        const overlay = document.getElementById("project-detail-modal");
        if (!overlay) return;
        overlay.classList.remove("open");
        overlay.setAttribute("aria-hidden", "true");
        currentProjectId = null;
    }

    // =========================================================================
    // 8. SYSTEM ALERT MODAL (Typewriter — Mevcut Özellik Korundu)
    // =========================================================================
    function openModal(baslik, metin) {
        const modal = document.getElementById("jarvis-modal");
        const header = modal.querySelector(".modal-header");
        const textArea = document.getElementById("typewriter-text");
        clearTimeout(typewriterTimeout);
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        header.textContent = baslik;
        textArea.innerHTML = "";

        if (cleanMode) {
            textArea.innerHTML = esc(metin).replace(/\n/g, "<br>");
            return;
        }

        let i = 0;
        const speed = 13;
        function typeWriter() {
            if (i < metin.length) {
                const ch = metin.charAt(i);
                textArea.innerHTML += ch === "\n" ? "<br>" : esc(ch);
                i++;
                typewriterTimeout = setTimeout(typeWriter, speed);
            }
        }
        typeWriter();
    }

    function closeModal() {
        const modal = document.getElementById("jarvis-modal");
        if (!modal) return;
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        clearTimeout(typewriterTimeout);
    }

    // Global fonksiyonlar (eski onclick uyumluluğu korunur)
    window.detayGoster = function (anahtar) {
        const modalData = getDict().techDb.modals[anahtar];
        if (modalData) openModal(modalData.title, modalData.content);
    };

    window.egitimDetay = function () {
        const box = document.getElementById("gizli-detay");
        const btn = document.getElementById("btn-detay");
        const dict = getDict();
        academicOpen = !academicOpen;
        if (box) box.classList.toggle("open", academicOpen);
        if (btn) btn.textContent = academicOpen ? dict.academic.btnHide : dict.academic.btnShow;
    };

    window.sistemKontrol = function () {
        const d = getDict().diagnostic;
        openModal(d.modalTitle, d.modalBody);
    };

    window.openModal = openModal;
    window.closeModal = closeModal;
    window.closeProjectModal = closeProjectModal;

    // =========================================================================
    // 9. TR / EN DİL UYGULAMA MOTORU
    // =========================================================================
    function applyLanguage() {
        const dict = getDict();
        const cfg = window.JARVIS_CONFIG;

        document.documentElement.lang = dict.htmlLang;
        document.title = dict.pageTitle;

        // Top HUD Bar
        const langBtn = document.getElementById("lang-toggle-btn");
        if (langBtn) {
            langBtn.textContent = currentLang === "tr" ? "TR / EN" : "EN / TR";
            langBtn.title = dict.controls.langTitle;
        }

        const topTermLabel = document.getElementById("top-terminal-label");
        if (topTermLabel) topTermLabel.textContent = dict.controls.terminalBtn;
        const topTermBtn = document.getElementById("top-terminal-btn");
        if (topTermBtn) topTermBtn.title = dict.controls.terminalTitle;

        const cvUrl = currentLang === "en" ? cfg.links.cvEn : cfg.links.cvTr;
        const topCvBtn = document.getElementById("top-cv-btn");
        if (topCvBtn) {
            topCvBtn.href = cvUrl;
            topCvBtn.title = dict.controls.cvTitle;
        }
        const topCvLabel = document.getElementById("top-cv-label");
        if (topCvLabel) topCvLabel.textContent = dict.controls.cvBtn;

        const commCvBtn = document.getElementById("comm-cv-btn");
        if (commCvBtn) {
            commCvBtn.href = cvUrl;
            commCvBtn.textContent = "📄 " + dict.comm.cvDownloadLabel;
        }

        // HUD Overlay Labels
        setText("lbl-hud-time", dict.hud.systemTime);
        setText("lbl-hud-date", dict.hud.date);
        setText("lbl-hud-location", dict.hud.location);
        setText("lbl-hud-coords", dict.hud.coords);
        setText("lbl-hud-weather", dict.hud.weather);
        setText("lbl-hud-cpu", dict.hud.cpuLoad);
        setText("lbl-hud-ram", dict.hud.memory);
        setText("lbl-hud-radar", dict.hud.radarScan);
        setText("lbl-hud-net", dict.hud.network);
        setText("hud-net-status", dict.hud.online);

        // Boot screen skip hint
        setText("boot-skip-hint", dict.boot.skipHint);

        // Hero
        setText("hero-system-title", dict.hero.systemTitle);
        setText("hero-owner-name", dict.hero.name);
        setText("hero-subtitle", dict.hero.subtitle);

        // Identity Card
        setText("identity-title", dict.identity.title);
        const p1 = document.getElementById("identity-p1");
        if (p1) p1.innerHTML = dict.identity.p1;
        setText("identity-p2", dict.identity.p2);
        setText("identity-quote", dict.identity.quote);

        // Technical Database Card
        setText("techdb-title", dict.techDb.title);
        setText("techdb-hint", dict.techDb.hint);
        ["misyon", "egitim", "dil", "strateji", "takim"].forEach((key) => {
            setText(`spec-lbl-${key}`, dict.techDb.specs[key].label);
            setText(`spec-val-${key}`, dict.techDb.specs[key].value);
        });

        // Academic Card
        setText("academic-title", dict.academic.title);
        setText("academic-uni", dict.academic.university);
        setText("academic-dept", dict.academic.department);
        setText("btn-detay", academicOpen ? dict.academic.btnHide : dict.academic.btnShow);
        setText("ac-proto-head", dict.academic.protocolHeader);
        setText("ac-status-lbl", dict.academic.statusLabel);
        setText("ac-status-val", dict.academic.statusValue);
        setText("ac-node-lbl", dict.academic.nodeLabel);
        setText("ac-node-val", dict.academic.nodeValue);
        setText("ac-dir-lbl", dict.academic.directiveLabel);
        setText("ac-dir-val", dict.academic.directiveValue);
        setText("ac-lang-lbl", dict.academic.langLabel);
        setText("ac-lang-val", dict.academic.langValue);
        setText("ac-team-lbl", dict.academic.teamLabel);
        setText("ac-team-val", dict.academic.teamValue);
        setText("ac-an-lbl", dict.academic.analysisLabel);
        setText("ac-an-body", dict.academic.analysisBody);

        // Skills
        setText("skills-title", dict.skills.title);
        setText("skills-subtitle", dict.skills.subtitle);
        renderSkills();

        // Projects
        setText("projects-section-title", dict.projects.sectionTitle);
        renderProjectFilters();
        renderProjects();
        if (currentProjectId) openProjectModal(currentProjectId);

        // Diagnostic & Modal Acknowledge
        setText("btn-diagnostic", dict.diagnostic.btnLabel);
        setText("btn-modal-ack", dict.diagnostic.acknowledge);

        // Secure Comm-Link
        setText("comm-label", dict.comm.label);
        setText("comm-hint", dict.comm.copyHint);
        setText("comm-form-title", dict.comm.formTitle);
        setText("lbl-cf-name", dict.comm.nameLabel);
        setText("lbl-cf-email", dict.comm.emailLabel);
        setText("lbl-cf-message", dict.comm.messageLabel);
        setPlaceholder("cf-name", dict.comm.namePlaceholder);
        setPlaceholder("cf-email", dict.comm.emailPlaceholder);
        setPlaceholder("cf-message", dict.comm.messagePlaceholder);
        setText("cf-submit-btn", dict.comm.submitBtn);

        // Footer (Nehir gizli mesajı her iki dilde de özgün kişisel dokunuş olarak korunur)
        setText("footer-copy", dict.footer.copy);
        setText("secret-nehir-msg", dict.footer.secretMessage);

        // Mode button label, weather & terminal
        updateModeButton();
        if (window.JARVIS_WEATHER) window.JARVIS_WEATHER.render();
        if (window.JARVIS_TERMINAL) window.JARVIS_TERMINAL.updateLabels();
    }

    function setText(id, text) {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    }

    function setPlaceholder(id, text) {
        const el = document.getElementById(id);
        if (el) el.placeholder = text;
    }

    // =========================================================================
    // 10. HUD MODE / CLEAN MODE ANAHTARI
    // =========================================================================
    function updateModeButton() {
        const btn = document.getElementById("mode-toggle-btn");
        if (!btn) return;
        const dict = getDict();
        btn.textContent = cleanMode ? "✦ " + dict.controls.cleanMode : "◈ " + dict.controls.hudMode;
        btn.title = dict.controls.modeTitle;
        btn.classList.toggle("active-clean", cleanMode);
        btn.setAttribute("aria-pressed", String(cleanMode));
    }

    function applyMode() {
        document.body.classList.toggle("clean-mode", cleanMode);
        updateModeButton();

        if (window.JARVIS_PARTICLES) {
            if (cleanMode) window.JARVIS_PARTICLES.stop();
            else window.JARVIS_PARTICLES.start();
        }
    }

    function toggleMode() {
        cleanMode = !cleanMode;
        try {
            localStorage.setItem(MODE_KEY, cleanMode ? "clean" : "hud");
        } catch (e) {}
        applyMode();
    }

    function toggleLang() {
        currentLang = currentLang === "tr" ? "en" : "tr";
        try {
            localStorage.setItem(LANG_KEY, currentLang);
        } catch (e) {}
        applyLanguage();
    }

    // =========================================================================
    // 11. SECURE COMM-LINK (E-posta Kopyala + İletişim Formu)
    // =========================================================================
    function initCommLink() {
        const cfg = window.JARVIS_CONFIG;

        // Dinamik hızlı erişim linklerini config'ten bağla
        const ghLinks = document.querySelectorAll("[data-link='github']");
        const liLinks = document.querySelectorAll("[data-link='linkedin']");
        const blogLinks = document.querySelectorAll("[data-link='blog']");
        ghLinks.forEach((a) => (a.href = cfg.links.github));
        liLinks.forEach((a) => (a.href = cfg.links.linkedin));
        blogLinks.forEach((a) => (a.href = cfg.links.blog));

        // E-posta kopyalama butonu
        const emailBtn = document.getElementById("email-btn");
        const emailText = document.getElementById("btn-text");
        if (emailText) emailText.textContent = cfg.email;

        if (emailBtn) {
            emailBtn.addEventListener("click", () => {
                const email = cfg.email;
                const onCopied = () => {
                    emailBtn.classList.add("copied");
                    if (emailText) emailText.textContent = getDict().comm.copied;
                    setTimeout(() => {
                        emailBtn.classList.remove("copied");
                        if (emailText) emailText.textContent = email;
                    }, 2200);
                };

                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(email).then(onCopied).catch(() => fallbackCopy(email, onCopied));
                } else {
                    fallbackCopy(email, onCopied);
                }
            });
        }

        // İletişim Formu (Web3Forms / Formspree)
        const form = document.getElementById("comm-form");
        const toast = document.getElementById("comm-toast");
        const submitBtn = document.getElementById("cf-submit-btn");

        function showToast(msg, type) {
            if (!toast) return;
            toast.textContent = msg;
            toast.className = `hud-toast show ${type}`;
        }

        if (form) {
            form.addEventListener("submit", async (e) => {
                e.preventDefault();
                const dict = getDict();
                const name = document.getElementById("cf-name").value.trim();
                const email = document.getElementById("cf-email").value.trim();
                const message = document.getElementById("cf-message").value.trim();

                if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 3) {
                    showToast(dict.comm.validationError, "error");
                    return;
                }

                const cfCfg = cfg.contactForm;
                const isPlaceholder =
                    (cfCfg.provider === "web3forms" && (!cfCfg.web3formsAccessKey || cfCfg.web3formsAccessKey.includes("YOUR_"))) ||
                    (cfCfg.provider === "formspree" && (!cfCfg.formspreeEndpoint || cfCfg.formspreeEndpoint.includes("YOUR_")));

                submitBtn.disabled = true;
                submitBtn.textContent = dict.comm.sendingBtn;

                // Henüz API anahtarı eklenmediyse HUD onay deneyimini test edebilmek için güvenli simülasyon göster
                if (isPlaceholder) {
                    setTimeout(() => {
                        showToast(dict.comm.toastDemo, "info");
                        form.reset();
                        submitBtn.disabled = false;
                        submitBtn.textContent = dict.comm.submitBtn;
                    }, 600);
                    return;
                }

                try {
                    let res;
                    if (cfCfg.provider === "formspree") {
                        res = await fetch(cfCfg.formspreeEndpoint, {
                            method: "POST",
                            headers: { "Content-Type": "application/json", Accept: "application/json" },
                            body: JSON.stringify({ name, email, message })
                        });
                    } else {
                        res = await fetch("https://api.web3forms.com/submit", {
                            method: "POST",
                            headers: { "Content-Type": "application/json", Accept: "application/json" },
                            body: JSON.stringify({
                                access_key: cfCfg.web3formsAccessKey,
                                subject: `J.A.R.V.I.S. Comm-Link — ${name}`,
                                from_name: name,
                                email,
                                message
                            })
                        });
                    }

                    if (!res.ok) throw new Error("HTTP " + res.status);
                    showToast(dict.comm.toastSuccess, "success");
                    form.reset();
                } catch (err) {
                    showToast(dict.comm.toastError, "error");
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.textContent = dict.comm.submitBtn;
                }
            });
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

    // =========================================================================
    // 12. MODALLAR & GİZLİ PROTOKOL ETKİLEŞİMLERİ
    // =========================================================================
    function initInteractions() {
        const langBtn = document.getElementById("lang-toggle-btn");
        const modeBtn = document.getElementById("mode-toggle-btn");
        if (langBtn) langBtn.addEventListener("click", toggleLang);
        if (modeBtn) modeBtn.addEventListener("click", toggleMode);

        // Modal arka planına tıklayınca veya Escape ile kapat
        const jarvisModal = document.getElementById("jarvis-modal");
        if (jarvisModal) {
            jarvisModal.addEventListener("click", (e) => {
                if (e.target === jarvisModal) closeModal();
            });
        }

        const projectModal = document.getElementById("project-detail-modal");
        if (projectModal) {
            projectModal.addEventListener("click", (e) => {
                if (e.target === projectModal) closeProjectModal();
            });
        }

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                closeModal();
                closeProjectModal();
            }
        });

        // Nehir gizli protokolü: mobilde dokununca da açılsın
        const secretEl = document.getElementById("secret-protocol");
        if (secretEl) {
            secretEl.addEventListener("click", () => {
                secretEl.classList.toggle("revealed");
            });
        }
    }

    // =========================================================================
    // INIT
    // =========================================================================
    window.JARVIS_APP = {
        getLang: () => currentLang,
        toggleLang,
        toggleMode,
        openProjectModal,
        closeProjectModal
    };

    document.addEventListener("DOMContentLoaded", () => {
        loadPreferences();
        initCustomCursor();
        initParticles();
        initHudTelemetry();
        initCommLink();
        initInteractions();
        applyMode();
        applyLanguage();
        bindTiltCards(document);

        if (window.JARVIS_TERMINAL) window.JARVIS_TERMINAL.init();
        if (window.JARVIS_WEATHER) {
            setInterval(() => window.JARVIS_WEATHER.refresh(), window.JARVIS_CONFIG.weather.refreshIntervalMs);
        }
        initBootScreen();
    });
})();
