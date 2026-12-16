/**
 * J.A.R.V.I.S. Core Blue — Studio-Grade 3D AUV Vitrin & Geçiş Simülasyonu (auv3d.js)
 * ----------------------------------------------------------------------------------
 * Deep Dive Dynamics: "Nazlı" (Gen-1) & "Atılay" (Gen-2)
 * - Three.js PBR (ACESFilmicToneMapping + PMREM RoomEnvironment + MeshPhysicalMaterial)
 * - Şeffaf akrilik basınç tüpü & ön kubbe (transmission, ior 1.49, clearcoat 1.0)
 * - Fırçalanmış/anodize alüminyum şasi, paslanmaz cıvatalar, karbon fiber destekler
 * - 3DEB-2.0 çok katmanlı PCB, 4S6P mavi batarya paketi, manyetik reed switch, kamera & hidrofon
 * - Nazlı (uzun şeffaf gövde + siyah itici kanatlar + 3 ön LED pod) vs
 *   Atılay (kompakt CNC siyah gövde + fırçalanmış üst kapak + 6 beyaz nozullu itici + 2 üst LED pod)
 * - Opsiyonel GLB desteği: models/nazli.glb veya models/atilay.glb varsa otomatik yükler
 * - Holografik tarama düzlemi (scan plane) + parçacık geçişi, Patlatılmış Görünüm,
 *   X-Ray/HUD Modu, Otomatik Dönüş, 3 Alt Sistem Odak Kamerası, TR/EN & Clean Mode uyumu.
 */
(function () {
    const CDN_SOURCES = [
        {
            three: "https://esm.sh/three@0.160.1",
            orbit: "https://esm.sh/three@0.160.1/examples/jsm/controls/OrbitControls.js",
            env: "https://esm.sh/three@0.160.1/examples/jsm/environments/RoomEnvironment.js",
            gltf: "https://esm.sh/three@0.160.1/examples/jsm/loaders/GLTFLoader.js"
        },
        {
            three: "https://cdn.jsdelivr.net/npm/three@0.160.1/+esm",
            orbit: "https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/controls/OrbitControls.js/+esm",
            env: "https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/environments/RoomEnvironment.js/+esm",
            gltf: "https://cdn.jsdelivr.net/npm/three@0.160.1/examples/jsm/loaders/GLTFLoader.js/+esm"
        }
    ];

    const I18N = {
        tr: {
            kicker: "DEEP DIVE DYNAMICS // 3D AUV VİTRİN & SİMÜLASYON",
            heading: "🌊 Otonom Su Altı Araçları — Nazlı & Atılay",
            nazliBtn: "NAZLI",
            nazliGen: "GEN-1",
            atilayBtn: "ATILAY",
            atilayGen: "GEN-2",
            loading: "3D Stüdyo Motoru & PBR Materyaller Yükleniyor...",
            webglErr: "WebGL veya 3D motor şu an başlatılamadı. Tarayıcı donanım hızlandırmasını kontrol edin.",
            orbitHint: "360° Sürükle · Kaydırarak Yakınlaştır",
            btnExplode: "Patlatılmış Görünüm",
            btnXray: "X-Ray / HUD Modu",
            btnRotate: "Otomatik Dönüş",
            btnReset: "Görünümü Sıfırla",
            focusCue: "ODAKLAN ↗",
            focusedCue: "AKTİF ●",
            vehicles: {
                nazli: {
                    badge: "DDD-01 // NAZLI AUV",
                    sub: "Modüler Basınç Tüpü · 6-İticili Kanatlı Şasi · 3x Ön LED",
                    subsystems: {
                        physical: {
                            title: "⚙️ Fiziksel Özellikler",
                            items: [
                                "680 × 440 × 270 mm modüler açık şasi",
                                "Şeffaf akrilik tüp + anodize siyah kanat plakaları",
                                "4 dikey kanat + 2 yatay itici (6-DOF kontrol)"
                            ],
                            focusText: "FİZİKSEL MİMARİ: CNC anodize alüminyum çerçeve, karbon yan destekler ve 6 adet nozullu su altı iticisi."
                        },
                        sensors: {
                            title: "📡 Sensörler & Akustik",
                            items: [
                                "BNO055 9-DOF IMU yönelim sensörü",
                                "DYP-L08 su altı ultrasonik mesafe sensörü",
                                "Ön kubbe kamera + simülasyonu doğrulanmış hidrofon dizilimi"
                            ],
                            focusText: "SENSÖRLER & AKUSTİK: Ön kubbe optik kamera, DYP-L08 mesafe sensörü ve alt hidrofon dizilimi odaklandı."
                        },
                        power: {
                            title: "🔋 Güç & Elektronik",
                            items: [
                                "4S6P Li-Ion yüksek kapasiteli mavi batarya paketi",
                                "3DEB-2.0 özel çok katmanlı güç dağıtım PCB'si",
                                "Temassız manyetik reed switch güç/kill anahtarı"
                            ],
                            focusText: "GÜÇ & ELEKTRONİK: Şeffaf basınç tüpü içinde 3DEB-2.0 PCB, 4S6P batarya paketi ve manyetik reed switch."
                        }
                    }
                },
                atilay: {
                    badge: "DDD-02 // ATILAY AUV",
                    sub: "Kompakt Hidrodinamik Gövde · 6 Beyaz İtici · RoboSub Nesli",
                    subsystems: {
                        physical: {
                            title: "⚙️ Fiziksel Özellikler",
                            items: [
                                "520 × 410 × 235 mm kompakt hidrodinamik şasi",
                                "CNC siyah çerçeve + fırçalanmış alüminyum üst güverte",
                                "4 köşe dikey + 2 yan yatay beyaz nozullu itici"
                            ],
                            focusText: "FİZİKSEL MİMARİ: Düşük sürtünmeli kompakt CNC gövde, fırçalanmış metal üst kapak ve 6 beyaz nozullu itici."
                        },
                        sensors: {
                            title: "📡 Sensörler & Akustik",
                            items: [
                                "BNO055 IMU + yüksek hassasiyetli derinlik sensörü",
                                "DYP-L08 akustik mesafe & 2x üst LED aydınlatma",
                                "Geniş açılı ön kubbe kamera + simülasyonu doğrulanmış hidrofon"
                            ],
                            focusText: "SENSÖRLER & AKUSTİK: Geniş kubbe optik sistem, üst çift LED pod ve alt akustik hidrofon dizilimi."
                        },
                        power: {
                            title: "🔋 Güç & Elektronik",
                            items: [
                                "Yüksek deşarjlı 4S6P kompakt batarya mimarisi",
                                "3DEB-2.0 revize güç dağıtımı & regülasyon PCB'si",
                                "Manyetik reed switch güvenlik anahtarı & temiz kablaj"
                            ],
                            focusText: "GÜÇ & ELEKTRONİK: Yenilenmiş 3DEB-2.0 PCB yerleşimi, 4S6P güç bloğu ve temassız reed switch güvenliği."
                        }
                    }
                }
            }
        },
        en: {
            kicker: "DEEP DIVE DYNAMICS // 3D AUV SHOWCASE & SIMULATION",
            heading: "🌊 Autonomous Underwater Vehicles — Nazlı & Atılay",
            nazliBtn: "NAZLI",
            nazliGen: "GEN-1",
            atilayBtn: "ATILAY",
            atilayGen: "GEN-2",
            loading: "Initializing 3D Studio Engine & PBR Materials...",
            webglErr: "WebGL or 3D engine could not be initialized. Please check hardware acceleration.",
            orbitHint: "Drag 360° · Scroll to Zoom",
            btnExplode: "Exploded View",
            btnXray: "X-Ray / HUD Mode",
            btnRotate: "Auto-Rotate",
            btnReset: "Reset View",
            focusCue: "FOCUS ↗",
            focusedCue: "ACTIVE ●",
            vehicles: {
                nazli: {
                    badge: "DDD-01 // NAZLI AUV",
                    sub: "Modular Pressure Tube · Wing-Mounted 6-Thruster · 3x Front LED",
                    subsystems: {
                        physical: {
                            title: "⚙️ Physical Specs",
                            items: [
                                "680 × 440 × 270 mm modular open-frame chassis",
                                "Clear acrylic tube + matte-black anodized thruster wings",
                                "4 vertical wing + 2 horizontal shrouded thrusters"
                            ],
                            focusText: "PHYSICAL ARCHITECTURE: CNC anodized aluminum frame, carbon supports, and 6 shrouded underwater thrusters."
                        },
                        sensors: {
                            title: "📡 Sensors & Acoustics",
                            items: [
                                "BNO055 9-DOF IMU orientation telemetry",
                                "DYP-L08 underwater ultrasonic ranging sensor",
                                "Front dome camera + simulation-verified hydrophone array"
                            ],
                            focusText: "SENSORS & ACOUSTICS: Focused on front dome optical lens, DYP-L08 ranging unit, and bottom hydrophone array."
                        },
                        power: {
                            title: "🔋 Power & Electronics",
                            items: [
                                "4S6P high-capacity Li-Ion blue cell battery pack",
                                "3DEB-2.0 custom multi-layer power distribution PCB",
                                "Contactless magnetic reed switch power/kill module"
                            ],
                            focusText: "POWER & ELECTRONICS: Internal 3DEB-2.0 PCB stack, 4S6P battery pack, and magnetic reed switch inside the clear hull."
                        }
                    }
                },
                atilay: {
                    badge: "DDD-02 // ATILAY AUV",
                    sub: "Compact Hydrodynamic Hull · 6 White Thrusters · RoboSub Gen",
                    subsystems: {
                        physical: {
                            title: "⚙️ Physical Specs",
                            items: [
                                "520 × 410 × 235 mm compact hydrodynamic frame",
                                "Matte-black CNC chassis + brushed aluminum top deck",
                                "4 corner vertical + 2 flank horizontal white thrusters"
                            ],
                            focusText: "PHYSICAL ARCHITECTURE: Low-drag compact CNC body, brushed metallic deck, and 6 satin-white shrouded thrusters."
                        },
                        sensors: {
                            title: "📡 Sensors & Acoustics",
                            items: [
                                "BNO055 IMU + precision pressure/depth telemetry",
                                "DYP-L08 acoustic rangefinder & dual top LED flood pods",
                                "Wide-angle dome camera + simulation-verified hydrophone array"
                            ],
                            focusText: "SENSORS & ACOUSTICS: Wide front dome camera, top dual LED pods, and belly acoustic hydrophone array."
                        },
                        power: {
                            title: "🔋 Power & Electronics",
                            items: [
                                "High-discharge 4S6P compact battery architecture",
                                "Revised 3DEB-2.0 power distribution & regulation PCB",
                                "Magnetic reed switch safety kill & clean harness routing"
                            ],
                            focusText: "POWER & ELECTRONICS: Updated 3DEB-2.0 PCB layout, 4S6P power block, and contactless reed switch module."
                        }
                    }
                }
            }
        }
    };

    // Kamera ön ayarları (her araç ve alt sistem için özel odak koordinatları)
    const CAMERA_PRESETS = {
        nazli: {
            default: { pos: [3.45, 1.85, 3.65], target: [0, 0.05, 0] },
            exploded: { pos: [4.75, 2.25, 5.05], target: [0, 0.05, 0.08] },
            physical: { pos: [3.95, 2.25, 2.75], target: [0, -0.05, 0] },
            sensors: { pos: [2.25, -0.55, 2.65], target: [0.35, -0.45, 0.9] },
            power: { pos: [1.95, 1.15, 1.65], target: [0, 0.35, 0.05] }
        },
        atilay: {
            default: { pos: [3.15, 1.85, 3.25], target: [0, 0.02, 0] },
            exploded: { pos: [4.45, 2.15, 4.65], target: [0, 0.06, 0.05] },
            physical: { pos: [3.6, 2.15, 2.45], target: [0, 0.05, 0] },
            sensors: { pos: [2.1, 0.35, 2.55], target: [0.15, -0.15, 0.85] },
            power: { pos: [2.05, 1.05, 1.25], target: [0, 0.05, -0.05] }
        }
    };

    const state = {
        vehicle: "nazli", // 'nazli' | 'atilay'
        exploded: false,
        explodeProgress: 0,
        xray: false,
        autoRotate: true,
        activeFocus: null, // null | 'physical' | 'sensors' | 'power'
        inView: true,
        transitioning: false,
        initialized: false
    };

    let THREE = null;
    let OrbitControls = null;
    let RoomEnvironment = null;
    let GLTFLoader = null;

    let renderer, scene, camera, controls;
    let vehicleHolder = null;
    let vehicleModels = { nazli: null, atilay: null };
    let scanPlaneMesh = null;
    let scanRingMesh = null;
    let scanParticles = null;
    let floorGrid = null;
    let baseRing = null;
    let clock = null;
    let rafId = null;

    // Kamera yumuşak odak geçiş durumu
    const camAnim = {
        active: false,
        startPos: null,
        endPos: null,
        startTarget: null,
        endTarget: null,
        t: 0,
        duration: 0.85
    };

    // Holografik araç değişim animasyonu
    const holoTrans = {
        active: false,
        progress: 0,
        swapped: false,
        targetVehicle: "nazli"
    };

    function getLang() {
        if (window.JARVIS_APP && typeof window.JARVIS_APP.getLang === "function") {
            return window.JARVIS_APP.getLang() === "en" ? "en" : "tr";
        }
        return document.documentElement.lang === "en" ? "en" : "tr";
    }

    function getDict() {
        return I18N[getLang()] || I18N.tr;
    }

    function esc(s) {
        return String(s == null ? "" : s)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    // =========================================================================
    // 1. UI İSKELETİ OLUŞTURMA & TR/EN GÜNCELLEME
    // =========================================================================
    function buildShell() {
        const section = document.getElementById("auv3d-section");
        if (!section) return false;

        section.innerHTML = `
            <div class="auv3d-shell">
                <div class="auv3d-header">
                    <div class="auv3d-title-block">
                        <span class="auv3d-kicker" id="auv3d-kicker"></span>
                        <h2 class="auv3d-heading" id="auv3d-heading"></h2>
                    </div>
                    <div class="auv3d-switcher" role="tablist" aria-label="AUV Model">
                        <button type="button" class="auv3d-veh-btn active" id="auv3d-btn-nazli" data-veh="nazli" role="tab" aria-selected="true">
                            <span id="auv3d-lbl-nazli">NAZLI</span>
                            <span class="auv3d-gen-tag" id="auv3d-gen-nazli">GEN-1</span>
                        </button>
                        <button type="button" class="auv3d-veh-btn" id="auv3d-btn-atilay" data-veh="atilay" role="tab" aria-selected="false">
                            <span id="auv3d-lbl-atilay">ATILAY</span>
                            <span class="auv3d-gen-tag" id="auv3d-gen-atilay">GEN-2</span>
                        </button>
                    </div>
                </div>

                <div class="auv3d-viewport-wrap">
                    <div class="auv3d-canvas-host" id="auv3d-canvas-host"></div>
                    <div class="auv3d-scan-flash" id="auv3d-scan-flash"></div>

                    <div class="auv3d-hud-tl">
                        <span class="auv3d-badge">
                            <span class="auv3d-live-dot"></span>
                            <span id="auv3d-veh-badge">DDD-01 // NAZLI AUV</span>
                        </span>
                        <span class="auv3d-veh-sub" id="auv3d-veh-sub"></span>
                    </div>

                    <div class="auv3d-hud-tr">
                        <span class="auv3d-badge" id="auv3d-mode-badge">PBR STUDIO</span>
                    </div>

                    <div class="auv3d-hud-bl">
                        <div class="auv3d-focus-pill" id="auv3d-focus-pill"></div>
                    </div>

                    <div class="auv3d-hud-br" id="auv3d-orbit-hint"></div>

                    <div class="auv3d-loader" id="auv3d-loader">
                        <div class="auv3d-spinner"></div>
                        <div class="auv3d-loader-msg" id="auv3d-loader-msg"></div>
                    </div>
                </div>

                <div class="auv3d-controls">
                    <div class="auv3d-ctrl-group">
                        <button type="button" class="auv3d-ctrl-btn" id="auv3d-btn-explode" aria-pressed="false">❖ <span id="auv3d-lbl-explode"></span></button>
                        <button type="button" class="auv3d-ctrl-btn" id="auv3d-btn-xray" aria-pressed="false">◈ <span id="auv3d-lbl-xray"></span></button>
                        <button type="button" class="auv3d-ctrl-btn active" id="auv3d-btn-rotate" aria-pressed="true">↻ <span id="auv3d-lbl-rotate"></span></button>
                    </div>
                    <div class="auv3d-ctrl-group">
                        <button type="button" class="auv3d-ctrl-btn" id="auv3d-btn-reset">⌖ <span id="auv3d-lbl-reset"></span></button>
                    </div>
                </div>

                <div class="auv3d-subsystems" id="auv3d-subsystems"></div>
            </div>
        `;

        bindUiEvents();
        updateUiText();
        return true;
    }

    function updateUiText() {
        const d = getDict();
        const vehData = d.vehicles[state.vehicle];

        setText("auv3d-kicker", d.kicker);
        setText("auv3d-heading", d.heading);
        setText("auv3d-lbl-nazli", d.nazliBtn);
        setText("auv3d-gen-nazli", d.nazliGen);
        setText("auv3d-lbl-atilay", d.atilayBtn);
        setText("auv3d-gen-atilay", d.atilayGen);
        setText("auv3d-veh-badge", vehData.badge);
        setText("auv3d-veh-sub", vehData.sub);
        setText("auv3d-orbit-hint", d.orbitHint);
        setText("auv3d-lbl-explode", d.btnExplode);
        setText("auv3d-lbl-xray", d.btnXray);
        setText("auv3d-lbl-rotate", d.btnRotate);
        setText("auv3d-lbl-reset", d.btnReset);

        const loaderMsg = document.getElementById("auv3d-loader-msg");
        if (loaderMsg && !state.initialized) loaderMsg.textContent = d.loading;

        const modeBadge = document.getElementById("auv3d-mode-badge");
        if (modeBadge) {
            modeBadge.textContent = state.xray
                ? "X-RAY // HUD WIRE"
                : state.exploded
                ? "CAD // EXPLODED"
                : "PBR // STUDIO";
        }

        renderSubsystemCards();
        updateFocusPill();
    }

    function renderSubsystemCards() {
        const container = document.getElementById("auv3d-subsystems");
        if (!container) return;
        const d = getDict();
        const subs = d.vehicles[state.vehicle].subsystems;
        const order = ["physical", "sensors", "power"];

        container.innerHTML = order
            .map((key) => {
                const sub = subs[key];
                const isAct = state.activeFocus === key;
                const itemsHtml = sub.items.map((it) => `<li>${esc(it)}</li>`).join("");
                return `
                    <button type="button" class="auv3d-sub-card${isAct ? " active" : ""}" data-focus="${key}" aria-pressed="${isAct}">
                        <div class="auv3d-sub-top">
                            <h3 class="auv3d-sub-title">${esc(sub.title)}</h3>
                            <span class="auv3d-sub-zoom">${esc(isAct ? d.focusedCue : d.focusCue)}</span>
                        </div>
                        <ul class="auv3d-sub-list">${itemsHtml}</ul>
                    </button>
                `;
            })
            .join("");

        container.querySelectorAll(".auv3d-sub-card").forEach((card) => {
            card.addEventListener("click", () => {
                const key = card.getAttribute("data-focus");
                focusSubsystem(state.activeFocus === key ? null : key);
            });
        });
    }

    function updateFocusPill() {
        const pill = document.getElementById("auv3d-focus-pill");
        if (!pill) return;
        if (!state.activeFocus) {
            pill.classList.remove("show");
            return;
        }
        const sub = getDict().vehicles[state.vehicle].subsystems[state.activeFocus];
        pill.textContent = sub ? sub.focusText : "";
        pill.classList.add("show");
    }

    function setText(id, val) {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    }

    function bindUiEvents() {
        document.getElementById("auv3d-btn-nazli")?.addEventListener("click", () => switchVehicle("nazli"));
        document.getElementById("auv3d-btn-atilay")?.addEventListener("click", () => switchVehicle("atilay"));

        document.getElementById("auv3d-btn-explode")?.addEventListener("click", (e) => {
            state.exploded = !state.exploded;
            e.currentTarget.classList.toggle("active", state.exploded);
            e.currentTarget.setAttribute("aria-pressed", String(state.exploded));
            if (state.exploded) {
                state.activeFocus = null;
                applySubsystemHighlight();
                animateCameraTo(CAMERA_PRESETS[state.vehicle].exploded);
            } else if (!state.activeFocus) {
                animateCameraTo(
                    state.exploded
                        ? CAMERA_PRESETS[state.vehicle].exploded
                        : CAMERA_PRESETS[state.vehicle].default
                );
            }
            updateUiText();
        });

        document.getElementById("auv3d-btn-xray")?.addEventListener("click", (e) => {
            state.xray = !state.xray;
            e.currentTarget.classList.toggle("active", state.xray);
            e.currentTarget.setAttribute("aria-pressed", String(state.xray));
            applyXrayState();
            updateUiText();
        });

        document.getElementById("auv3d-btn-rotate")?.addEventListener("click", (e) => {
            state.autoRotate = !state.autoRotate;
            e.currentTarget.classList.toggle("active", state.autoRotate);
            e.currentTarget.setAttribute("aria-pressed", String(state.autoRotate));
            if (controls) controls.autoRotate = state.autoRotate;
        });

        document.getElementById("auv3d-btn-reset")?.addEventListener("click", () => {
            state.activeFocus = null;
            if (state.exploded) {
                state.exploded = false;
                const exBtn = document.getElementById("auv3d-btn-explode");
                if (exBtn) {
                    exBtn.classList.remove("active");
                    exBtn.setAttribute("aria-pressed", "false");
                }
            }
            applySubsystemHighlight();
            animateCameraTo(CAMERA_PRESETS[state.vehicle].default);
            updateUiText();
        });
    }

    // =========================================================================
    // 2. THREE.JS DİNAMİK YÜKLEME (Çift CDN Yedekli)
    // =========================================================================
    async function loadThreeModules() {
        let lastErr = null;
        for (const src of CDN_SOURCES) {
            try {
                const [threeMod, orbitMod, envMod, gltfMod] = await Promise.all([
                    import(src.three),
                    import(src.orbit),
                    import(src.env).catch(() => null),
                    import(src.gltf).catch(() => null)
                ]);
                THREE = threeMod;
                OrbitControls = orbitMod.OrbitControls;
                RoomEnvironment = envMod ? envMod.RoomEnvironment : null;
                GLTFLoader = gltfMod ? gltfMod.GLTFLoader : null;
                return true;
            } catch (err) {
                lastErr = err;
            }
        }
        throw lastErr || new Error("Three.js CDN load failed");
    }

    // =========================================================================
    // 3. PBR MALZEME KÜTÜPHANESİ (Stüdyo CAD Kalitesi)
    // =========================================================================
    function createMaterials() {
        // Karbon fiber prosedürel dokusu
        const cfCanvas = document.createElement("canvas");
        cfCanvas.width = 64;
        cfCanvas.height = 64;
        const cfCtx = cfCanvas.getContext("2d");
        cfCtx.fillStyle = "#12161c";
        cfCtx.fillRect(0, 0, 64, 64);
        cfCtx.fillStyle = "#1f2630";
        for (let y = 0; y < 64; y += 8) {
            for (let x = 0; x < 64; x += 8) {
                if ((x / 8 + y / 8) % 2 === 0) {
                    cfCtx.fillRect(x, y, 6, 4);
                } else {
                    cfCtx.fillRect(x + 2, y + 4, 6, 4);
                }
            }
        }
        const cfTex = new THREE.CanvasTexture(cfCanvas);
        cfTex.wrapS = THREE.RepeatWrapping;
        cfTex.wrapT = THREE.RepeatWrapping;
        cfTex.repeat.set(6, 3);

        // 3DEB-2.0 PCB prosedürel iz & serigrafi dokusu
        const pcbCanvas = document.createElement("canvas");
        pcbCanvas.width = 256;
        pcbCanvas.height = 128;
        const pCtx = pcbCanvas.getContext("2d");
        pCtx.fillStyle = "#0b3b24";
        pCtx.fillRect(0, 0, 256, 128);
        pCtx.strokeStyle = "#1e7a48";
        pCtx.lineWidth = 1.5;
        for (let i = 10; i < 246; i += 14) {
            pCtx.beginPath();
            pCtx.moveTo(i, 8);
            pCtx.lineTo(i, 120);
            pCtx.stroke();
        }
        for (let j = 16; j < 120; j += 18) {
            pCtx.beginPath();
            pCtx.moveTo(8, j);
            pCtx.lineTo(248, j);
            pCtx.stroke();
        }
        pCtx.fillStyle = "#d4af37";
        for (let i = 18; i < 240; i += 24) {
            pCtx.beginPath();
            pCtx.arc(i, 14, 2.5, 0, Math.PI * 2);
            pCtx.arc(i, 114, 2.5, 0, Math.PI * 2);
            pCtx.fill();
        }
        pCtx.fillStyle = "#e8f5ee";
        pCtx.font = "bold 12px monospace";
        pCtx.fillText("3DEB-2.0 // DEEP DIVE DYNAMICS", 22, 68);
        const pcbTex = new THREE.CanvasTexture(pcbCanvas);

        return {
            acrylic: new THREE.MeshPhysicalMaterial({
                color: 0xdff6ff,
                metalness: 0.02,
                roughness: 0.06,
                transmission: 0.88,
                transparent: true,
                opacity: 1,
                ior: 1.49,
                thickness: 0.22,
                clearcoat: 1.0,
                clearcoatRoughness: 0.05,
                reflectivity: 0.9,
                side: THREE.DoubleSide
            }),
            domeGlass: new THREE.MeshPhysicalMaterial({
                color: 0xe8f9ff,
                metalness: 0.04,
                roughness: 0.04,
                transmission: 0.91,
                transparent: true,
                opacity: 1,
                ior: 1.49,
                thickness: 0.28,
                clearcoat: 1.0,
                clearcoatRoughness: 0.04,
                reflectivity: 0.95
            }),
            darkAlum: new THREE.MeshStandardMaterial({
                color: 0x1b2028,
                metalness: 0.85,
                roughness: 0.28
            }),
            matteBlack: new THREE.MeshStandardMaterial({
                color: 0x13161b,
                metalness: 0.65,
                roughness: 0.36
            }),
            brushedSilver: new THREE.MeshStandardMaterial({
                color: 0xaab4be,
                metalness: 0.9,
                roughness: 0.24
            }),
            stainlessBolt: new THREE.MeshStandardMaterial({
                color: 0xdce4ec,
                metalness: 0.95,
                roughness: 0.16
            }),
            carbonFiber: new THREE.MeshStandardMaterial({
                map: cfTex,
                metalness: 0.45,
                roughness: 0.34
            }),
            whiteShroud: new THREE.MeshPhysicalMaterial({
                color: 0xeaf0f6,
                metalness: 0.12,
                roughness: 0.22,
                clearcoat: 0.75,
                clearcoatRoughness: 0.18
            }),
            pcbGreen: new THREE.MeshStandardMaterial({
                map: pcbTex,
                metalness: 0.25,
                roughness: 0.42
            }),
            pcbDark: new THREE.MeshStandardMaterial({
                color: 0x101c18,
                metalness: 0.3,
                roughness: 0.45
            }),
            icChip: new THREE.MeshStandardMaterial({
                color: 0x15181e,
                metalness: 0.35,
                roughness: 0.4
            }),
            batteryBlue: new THREE.MeshStandardMaterial({
                color: 0x1d78d8,
                metalness: 0.25,
                roughness: 0.32
            }),
            copperGold: new THREE.MeshStandardMaterial({
                color: 0xd9a441,
                metalness: 0.92,
                roughness: 0.2
            }),
            wireYellow: new THREE.MeshStandardMaterial({
                color: 0xe6b832,
                metalness: 0.1,
                roughness: 0.55
            }),
            wireRed: new THREE.MeshStandardMaterial({
                color: 0xd63638,
                metalness: 0.1,
                roughness: 0.55
            }),
            cameraLens: new THREE.MeshPhysicalMaterial({
                color: 0x0b1a2e,
                metalness: 0.2,
                roughness: 0.05,
                clearcoat: 1.0,
                reflectivity: 1.0
            }),
            ledGlowWarm: new THREE.MeshStandardMaterial({
                color: 0xfff0c4,
                emissive: 0xffd27a,
                emissiveIntensity: 0.65,
                metalness: 0.4,
                roughness: 0.2
            }),
            ledStatusGreen: new THREE.MeshStandardMaterial({
                color: 0x00ff88,
                emissive: 0x00ff88,
                emissiveIntensity: 2.2
            }),
            ledStatusCyan: new THREE.MeshStandardMaterial({
                color: 0x00bfff,
                emissive: 0x00bfff,
                emissiveIntensity: 2.2
            }),
            reedGlass: new THREE.MeshPhysicalMaterial({
                color: 0xa6f0ff,
                transmission: 0.72,
                transparent: true,
                roughness: 0.1,
                ior: 1.48
            }),
            xrayOuter: new THREE.MeshBasicMaterial({
                color: 0x00bfff,
                wireframe: true,
                transparent: true,
                opacity: 0.26
            }),
            holoWire: new THREE.MeshBasicMaterial({
                color: 0x00e5ff,
                wireframe: true,
                transparent: true,
                opacity: 0.52
            })
        };
    }

    // =========================================================================
    // 4. ORTAK YÜKSEK DETAYLI ALT BİLEŞEN ÜRETİCİLERİ
    // =========================================================================
    function createBoltRing(radius, count, axis, mat) {
        const g = new THREE.Group();
        const headGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.022, 8);
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            const m = new THREE.Mesh(headGeo, mat);
            if (axis === "z") {
                m.rotation.x = Math.PI / 2;
                m.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
            } else {
                m.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius);
            }
            g.add(m);
        }
        return g;
    }

    // Detaylı Nozullu Su Altı İticisi (Shroud + Konik Motor Gövdesi + Dönen Pervane + Kablo)
    function createThruster(mats, opts) {
        const {
            shroudMat,
            coneMat,
            bladeMat,
            scale = 1,
            propellersList,
            spinDir = 1
        } = opts;

        const thruster = new THREE.Group();

        // Dış hidrodinamik nozul (LatheGeometry ile pahlı profesyonel profil)
        const shroudPts = [
            new THREE.Vector2(0.185, -0.11),
            new THREE.Vector2(0.215, -0.095),
            new THREE.Vector2(0.225, 0.0),
            new THREE.Vector2(0.215, 0.1),
            new THREE.Vector2(0.19, 0.115),
            new THREE.Vector2(0.175, 0.09),
            new THREE.Vector2(0.175, -0.09),
            new THREE.Vector2(0.185, -0.11)
        ];
        const shroudGeo = new THREE.LatheGeometry(shroudPts, 28);
        const shroud = new THREE.Mesh(shroudGeo, shroudMat);
        thruster.add(shroud);

        // 3 adet stator destek kanatçığı
        const strutGeo = new THREE.BoxGeometry(0.018, 0.05, 0.165);
        for (let i = 0; i < 3; i++) {
            const strut = new THREE.Mesh(strutGeo, coneMat);
            const a = (i / 3) * Math.PI * 2;
            strut.position.set(Math.sin(a) * 0.09, -0.04, Math.cos(a) * 0.09);
            strut.rotation.y = a;
            thruster.add(strut);
        }

        // Alt hidrodinamik konik motor gövdesi
        const coneGeo = new THREE.ConeGeometry(0.105, 0.24, 24);
        const cone = new THREE.Mesh(coneGeo, coneMat);
        cone.rotation.x = Math.PI;
        cone.position.y = -0.16;
        thruster.add(cone);

        // Üst motor şaft yuvası & kubbe spinner
        const hubBase = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.088, 0.11, 20), coneMat);
        hubBase.position.y = -0.01;
        thruster.add(hubBase);

        // Dönen pervane grubu
        const propGroup = new THREE.Group();
        propGroup.position.y = 0.045;
        const spinner = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), coneMat);
        propGroup.add(spinner);

        const bladeGeo = new THREE.BoxGeometry(0.048, 0.008, 0.145);
        for (let i = 0; i < 4; i++) {
            const bladeHolder = new THREE.Group();
            bladeHolder.rotation.y = (i / 4) * Math.PI * 2;
            const blade = new THREE.Mesh(bladeGeo, bladeMat);
            blade.position.set(0, -0.01, 0.092);
            blade.rotation.z = 0.36 * spinDir;
            bladeHolder.add(blade);
            propGroup.add(bladeHolder);
        }
        thruster.add(propGroup);
        if (propellersList) propellersList.push({ mesh: propGroup, dir: spinDir });

        // Su altı kablo çıkış rakoru
        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.16, 8), mats.matteBlack);
        cable.rotation.z = Math.PI / 2;
        cable.position.set(-0.24, -0.05, 0);
        thruster.add(cable);

        thruster.scale.setScalar(scale);
        return thruster;
    }

    // 3x6 Çoklu LED Su Altı Projektör Podu (Referans görsellerdeki ikonik LED blokları)
    function createLedPod(mats, scale = 1) {
        const pod = new THREE.Group();
        const housing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.17), mats.matteBlack);
        pod.add(housing);

        const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.13, 0.02), mats.darkAlum);
        bezel.position.z = 0.082;
        pod.add(bezel);

        const lensGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.015, 10);
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 6; c++) {
                const led = new THREE.Mesh(lensGeo, mats.ledGlowWarm);
                led.rotation.x = Math.PI / 2;
                led.position.set(-0.105 + c * 0.042, 0.036 - r * 0.036, 0.09);
                pod.add(led);
            }
        }

        // Üst soğutucu kanatçıklar
        for (let i = -2; i <= 2; i++) {
            const fin = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.024, 0.14), mats.darkAlum);
            fin.position.set(i * 0.055, 0.09, -0.01);
            pod.add(fin);
        }

        pod.scale.setScalar(scale);
        return pod;
    }

    // İç Elektronik Paketi: 3DEB-2.0 PCB + 4S6P Batarya + Reed Switch + Kamera + Kablolar
    function createInternalElectronics(mats, opts) {
        const { length = 1.55, compact = false, ledArray } = opts;

        const pcbGroup = new THREE.Group();
        const batteryGroup = new THREE.Group();
        const cameraGroup = new THREE.Group();
        const reedGroup = new THREE.Group();

        // 1) Ana 3DEB-2.0 Çok Katmanlı PCB & Güç Dağıtım Katmanı
        const pcbLen = compact ? 0.85 : 1.18;
        const pcbWidth = compact ? 0.56 : 0.62;
        const mainBoard = new THREE.Mesh(new THREE.BoxGeometry(pcbWidth, 0.03, pcbLen), mats.pcbGreen);
        mainBoard.position.set(0, -0.04, compact ? -0.1 : -0.18);
        pcbGroup.add(mainBoard);

        const upperBoard = new THREE.Mesh(new THREE.BoxGeometry(pcbWidth * 0.88, 0.025, pcbLen * 0.72), mats.pcbDark);
        upperBoard.position.set(0, 0.11, compact ? -0.12 : -0.22);
        pcbGroup.add(upperBoard);

        // Alüminyum standoff destek çubukları
        const standoffGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.15, 8);
        [
            [-pcbWidth * 0.38, -pcbLen * 0.3],
            [pcbWidth * 0.38, -pcbLen * 0.3],
            [-pcbWidth * 0.38, pcbLen * 0.28],
            [pcbWidth * 0.38, pcbLen * 0.28]
        ].forEach(([sx, sz]) => {
            const s = new THREE.Mesh(standoffGeo, mats.brushedSilver);
            s.position.set(sx, 0.035, sz + (compact ? -0.1 : -0.18));
            pcbGroup.add(s);
        });

        // Mikrodenetleyici (MCU), güç IC'leri, soğutucu blok ve kapasitörler
        const mcu = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.026, 0.14), mats.icChip);
        mcu.position.set(0, 0.135, compact ? -0.08 : -0.16);
        pcbGroup.add(mcu);

        const heatsink = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.22), mats.darkAlum);
        heatsink.position.set(0.08, 0.17, compact ? -0.34 : -0.52);
        pcbGroup.add(heatsink);

        const capGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.075, 12);
        for (let i = 0; i < 4; i++) {
            const cap = new THREE.Mesh(capGeo, i % 2 === 0 ? mats.darkAlum : mats.copperGold);
            cap.position.set(-0.18 + i * 0.075, 0.015, compact ? -0.32 : -0.45);
            pcbGroup.add(cap);
        }

        // Sarı ve kırmızı güç kablajı (Referans görseldeki ikonik sarı/kırmızı bağlantılar)
        const wireGeo = new THREE.CylinderGeometry(0.014, 0.014, pcbLen * 0.65, 8);
        const wY1 = new THREE.Mesh(wireGeo, mats.wireYellow);
        wY1.rotation.x = Math.PI / 2;
        wY1.position.set(-0.22, 0.06, compact ? -0.12 : -0.16);
        pcbGroup.add(wY1);

        const wY2 = new THREE.Mesh(wireGeo, mats.wireYellow);
        wY2.rotation.x = Math.PI / 2;
        wY2.position.set(0.22, 0.06, compact ? -0.12 : -0.16);
        pcbGroup.add(wY2);

        const wR = new THREE.Mesh(wireGeo, mats.wireRed);
        wR.rotation.x = Math.PI / 2;
        wR.position.set(-0.16, 0.14, compact ? -0.05 : -0.04);
        pcbGroup.add(wR);

        // Parlayan durum LED'leri
        const ledGeo = new THREE.SphereGeometry(0.018, 10, 10);
        const led1 = new THREE.Mesh(ledGeo, mats.ledStatusGreen);
        led1.position.set(-0.14, 0.14, compact ? 0.08 : 0.12);
        const led2 = new THREE.Mesh(ledGeo, mats.ledStatusCyan);
        led2.position.set(-0.08, 0.14, compact ? 0.08 : 0.12);
        const led3 = new THREE.Mesh(ledGeo, mats.ledStatusCyan);
        led3.position.set(0.14, 0.14, compact ? -0.22 : -0.32);
        pcbGroup.add(led1, led2, led3);
        if (ledArray) ledArray.push(led1, led2, led3);

        // 2) 4S6P Mavi 18650 Batarya Paketi (İkonik dikey mavi hücre sıraları)
        const cellGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.3, 14);
        const rows = compact ? 3 : 4;
        const cols = compact ? 4 : 5;
        const batZBase = compact ? 0.2 : 0.36;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cell = new THREE.Mesh(cellGeo, mats.batteryBlue);
                cell.position.set(
                    -((cols - 1) * 0.09) / 2 + c * 0.09,
                    -0.07,
                    batZBase - r * 0.092
                );
                batteryGroup.add(cell);
            }
        }
        // Batarya tutucu kelepçe plakaları
        const clamp = new THREE.Mesh(
            new THREE.BoxGeometry(cols * 0.095, 0.045, rows * 0.098),
            mats.darkAlum
        );
        clamp.position.set(0, 0.09, batZBase - ((rows - 1) * 0.092) / 2);
        batteryGroup.add(clamp);

        // 3) Manyetik Reed Switch Modülü (Cam tüp + kontak + montaj kartı)
        const reedBase = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.09), mats.pcbDark);
        const reedTube = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.13, 12), mats.reedGlass);
        reedTube.rotation.z = Math.PI / 2;
        reedTube.position.y = 0.025;
        const reedPin = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.15, 6), mats.copperGold);
        reedPin.rotation.z = Math.PI / 2;
        reedPin.position.y = 0.025;
        reedGroup.add(reedBase, reedTube, reedPin);
        reedGroup.position.set(0.24, 0.24, compact ? 0.16 : 0.24);

        // 4) Ön Kubbe İçi Kamera Lens Grubu
        const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.14), mats.darkAlum);
        const barrel1 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.125, 0.12, 24), mats.matteBlack);
        barrel1.rotation.x = Math.PI / 2;
        barrel1.position.z = 0.11;
        const lensRing = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.012, 10, 24), mats.brushedSilver);
        lensRing.position.z = 0.17;
        const lensGlass = new THREE.Mesh(new THREE.SphereGeometry(0.088, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.45), mats.cameraLens);
        lensGlass.rotation.x = Math.PI / 2;
        lensGlass.position.z = 0.145;
        cameraGroup.add(camBody, barrel1, lensRing, lensGlass);
        cameraGroup.position.set(0, 0.02, length * 0.5 - 0.14);

        return { pcbGroup, batteryGroup, reedGroup, cameraGroup };
    }

    // Alt Hidrofon Dizilimi & DYP-L08 Ultrasonik Sensör
    function createHydrophoneArray(mats) {
        const group = new THREE.Group();
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.045, 0.22), mats.darkAlum);
        group.add(bar);

        // 3'lü üçgen hidrofon transdüser dizilimi
        const hydroPositions = [
            [-0.24, -0.075, 0.05],
            [0.24, -0.075, 0.05],
            [0, -0.075, -0.07]
        ];
        const hydroGeo = new THREE.CylinderGeometry(0.036, 0.042, 0.12, 16);
        const capGeo = new THREE.SphereGeometry(0.036, 14, 10);
        hydroPositions.forEach(([x, y, z]) => {
            const body = new THREE.Mesh(hydroGeo, mats.matteBlack);
            body.position.set(x, y, z);
            const tip = new THREE.Mesh(capGeo, mats.copperGold);
            tip.position.set(x, y - 0.058, z);
            const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.024, 14), mats.stainlessBolt);
            collar.position.set(x, y + 0.045, z);
            group.add(body, tip, collar);
        });

        // DYP-L08 ultrasonik mesafe sensörü (ön-alt yönlü)
        const dyp = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.08, 18), mats.brushedSilver);
        dyp.rotation.x = Math.PI / 2;
        dyp.position.set(0, -0.02, 0.13);
        const dypFace = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.015, 16), mats.matteBlack);
        dypFace.rotation.x = Math.PI / 2;
        dypFace.position.set(0, -0.02, 0.172);
        group.add(dyp, dypFace);

        return group;
    }

    // =========================================================================
    // 5. NAZLI (GEN-1) PROSEDÜREL 3D STÜDYO MODELİ (Referans Fotoğrafa Birebir)
    // =========================================================================
    function buildNazliModel(mats) {
        const root = new THREE.Group();
        const propellers = [];
        const leds = [];
        const parts = []; // Patlatılmış görünüm + alt sistem vurgusu için kayıtlar

        function registerPart(group, subsystem, explodeOffset, isOuterShell) {
            group.userData.basePos = group.position.clone();
            group.userData.explodeOffset = new THREE.Vector3(...explodeOffset);
            group.userData.subsystem = subsystem;
            group.userData.isOuterShell = !!isOuterShell;
            parts.push(group);
            root.add(group);
        }

        // Nazlı'ya özel ultra-berrak cam ve reflektör materyalleri
        const nazliTubeGlass = mats.acrylic.clone();
        nazliTubeGlass.transmission = 0.92;
        nazliTubeGlass.roughness = 0.04;
        nazliTubeGlass.thickness = 0.12;

        const glossyBlackHub = new THREE.MeshPhysicalMaterial({
            color: 0x101318,
            metalness: 0.45,
            roughness: 0.16,
            clearcoat: 0.9,
            clearcoatRoughness: 0.12
        });

        const thinShroudMat = new THREE.MeshStandardMaterial({
            color: 0x161a21,
            metalness: 0.78,
            roughness: 0.28,
            side: THREE.DoubleSide
        });

        const brightBlueCell = new THREE.MeshStandardMaterial({
            color: 0x2686e8,
            metalness: 0.22,
            roughness: 0.28
        });

        // --- Yardımcı: İnce Duvarlı İçi Açık Silindirik Nozul (Shroud) ---
        function createOpenShroud(outerR, innerR, height, mat) {
            const g = new THREE.Group();
            const outerWall = new THREE.Mesh(
                new THREE.CylinderGeometry(outerR, outerR, height, 40, 1, true),
                mat
            );
            const innerWall = new THREE.Mesh(
                new THREE.CylinderGeometry(innerR, innerR, height, 40, 1, true),
                mat
            );
            const rimGeo = new THREE.RingGeometry(innerR, outerR, 40);
            const topRim = new THREE.Mesh(rimGeo, mat);
            topRim.rotation.x = -Math.PI / 2;
            topRim.position.y = height / 2;
            const botRim = new THREE.Mesh(rimGeo, mat);
            botRim.rotation.x = Math.PI / 2;
            botRim.position.y = -height / 2;
            g.add(outerWall, innerWall, topRim, botRim);
            return g;
        }

        // --- Yardımcı: Nazlı Dikey Kanat İticisi (Parlak koni başlık + dönen pervane + alt konik motor) ---
        function createNazliVerticalThruster(spinDir) {
            const g = new THREE.Group();

            // İnce duvarlı açık nozul (kanat dairesel yuvasına tam oturur)
            const shroud = createOpenShroud(0.22, 0.204, 0.13, thinShroudMat);
            shroud.position.y = -0.025;
            g.add(shroud);

            // 3 ince radyal stator kolu
            const strutGeo = new THREE.BoxGeometry(0.014, 0.028, 0.19);
            for (let i = 0; i < 3; i++) {
                const a = (i / 3) * Math.PI * 2;
                const st = new THREE.Mesh(strutGeo, mats.matteBlack);
                st.position.set(Math.sin(a) * 0.1, -0.065, Math.cos(a) * 0.1);
                st.rotation.y = a;
                g.add(st);
            }

            // Kanat altına uzanan belirgin konik motor gövdesi (Referans fotoğraftaki imza silüet)
            const lowerCollar = new THREE.Mesh(
                new THREE.CylinderGeometry(0.165, 0.145, 0.09, 28),
                mats.matteBlack
            );
            lowerCollar.position.y = -0.11;
            g.add(lowerCollar);

            const lowerCone = new THREE.Mesh(
                new THREE.ConeGeometry(0.145, 0.34, 28),
                glossyBlackHub
            );
            lowerCone.rotation.x = Math.PI;
            lowerCone.position.y = -0.32;
            g.add(lowerCone);

            // Dönen pervane & üstten net görünen parlak siyah konik/kubbe motor başlığı
            const propGroup = new THREE.Group();
            propGroup.position.y = 0.005;

            const hubCyl = new THREE.Mesh(
                new THREE.CylinderGeometry(0.072, 0.078, 0.055, 24),
                glossyBlackHub
            );
            hubCyl.position.y = -0.015;
            propGroup.add(hubCyl);

            const domeHead = new THREE.Mesh(
                new THREE.SphereGeometry(0.074, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
                glossyBlackHub
            );
            domeHead.position.y = 0.008;
            propGroup.add(domeHead);

            // 4 adet açılı pervane kanadı
            const bladeGeo = new THREE.BoxGeometry(0.056, 0.008, 0.13);
            for (let i = 0; i < 4; i++) {
                const holder = new THREE.Group();
                holder.rotation.y = (i / 4) * Math.PI * 2;
                const blade = new THREE.Mesh(bladeGeo, mats.darkAlum);
                blade.position.set(0, -0.015, 0.125);
                blade.rotation.z = 0.42 * spinDir;
                holder.add(blade);
                propGroup.add(holder);
            }

            g.add(propGroup);
            propellers.push({ mesh: propGroup, dir: spinDir });
            return g;
        }

        // --- Yardımcı: Nazlı İnce Duvarlı Açık Yatay İtici (Tekerlek gibi olmayan gerçek nozul) ---
        function createNazliHorizontalThruster(side, spinDir) {
            const wrapper = new THREE.Group();

            // İtici ekseni yerel Y boyunca kurulup X ekseninde 90° döndürülür -> Z yönlü gerçek itki
            const core = new THREE.Group();
            core.rotation.x = Math.PI / 2;

            // İnce duvarlı içi tamamen açık silindirik nozul
            const shroud = createOpenShroud(0.235, 0.219, 0.21, thinShroudMat);
            core.add(shroud);

            // 3 ince radyal stator kolu (motor göbeğini nozul merkezinde tutar)
            const strutGeo = new THREE.BoxGeometry(0.014, 0.032, 0.2);
            for (let i = 0; i < 3; i++) {
                const a = (i / 3) * Math.PI * 2 + 0.4;
                const st = new THREE.Mesh(strutGeo, mats.matteBlack);
                st.position.set(Math.sin(a) * 0.11, -0.055, Math.cos(a) * 0.11);
                st.rotation.y = a;
                core.add(st);
            }

            // Merkez motor gövdesi + arka kuyruk podu
            const motorBody = new THREE.Mesh(
                new THREE.CylinderGeometry(0.068, 0.064, 0.23, 24),
                glossyBlackHub
            );
            motorBody.position.y = -0.06;
            core.add(motorBody);

            const rearPod = new THREE.Mesh(
                new THREE.CylinderGeometry(0.058, 0.044, 0.16, 20),
                mats.matteBlack
            );
            rearPod.position.y = -0.22;
            core.add(rearPod);

            const rearCap = new THREE.Mesh(
                new THREE.SphereGeometry(0.044, 16, 10),
                mats.darkAlum
            );
            rearCap.position.y = -0.3;
            core.add(rearCap);

            // Dönen 4 kanatlı pervane & ön konik başlık
            const propGroup = new THREE.Group();
            propGroup.position.y = 0.03;

            const noseCone = new THREE.Mesh(
                new THREE.ConeGeometry(0.066, 0.085, 22),
                glossyBlackHub
            );
            noseCone.position.y = 0.04;
            propGroup.add(noseCone);

            const bladeGeo = new THREE.BoxGeometry(0.06, 0.008, 0.145);
            for (let i = 0; i < 4; i++) {
                const holder = new THREE.Group();
                holder.rotation.y = (i / 4) * Math.PI * 2;
                const blade = new THREE.Mesh(bladeGeo, mats.darkAlum);
                blade.position.set(0, -0.005, 0.132);
                blade.rotation.z = 0.45 * spinDir;
                holder.add(blade);
                propGroup.add(holder);
            }

            core.add(propGroup);
            propellers.push({ mesh: propGroup, dir: spinDir });
            wrapper.add(core);

            // Şasiye bağlanan temiz CNC montaj braketi & cıvatalar (orta alüminyum gusset hizasında)
            const bracketArm = new THREE.Mesh(
                new THREE.BoxGeometry(0.25, 0.055, 0.12),
                mats.darkAlum
            );
            bracketArm.position.set(-side * 0.275, 0.01, -0.01);
            wrapper.add(bracketArm);

            const clampPlate = new THREE.Mesh(
                new THREE.BoxGeometry(0.04, 0.12, 0.14),
                mats.brushedSilver
            );
            clampPlate.position.set(-side * 0.39, 0.01, -0.01);
            wrapper.add(clampPlate);

            const bGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.02, 8);
            [-0.035, 0.035].forEach((by) => {
                const b = new THREE.Mesh(bGeo, mats.stainlessBolt);
                b.rotation.z = Math.PI / 2;
                b.position.set(-side * 0.415, 0.01 + by, -0.01);
                wrapper.add(b);
            });

            return wrapper;
        }

        // --- Yardımcı: Gerçek Dairesel Kesimli Swept Mat-Siyah Kanat Plakası ---
        function createNazliWingPlate(side) {
            const shape = new THREE.Shape();
            if (side > 0) {
                // Sağ kanat (+X yönünde, Y ekseni ileri/geri Z'ye dönüşür)
                shape.moveTo(0.41, -0.78);
                shape.lineTo(0.92, -0.78);
                shape.lineTo(1.03, -0.62);
                shape.lineTo(1.03, 0.64);
                shape.lineTo(0.92, 0.8);
                shape.lineTo(0.41, 0.8);
                shape.closePath();
            } else {
                // Sol kanat (-X yönünde)
                shape.moveTo(-0.41, -0.78);
                shape.lineTo(-0.41, 0.8);
                shape.lineTo(-0.92, 0.8);
                shape.lineTo(-1.03, 0.64);
                shape.lineTo(-1.03, -0.62);
                shape.lineTo(-0.92, -0.78);
                shape.closePath();
            }

            // Her kanatta 2 adet gerçek dairesel itici kesimi (rotation.x = -PI/2 -> worldZ = -shapeY)
            const hole1 = new THREE.Path();
            hole1.absarc(side * 0.72, -0.36, 0.222, 0, Math.PI * 2, true);
            const hole2 = new THREE.Path();
            hole2.absarc(side * 0.72, 0.38, 0.222, 0, Math.PI * 2, true);
            shape.holes.push(hole1, hole2);

            const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
                depth: 0.036,
                bevelEnabled: true,
                bevelThickness: 0.005,
                bevelSize: 0.005,
                bevelSegments: 2,
                curveSegments: 32
            });

            const plate = new THREE.Mesh(extrudeGeo, mats.matteBlack);
            plate.rotation.x = -Math.PI / 2;
            return plate;
        }

        // --- Yardımcı: Nazlı Kalın Mat-Siyah 3x6 Mercekli LED Projektör Podu ---
        function createNazliLedPod() {
            const pod = new THREE.Group();

            // Ana kalın CNC mat siyah dikdörtgen gövde
            const body = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.24), mats.matteBlack);
            pod.add(body);

            // Ön çerçeve (bezel) + derin mercek yuvası
            const bezelTop = new THREE.Mesh(new THREE.BoxGeometry(0.355, 0.02, 0.03), mats.darkAlum);
            bezelTop.position.set(0, 0.082, 0.12);
            const bezelBot = new THREE.Mesh(new THREE.BoxGeometry(0.355, 0.02, 0.03), mats.darkAlum);
            bezelBot.position.set(0, -0.082, 0.12);
            const bezelL = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.18, 0.03), mats.darkAlum);
            bezelL.position.set(-0.168, 0, 0.12);
            const bezelR = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.18, 0.03), mats.darkAlum);
            bezelR.position.set(0.168, 0, 0.12);
            pod.add(bezelTop, bezelBot, bezelL, bezelR);

            // 3x6 = 18 adet dairesel reflektör çanağı & mercek kubbesi
            const cupGeo = new THREE.TorusGeometry(0.019, 0.0045, 8, 16);
            const lensGeo = new THREE.SphereGeometry(0.015, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 6; c++) {
                    const lx = -0.118 + c * 0.047;
                    const ly = 0.044 - r * 0.044;
                    const cup = new THREE.Mesh(cupGeo, mats.brushedSilver);
                    cup.position.set(lx, ly, 0.123);
                    const lens = new THREE.Mesh(lensGeo, mats.ledGlowWarm);
                    lens.rotation.x = Math.PI / 2;
                    lens.position.set(lx, ly, 0.12);
                    pod.add(cup, lens);
                }
            }

            // Arka/yan şasi bağlantı kulağı ve cıvatalar
            const mountFlange = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.055, 0.06), mats.darkAlum);
            mountFlange.position.set(0, 0, -0.09);
            pod.add(mountFlange);

            const bGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.022, 8);
            [-0.175, 0.175].forEach((bx) => {
                const b = new THREE.Mesh(bGeo, mats.stainlessBolt);
                b.rotation.x = Math.PI / 2;
                b.position.set(bx, 0, -0.055);
                pod.add(b);
            });

            return pod;
        }

        // --- Yardımcı: Delikli/Slotlu Parlak Fırçalanmış Alüminyum Yan Şasi Profili ---
        function createSlottedSideRail() {
            const shape = new THREE.Shape();
            shape.moveTo(-0.74, -0.17);
            shape.lineTo(0.74, -0.17);
            shape.lineTo(0.74, 0.17);
            shape.lineTo(-0.74, 0.17);
            shape.closePath();

            // 4 adet üst + 4 adet alt CNC boşaltma slot deliği (Referans fotoğraftaki delikli profil)
            const slotCentersX = [-0.52, -0.18, 0.18, 0.52];
            slotCentersX.forEach((cx) => {
                [-0.072, 0.072].forEach((cy) => {
                    const hole = new THREE.Path();
                    const hw = 0.115;
                    const hh = 0.036;
                    hole.moveTo(cx - hw, cy - hh);
                    hole.lineTo(cx + hw, cy - hh);
                    hole.lineTo(cx + hw, cy + hh);
                    hole.lineTo(cx - hw, cy + hh);
                    hole.closePath();
                    shape.holes.push(hole);
                });
            });

            const geo = new THREE.ExtrudeGeometry(shape, {
                depth: 0.038,
                bevelEnabled: true,
                bevelThickness: 0.004,
                bevelSize: 0.004,
                bevelSegments: 2
            });
            const rail = new THREE.Mesh(geo, mats.brushedSilver);
            // X-Y profilini Z-Y düzlemine çevir (uzunluk Z ekseni boyunca)
            rail.rotation.y = Math.PI / 2;
            return rail;
        }

        // --- Yardımcı: Patlatılmış Görünüm CAD Kesikli Hizalama Çizgileri ---
        function createExplodeGuides(segments) {
            const positions = [];
            segments.forEach(([a, b]) => {
                positions.push(a[0], a[1], a[2], b[0], b[1], b[2]);
            });
            const geo = new THREE.BufferGeometry();
            geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
            const mat = new THREE.LineDashedMaterial({
                color: 0x00bfff,
                dashSize: 0.075,
                gapSize: 0.055,
                transparent: true,
                opacity: 0,
                depthWrite: false
            });
            const lines = new THREE.LineSegments(geo, mat);
            lines.computeLineDistances();
            lines.visible = false;
            lines.userData.isExplodeGuide = true;
            return lines;
        }

        const tubeY = 0.36;
        const tubeLen = 1.74;
        const tubeRad = 0.44;

        // =====================================================================
        // A) ŞEFFAF AKRİLİK BASINÇ TÜPÜ & ÖN/ARKA KELEPÇE HALKALARI
        // =====================================================================
        const tubeGroup = new THREE.Group();
        tubeGroup.position.set(0, tubeY, 0);

        const tubeMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(tubeRad, tubeRad, tubeLen, 44, 1, true),
            nazliTubeGlass
        );
        tubeMesh.rotation.x = Math.PI / 2;
        tubeGroup.add(tubeMesh);

        // Ön siyah anodize kelepçe bileziği (gümüş flanşın hemen arkasında)
        const frontClamp = new THREE.Mesh(
            new THREE.CylinderGeometry(tubeRad + 0.048, tubeRad + 0.048, 0.11, 40, 1, true),
            mats.matteBlack
        );
        frontClamp.rotation.x = Math.PI / 2;
        frontClamp.position.z = tubeLen / 2 - 0.045;
        const frontClampRing = new THREE.Mesh(
            new THREE.TorusGeometry(tubeRad + 0.032, 0.028, 12, 40),
            mats.darkAlum
        );
        frontClampRing.position.z = tubeLen / 2 - 0.095;
        tubeGroup.add(frontClamp, frontClampRing);

        // Arka ikili gümüş/siyah O-ring sızdırmazlık halkası
        const rearInnerRing = new THREE.Mesh(
            new THREE.TorusGeometry(tubeRad + 0.01, 0.024, 12, 40),
            mats.brushedSilver
        );
        rearInnerRing.position.z = -tubeLen / 2 + 0.07;
        const rearClamp = new THREE.Mesh(
            new THREE.TorusGeometry(tubeRad + 0.032, 0.042, 14, 40),
            mats.darkAlum
        );
        rearClamp.position.z = -tubeLen / 2 + 0.015;
        tubeGroup.add(rearInnerRing, rearClamp);

        registerPart(tubeGroup, "physical", [0, 1.08, 0], true);

        // =====================================================================
        // B) ÖN ŞEFFAF KUBBE + BELİRGİN GÜMÜŞ CNC FLANŞ + 10 ALYAN CIVATA
        // =====================================================================
        const domeGroup = new THREE.Group();
        domeGroup.position.set(0, tubeY, tubeLen / 2 + 0.01);

        // Geniş düz yüzlü gümüş alüminyum CNC flanş halkası
        const flangeShape = new THREE.Shape();
        flangeShape.absarc(0, 0, tubeRad + 0.046, 0, Math.PI * 2, false);
        const flangeHole = new THREE.Path();
        flangeHole.absarc(0, 0, tubeRad - 0.045, 0, Math.PI * 2, true);
        flangeShape.holes.push(flangeHole);
        const flangeGeo = new THREE.ExtrudeGeometry(flangeShape, {
            depth: 0.052,
            bevelEnabled: true,
            bevelThickness: 0.006,
            bevelSize: 0.006,
            bevelSegments: 2,
            curveSegments: 40
        });
        const cncFlange = new THREE.Mesh(flangeGeo, mats.brushedSilver);
        cncFlange.position.z = -0.02;
        domeGroup.add(cncFlange);

        // Çepeçevre simetrik 10 adet paslanmaz çelik alyan cıvata başı
        const domeBolts = createBoltRing(tubeRad + 0.002, 10, "z", mats.stainlessBolt);
        domeBolts.position.z = 0.042;
        domeGroup.add(domeBolts);

        // Şeffaf yarım küre akrilik kubbe
        const domeMesh = new THREE.Mesh(
            new THREE.SphereGeometry(tubeRad - 0.028, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.5),
            mats.domeGlass
        );
        domeMesh.rotation.x = Math.PI / 2;
        domeMesh.position.z = 0.025;
        domeGroup.add(domeMesh);

        registerPart(domeGroup, "sensors", [0, 0.02, 1.18], true);

        // =====================================================================
        // C) ARKA BASINÇ KAPAĞI & PENETRATOR RAKORLARI
        // =====================================================================
        const rearGroup = new THREE.Group();
        rearGroup.position.set(0, tubeY, -tubeLen / 2 - 0.02);

        const rearSilverFlange = new THREE.Mesh(
            new THREE.CylinderGeometry(tubeRad + 0.042, tubeRad + 0.042, 0.055, 40),
            mats.brushedSilver
        );
        rearSilverFlange.rotation.x = Math.PI / 2;
        rearSilverFlange.position.z = 0.04;

        const rearBlackCap = new THREE.Mesh(
            new THREE.CylinderGeometry(tubeRad + 0.048, tubeRad + 0.036, 0.14, 40),
            mats.matteBlack
        );
        rearBlackCap.rotation.x = Math.PI / 2;
        rearBlackCap.position.z = -0.045;

        const rearBolts = createBoltRing(tubeRad + 0.005, 10, "z", mats.stainlessBolt);
        rearBolts.position.z = 0.072;
        rearGroup.add(rearSilverFlange, rearBlackCap, rearBolts);

        for (let i = -2; i <= 2; i++) {
            const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.1, 10), mats.stainlessBolt);
            pen.rotation.x = Math.PI / 2;
            pen.position.set(i * 0.11, -0.08, -0.13);
            rearGroup.add(pen);
        }
        registerPart(rearGroup, "physical", [0, 0.02, -0.92], true);

        // =====================================================================
        // D) TÜP İÇİ YOĞUN ELEKTRONİKLER (Mavi 4S6P + 3DEB-2.0 PCB + Heatsink + Kablolar + Kamera)
        // =====================================================================
        const batteryGroup = new THREE.Group();
        batteryGroup.position.set(0, tubeY, 0);

        // Ön bölümde yan yana dizili parlak mavi silindirik 4S6P batarya hücreleri (2 katlı / net görünür)
        const cellGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.34, 16);
        const batCols = 5;
        const batRows = 3;
        for (let r = 0; r < batRows; r++) {
            for (let c = 0; c < batCols; c++) {
                const cell = new THREE.Mesh(cellGeo, brightBlueCell);
                cell.position.set(
                    -0.19 + c * 0.095,
                    -0.06,
                    0.54 - r * 0.095
                );
                batteryGroup.add(cell);

                // Hücre üst pozitif kutup halkası
                const cap = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.022, 0.022, 0.012, 10),
                    mats.stainlessBolt
                );
                cap.position.set(-0.19 + c * 0.095, 0.116, 0.54 - r * 0.095);
                batteryGroup.add(cap);
            }
        }
        // Alüminyum batarya kafes plakası & nikel bara şeritleri
        const batTopPlate = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.036, 0.31), mats.brushedSilver);
        batTopPlate.position.set(0, 0.135, 0.445);
        const batMidRailL = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.36, 0.04), mats.darkAlum);
        batMidRailL.position.set(-0.27, -0.05, 0.445);
        const batMidRailR = batMidRailL.clone();
        batMidRailR.position.x = 0.27;
        batteryGroup.add(batTopPlate, batMidRailL, batMidRailR);
        registerPart(batteryGroup, "power", [0, 0.02, 0.26], false);

        // Orta & Arka Katmanlı Yeşil 3DEB-2.0 PCB Yığını + Siyah Soğutucu + Sarı/Kırmızı Kablo Demetleri
        const pcbGroup = new THREE.Group();
        pcbGroup.position.set(0, tubeY, 0);

        // İç alüminyum kızak rayları (tüp boyunca)
        [-0.31, 0.31].forEach((rx) => {
            const sled = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.042, 1.38), mats.brushedSilver);
            sled.position.set(rx, -0.14, -0.06);
            pcbGroup.add(sled);
        });

        // 1. Kat Ana Yeşil 3DEB-2.0 Güç Dağıtım PCB'si
        const pcbMain = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.03, 0.96), mats.pcbGreen);
        pcbMain.position.set(0, -0.09, -0.25);
        pcbGroup.add(pcbMain);

        // 2. Kat Orta Yeşil Kontrol & Sensör PCB'si
        const pcbMid = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.026, 0.78), mats.pcbGreen);
        pcbMid.position.set(0, 0.06, -0.26);
        pcbGroup.add(pcbMid);

        // 3. Kat Üst Siyah Dağıtım / ESC Arayüz Kartı
        const pcbTop = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.022, 0.46), mats.pcbDark);
        pcbTop.position.set(-0.04, 0.19, -0.14);
        pcbGroup.add(pcbTop);

        // Alüminyum dikey bölme plakaları & standoff çubukları
        const stGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.28, 8);
        [
            [-0.24, 0.14], [0.24, 0.14],
            [-0.24, -0.22], [0.24, -0.22],
            [-0.24, -0.62], [0.24, -0.62]
        ].forEach(([sx, sz]) => {
            const st = new THREE.Mesh(stGeo, mats.brushedSilver);
            st.position.set(sx, 0.04, sz);
            pcbGroup.add(st);
        });

        // Siyah kanatçıklı alüminyum soğutucu bloğu (arka üstte — referans fotoğraftaki blok)
        const hsBase = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.26), mats.darkAlum);
        hsBase.position.set(0.04, 0.12, -0.54);
        pcbGroup.add(hsBase);
        for (let f = -4; f <= 4; f++) {
            const fin = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.12, 0.012), mats.matteBlack);
            fin.position.set(0.04, 0.19, -0.54 + f * 0.028);
            pcbGroup.add(fin);
        }

        // Mikrodenetleyiciler (MCU), terminaller ve kapasitörler
        const mcu1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.026, 0.14), mats.icChip);
        mcu1.position.set(-0.04, 0.215, -0.06);
        const mcu2 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.024, 0.11), mats.icChip);
        mcu2.position.set(0.08, 0.085, -0.14);
        pcbGroup.add(mcu1, mcu2);

        const capGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.07, 12);
        for (let i = 0; i < 5; i++) {
            const cap = new THREE.Mesh(capGeo, i % 2 === 0 ? mats.darkAlum : mats.copperGold);
            cap.position.set(-0.2 + i * 0.08, -0.04, -0.35);
            pcbGroup.add(cap);
        }

        // Sarı ve kırmızı kavisli ince kablo demetleri (CatmullRomCurve3 + TubeGeometry)
        function addWireBundle(pts, radius, mat) {
            const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
            const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, radius, 8, false), mat);
            pcbGroup.add(mesh);
        }
        addWireBundle([[0.18, 0.14, 0.32], [0.22, 0.17, 0.04], [0.18, 0.14, -0.26], [0.16, 0.06, -0.62]], 0.015, mats.wireYellow);
        addWireBundle([[0.12, 0.15, 0.3], [0.16, 0.21, 0.02], [0.1, 0.17, -0.28], [0.06, 0.08, -0.62]], 0.013, mats.wireYellow);
        addWireBundle([[-0.18, 0.15, 0.34], [-0.21, 0.22, 0.06], [-0.18, 0.18, -0.24], [-0.14, 0.08, -0.58]], 0.015, mats.wireRed);
        addWireBundle([[-0.12, 0.13, 0.3], [-0.14, 0.16, -0.02], [-0.12, 0.12, -0.38]], 0.011, mats.wireRed);

        // Parlayan durum LED'leri
        const ledGeo = new THREE.SphereGeometry(0.018, 10, 10);
        const l1 = new THREE.Mesh(ledGeo, mats.ledStatusGreen);
        l1.position.set(-0.15, 0.215, 0.02);
        const l2 = new THREE.Mesh(ledGeo, mats.ledStatusCyan);
        l2.position.set(-0.09, 0.215, 0.02);
        const l3 = new THREE.Mesh(ledGeo, mats.ledStatusGreen);
        l3.position.set(0.16, 0.09, -0.02);
        pcbGroup.add(l1, l2, l3);
        leds.push(l1, l2, l3);

        registerPart(pcbGroup, "power", [0, 0.04, -0.08], false);

        // Manyetik Reed Switch Modülü
        const reedGroup = new THREE.Group();
        reedGroup.position.set(0.24, tubeY + 0.26, 0.22);
        const reedBoard = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.085), mats.pcbDark);
        const reedGlassTube = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.13, 12), mats.reedGlass);
        reedGlassTube.rotation.z = Math.PI / 2;
        reedGlassTube.position.y = 0.024;
        const reedLead = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.15, 6), mats.copperGold);
        reedLead.rotation.z = Math.PI / 2;
        reedLead.position.y = 0.024;
        reedGroup.add(reedBoard, reedGlassTube, reedLead);
        registerPart(reedGroup, "power", [0.34, 0.22, 0.08], false);

        // Ön Kubbe İçi Gerçekçi Siyah Kamera Lens Grubu
        const cameraGroup = new THREE.Group();
        cameraGroup.position.set(0, tubeY, tubeLen / 2 - 0.14);
        const camBulkhead = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.04, 32), mats.matteBlack);
        camBulkhead.rotation.x = Math.PI / 2;
        camBulkhead.position.z = -0.04;
        const lensOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.165, 0.15, 28), mats.matteBlack);
        lensOuter.rotation.x = Math.PI / 2;
        lensOuter.position.z = 0.06;
        const lensStep = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.13, 0.09, 28), glossyBlackHub);
        lensStep.rotation.x = Math.PI / 2;
        lensStep.position.z = 0.16;
        const lensBezel = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.011, 10, 28), mats.darkAlum);
        lensBezel.position.z = 0.205;
        const lensOptic = new THREE.Mesh(
            new THREE.SphereGeometry(0.096, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.45),
            mats.cameraLens
        );
        lensOptic.rotation.x = Math.PI / 2;
        lensOptic.position.z = 0.178;
        cameraGroup.add(camBulkhead, lensOuter, lensStep, lensBezel, lensOptic);
        registerPart(cameraGroup, "sensors", [0, 0.02, 0.62], false);

        // =====================================================================
        // E) DELİKLİ SİYAH ANODİZE KANATLAR + 4 DİKEY + 2 AÇIK YATAY İTİCİ
        // =====================================================================
        const wingY = 0.11;
        const boltHeadGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.022, 8);
        const washerGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.008, 12);

        [-1, 1].forEach((side) => {
            const sideWingGroup = new THREE.Group();

            // 2 dairesel delikli swept mat siyah kanat plakası
            const wingPlate = createNazliWingPlate(side);
            wingPlate.position.y = wingY;
            sideWingGroup.add(wingPlate);

            // Karbon fiber iç yan destek kirişi
            const cfSupport = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.075, 1.48), mats.carbonFiber);
            cfSupport.position.set(side * 0.43, wingY - 0.038, 0.01);
            sideWingGroup.add(cfSupport);

            // Kanat kenarlarında gümüş alyan cıvata grupları (Referans fotoğraftaki 3'lü cıvata dizileri)
            const boltClusters = [
                [side * 0.56, 0.67], [side * 0.64, 0.67], [side * 0.72, 0.67],
                [side * 0.49, 0.04], [side * 0.49, -0.04],
                [side * 0.56, -0.69], [side * 0.64, -0.69], [side * 0.72, -0.69]
            ];
            boltClusters.forEach(([bx, bz]) => {
                const w = new THREE.Mesh(washerGeo, mats.darkAlum);
                w.position.set(bx, wingY + 0.041, bz);
                const b = new THREE.Mesh(boltHeadGeo, mats.stainlessBolt);
                b.position.set(bx, wingY + 0.05, bz);
                sideWingGroup.add(w, b);
            });

            // 2 Adet Dikey Kanat İticisi (Her yuvanın merkezine tam oturur: z = +0.36 ve z = -0.38)
            [0.36, -0.38].forEach((tz, idx) => {
                const vt = createNazliVerticalThruster((idx + (side > 0 ? 1 : 0)) % 2 === 0 ? 1 : -1);
                vt.position.set(side * 0.72, wingY + 0.02, tz);
                sideWingGroup.add(vt);
            });

            // Yan kanatlar elektronik tepsinin altına ve yanlara (±X, -Y) çakışmasız ayrılır
            registerPart(sideWingGroup, "physical", [side * 0.44, -0.46, 0], true);

            // 1 Adet İnce Duvarlı Açık Yatay İtici (G350 — alt şasi ile birlikte aşağı ve yanlara açılır)
            const ht = createNazliHorizontalThruster(side, side);
            ht.position.set(side * 0.76, -0.3, 0.01);
            registerPart(ht, "physical", [side * 0.54, -0.92, 0], true);
        });

        // =====================================================================
        // F) PARLAK FIRÇALANMIŞ SLOTLU ALÜMİNYUM ALT ŞASİ + 3'LÜ TERS ÜÇGEN LED POD
        // =====================================================================
        const chassisGroup = new THREE.Group();

        // Sol ve sağ delikli/slotlu fırçalanmış alüminyum profil yan iskeletler
        [-0.36, 0.322].forEach((rx) => {
            const slottedRail = createSlottedSideRail();
            slottedRail.position.set(rx, -0.29, 0.0);
            chassisGroup.add(slottedRail);
        });

        // Köşe dikey alüminyum destek köprüleri, tüp beşik ayakları ve cıvata sıraları
        const railBoltGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.018, 8);
        [-1, 1].forEach((side) => {
            const xEdge = side * 0.365;
            [-0.64, -0.34, 0.0, 0.34, 0.64].forEach((sz) => {
                const gusset = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.36, 0.08), mats.brushedSilver);
                gusset.position.set(side * 0.34, -0.29, sz);
                chassisGroup.add(gusset);

                [-0.12, 0.0, 0.12].forEach((by) => {
                    const b = new THREE.Mesh(railBoltGeo, mats.stainlessBolt);
                    b.rotation.z = Math.PI / 2;
                    b.position.set(xEdge + side * 0.012, -0.29 + by, sz);
                    chassisGroup.add(b);
                });
            });

            // Üst basınç tüpünü kavrayan siyah/gümüş dikey destek sütunları
            [-0.56, 0.0, 0.56].forEach((cz) => {
                const post = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.32, 0.095), mats.brushedSilver);
                post.position.set(side * 0.34, 0.02, cz);
                chassisGroup.add(post);
            });

            // Alt siyah koruyucu kızak ayağı
            const skid = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 1.15), mats.matteBlack);
            skid.position.set(side * 0.28, -0.52, -0.02);
            chassisGroup.add(skid);
        });

        // Enine fırçalanmış alüminyum & anodize bağlantı traversleri
        [-0.64, -0.22, 0.22, 0.64].forEach((cz) => {
            const topCross = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.048, 0.085), mats.brushedSilver);
            topCross.position.set(0, -0.15, cz);
            const botCross = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.048, 0.085), mats.darkAlum);
            botCross.position.set(0, -0.44, cz);
            chassisGroup.add(topCross, botCross);
        });

        // Ön Altta Ters Üçgen Düzende 3 Adet Kalın Mat-Siyah 3x6 LED Projektör Bloğu
        const ledPodLeft = createNazliLedPod();
        ledPodLeft.position.set(-0.22, -0.25, 0.86);
        const ledPodRight = createNazliLedPod();
        ledPodRight.position.set(0.22, -0.25, 0.86);
        const ledPodBottom = createNazliLedPod();
        ledPodBottom.position.set(0, -0.47, 0.84);
        chassisGroup.add(ledPodLeft, ledPodRight, ledPodBottom);

        registerPart(chassisGroup, "physical", [0, -0.96, 0], true);

        // =====================================================================
        // G) ALT HİDROFON DİZİLİMİ & DYP-L08 ULTRASONİK SENSÖR
        // =====================================================================
        const hydroGroup = createHydrophoneArray(mats);
        hydroGroup.position.set(0, -0.56, 0.14);
        registerPart(hydroGroup, "sensors", [0, -1.28, 0.16], false);

        // =====================================================================
        // H) PATLATILMIŞ GÖRÜNÜM KESİKLİ CYAN CAD HİZALAMA ÇİZGİLERİ
        // =====================================================================
        const guideLines = createExplodeGuides([
            // Dikey tüp -> elektronik -> şasi ön & arka hizalama eksenleri
            [[0, 1.0, 0.78], [0, -1.12, 0.78]],
            [[0, 1.0, -0.78], [0, -1.12, -0.78]],
            // Ön-arka ana koaksiyel eksen (ön kubbe -> kamera -> batarya/PCB -> arka kapak)
            [[0, 0.38, 2.02], [0, 0.38, -1.8]],
            // Sol & sağ kanat dışa açılım hizalama çizgileri
            [[-0.36, -0.34, 0.0], [-0.88, -0.34, 0.0]],
            [[0.36, -0.34, 0.0], [0.88, -0.34, 0.0]],
            // Sol & sağ yatay itici (G350) -> alt şasi orta bağlantı hizalama çizgileri
            [[-0.36, -1.22, 0.01], [-1.08, -1.22, 0.01]],
            [[0.36, -1.22, 0.01], [1.08, -1.22, 0.01]],
            // Alt şasi -> hidrofon dizilimi dikey hizalama
            [[0, -1.36, 0.22], [0, -1.82, 0.28]]
        ]);
        root.add(guideLines);

        return { root, parts, propellers, leds, guideLines };
    }

    // =========================================================================
    // 6. ATILAY (GEN-2) PROSEDÜREL 3D STÜDYO MODELİ (Referans Görsel 2)
    // =========================================================================
    function buildAtilayModel(mats) {
        const root = new THREE.Group();
        const propellers = [];
        const leds = [];
        const parts = [];

        function registerPart(group, subsystem, explodeOffset, isOuterShell) {
            group.userData.basePos = group.position.clone();
            group.userData.explodeOffset = new THREE.Vector3(...explodeOffset);
            group.userData.subsystem = subsystem;
            group.userData.isOuterShell = !!isOuterShell;
            parts.push(group);
            root.add(group);
        }

        const tubeLen = 1.18;
        const tubeRad = 0.43;

        // A) Kompakt Şeffaf Akrilik Basınç Tüpü
        const tubeGroup = new THREE.Group();
        const tubeMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(tubeRad, tubeRad, tubeLen, 40, 1, true),
            mats.acrylic
        );
        tubeMesh.rotation.x = Math.PI / 2;
        tubeGroup.add(tubeMesh);
        registerPart(tubeGroup, "physical", [0, 0.84, 0], true);

        // B) Büyük Ön Şeffaf Kubbe + 8-Cıvatalı Fırçalanmış Alüminyum Halka (Referans Görsel 2)
        const domeGroup = new THREE.Group();
        domeGroup.position.set(0, 0, tubeLen / 2 + 0.04);
        const domeMesh = new THREE.Mesh(
            new THREE.SphereGeometry(tubeRad, 38, 24, 0, Math.PI * 2, 0, Math.PI * 0.52),
            mats.domeGlass
        );
        domeMesh.rotation.x = Math.PI / 2;
        const silverFlange = new THREE.Mesh(new THREE.TorusGeometry(tubeRad + 0.015, 0.045, 14, 36), mats.brushedSilver);
        const domeBolts = createBoltRing(tubeRad + 0.015, 8, "z", mats.stainlessBolt);
        domeBolts.position.z = 0.035;
        domeGroup.add(domeMesh, silverFlange, domeBolts);
        registerPart(domeGroup, "sensors", [0, 0, 1.12], true);

        // C) CNC Mat-Siyah Kompakt Ön/Arka Gövde Çerçevesi
        const frameGroup = new THREE.Group();
        const frontBulkhead = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.72, 0.14), mats.matteBlack);
        frontBulkhead.position.set(0, 0.1, tubeLen / 2 - 0.03);
        const rearBulkhead = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.76, 0.16), mats.matteBlack);
        rearBulkhead.position.set(0, 0.08, -tubeLen / 2 + 0.02);

        // Yan karbon fiber / anodize bağlantı kirişleri
        [-0.48, 0.48].forEach((sx) => {
            const sideRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, tubeLen + 0.06), mats.carbonFiber);
            sideRail.position.set(sx, 0.36, 0);
            frameGroup.add(sideRail);
            const lowSkid = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, tubeLen), mats.matteBlack);
            lowSkid.position.set(sx * 0.88, -0.44, 0);
            frameGroup.add(lowSkid);
        });
        frameGroup.add(frontBulkhead, rearBulkhead);
        registerPart(frameGroup, "physical", [0, -0.92, 0], true);

        // D) Fırçalanmış Gümüş Alüminyum Üst Güverte + 2 Üst LED Pod + Montaj Direği (Referans Görsel 2)
        const deckGroup = new THREE.Group();
        const topPlate = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.055, tubeLen + 0.08), mats.brushedSilver);
        topPlate.position.set(0, 0.48, 0);
        deckGroup.add(topPlate);

        // Üst güverte cıvataları (Referans Görsel 2'deki belirgin büyük cıvatalar)
        const bigBoltGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.04, 12);
        [
            [-0.36, 0.46], [-0.14, 0.46], [0.14, 0.46], [0.36, 0.46],
            [-0.34, -0.48], [0, -0.48], [0.34, -0.48]
        ].forEach(([bx, bz]) => {
            const b = new THREE.Mesh(bigBoltGeo, mats.stainlessBolt);
            b.position.set(bx, 0.52, bz);
            deckGroup.add(b);
        });

        // 2 adet üst-ön mat-siyah LED Projektör Podu
        const topLedL = createLedPod(mats, 0.82);
        topLedL.position.set(-0.34, 0.6, 0.42);
        const topLedR = createLedPod(mats, 0.82);
        topLedR.position.set(0.28, 0.6, 0.42);
        deckGroup.add(topLedL, topLedR);

        // Üst sensör/kamera küresel montaj direği
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.14, 10), mats.matteBlack);
        mast.position.set(0, 0.57, 0.14);
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.04, 14, 14), mats.matteBlack);
        ball.position.set(0, 0.65, 0.14);
        deckGroup.add(mast, ball);

        registerPart(deckGroup, "physical", [0, 1.48, 0], true);

        // E) 6 Adet İkonik BEYAZ Nozullu İtici (Sol & Sağ ayrı gruplanarak patlatmada yanlara temiz açılır)
        const armGeo = new THREE.BoxGeometry(0.26, 0.06, 0.09);
        [-1, 1].forEach((side) => {
            const sideThrusters = new THREE.Group();

            // 2 köşe dikey beyaz itici (ön ve arka)
            [
                [0.46, side > 0 ? -1 : 1],
                [-0.44, side > 0 ? 1 : -1]
            ].forEach(([tz, dir]) => {
                const vt = createThruster(mats, {
                    shroudMat: mats.whiteShroud,
                    coneMat: mats.whiteShroud,
                    bladeMat: mats.darkAlum,
                    scale: 0.96,
                    propellersList: propellers,
                    spinDir: dir
                });
                vt.position.set(side * 0.78, 0.24, tz);
                sideThrusters.add(vt);

                const arm = new THREE.Mesh(armGeo, mats.brushedSilver);
                arm.position.set(side * 0.56, 0.26, tz);
                sideThrusters.add(arm);
            });

            // 1 yan yatay beyaz itici
            const ht = createThruster(mats, {
                shroudMat: mats.whiteShroud,
                coneMat: mats.whiteShroud,
                bladeMat: mats.darkAlum,
                scale: 0.98,
                propellersList: propellers,
                spinDir: side
            });
            ht.rotation.x = Math.PI / 2;
            ht.position.set(side * 0.76, -0.14, 0.0);
            sideThrusters.add(ht);

            const hArm = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.24, 12), mats.whiteShroud);
            hArm.rotation.z = Math.PI / 2;
            hArm.position.set(side * 0.56, -0.14, 0.0);
            sideThrusters.add(hArm);

            registerPart(sideThrusters, "physical", [side * 0.58, -0.14, 0], true);
        });

        // F) İç Elektronikler (Merkez eksende temiz katmanlı — çakışma yok)
        const elec = createInternalElectronics(mats, { length: tubeLen, compact: true, ledArray: leds });
        registerPart(elec.pcbGroup, "power", [0, 0, -0.22], false);
        registerPart(elec.batteryGroup, "power", [0, 0, 0.26], false);
        registerPart(elec.reedGroup, "power", [0.34, 0.16, 0.06], false);
        registerPart(elec.cameraGroup, "sensors", [0, 0, 0.58], false);

        // G) Alt Hidrofon Dizilimi & DYP-L08
        const hydroGroup = createHydrophoneArray(mats);
        hydroGroup.position.set(0, -0.5, 0.08);
        registerPart(hydroGroup, "sensors", [0, -1.24, 0.14], false);

        // H) Atılay Patlatılmış Görünüm Kesikli Cyan CAD Hizalama Çizgileri
        const guideGeo = new THREE.BufferGeometry();
        const gPts = [
            // Dikey üst güverte -> tüp -> elektronik -> CNC çerçeve -> hidrofon
            0, 1.92, 0.5, 0, -1.68, 0.5,
            0, 1.92, -0.5, 0, -1.35, -0.5,
            // Koaksiyel ön kubbe -> kamera -> batarya/PCB
            0, 0, 1.72, 0, 0, -0.82,
            // Sol & sağ beyaz itici grupları dışa açılım hizalama çizgileri
            -0.46, -0.14, 0, -1.16, -0.14, 0,
            0.46, -0.14, 0, 1.16, -0.14, 0
        ];
        guideGeo.setAttribute("position", new THREE.Float32BufferAttribute(gPts, 3));
        const guideLines = new THREE.LineSegments(
            guideGeo,
            new THREE.LineDashedMaterial({
                color: 0x00bfff,
                dashSize: 0.075,
                gapSize: 0.055,
                transparent: true,
                opacity: 0,
                depthWrite: false
            })
        );
        guideLines.computeLineDistances();
        guideLines.visible = false;
        guideLines.userData.isExplodeGuide = true;
        root.add(guideLines);

        return { root, parts, propellers, leds, guideLines };
    }

    // =========================================================================
    // 7. OPSİYONEL GLB MODEL YÜKLEYİCİ (models/nazli.glb veya models/atilay.glb)
    // =========================================================================
    async function tryLoadOptionalGlb(vehKey) {
        if (!GLTFLoader) return;
        const url = `models/${vehKey}.glb`;
        try {
            const headRes = await fetch(url, { method: "HEAD" });
            if (!headRes.ok) return;

            const loader = new GLTFLoader();
            loader.load(
                url,
                (gltf) => {
                    const glbRoot = gltf.scene;
                    // Otomatik merkezle ve sahne ölçeğine getir
                    const box = new THREE.Box3().setFromObject(glbRoot);
                    const size = box.getSize(new THREE.Vector3());
                    const center = box.getCenter(new THREE.Vector3());
                    const maxDim = Math.max(size.x, size.y, size.z) || 1;
                    const normScale = 2.4 / maxDim;
                    glbRoot.scale.setScalar(normScale);
                    glbRoot.position.sub(center.multiplyScalar(normScale));

                    const wrapper = new THREE.Group();
                    wrapper.add(glbRoot);
                    wrapper.userData.basePos = new THREE.Vector3();
                    wrapper.userData.explodeOffset = new THREE.Vector3(0, 0.2, 0);
                    wrapper.userData.subsystem = "physical";
                    wrapper.userData.isOuterShell = true;

                    const prev = vehicleModels[vehKey];
                    const wasVisible = prev && prev.root.visible;
                    if (prev && vehicleHolder) vehicleHolder.remove(prev.root);

                    const nextRoot = new THREE.Group();
                    nextRoot.add(wrapper);
                    nextRoot.visible = !!wasVisible;
                    vehicleHolder.add(nextRoot);
                    vehicleModels[vehKey] = { root: nextRoot, parts: [wrapper], propellers: [], leds: [] };
                    applyXrayState();
                },
                undefined,
                () => {
                    // GLB okunamazsa prosedürel model sessizce korunur
                }
            );
        } catch (e) {
            // Dosya yoksa prosedürel studio CAD model kullanılır
        }
    }

    // =========================================================================
    // 8. X-RAY / HOLOGRAFİK GEÇİŞ / ALT SİSTEM VURGULAMA
    // =========================================================================
    function cacheOriginalMaterials(model) {
        model.root.traverse((obj) => {
            if (obj.isMesh && !obj.userData.origMat) {
                obj.userData.origMat = obj.material;
            }
        });
    }

    function applyXrayState() {
        const mats = scene?.userData?.mats;
        if (!mats) return;

        ["nazli", "atilay"].forEach((key) => {
            const model = vehicleModels[key];
            if (!model) return;
            model.parts.forEach((part) => {
                part.traverse((obj) => {
                    if (!obj.isMesh || !obj.userData.origMat) return;
                    if (state.xray && part.userData.isOuterShell) {
                        obj.material = mats.xrayOuter;
                    } else {
                        obj.material = obj.userData.origMat;
                    }
                });
            });
        });
        applySubsystemHighlight();
    }

    function applyHoloWire(model, enabled) {
        const mats = scene?.userData?.mats;
        if (!model || !mats) return;
        model.root.traverse((obj) => {
            if (!obj.isMesh || !obj.userData.origMat) return;
            if (enabled) {
                obj.material = mats.holoWire;
            } else {
                obj.material = obj.userData.origMat;
            }
        });
        if (!enabled) applyXrayState();
    }

    function applySubsystemHighlight() {
        const model = vehicleModels[state.vehicle];
        if (!model) return;

        model.parts.forEach((part) => {
            const isTarget = state.activeFocus && part.userData.subsystem === state.activeFocus;
            part.traverse((obj) => {
                if (!obj.isMesh || !obj.material || !("emissive" in obj.material)) return;
                if (obj.userData.baseEmissive === undefined) {
                    obj.userData.baseEmissive = obj.material.emissive ? obj.material.emissive.getHex() : 0x000000;
                    obj.userData.baseEmissiveIntensity = obj.material.emissiveIntensity || 0;
                }
                if (isTarget) {
                    if (!obj.userData.highlightMat) {
                        obj.userData.highlightMat = obj.userData.origMat.clone();
                        if (obj.userData.highlightMat.emissive) {
                            obj.userData.highlightMat.emissive.setHex(0x00bfff);
                            obj.userData.highlightMat.emissiveIntensity = Math.max(0.32, obj.userData.baseEmissiveIntensity);
                        }
                    }
                    if (!(state.xray && part.userData.isOuterShell)) {
                        obj.material = obj.userData.highlightMat;
                    }
                } else {
                    if (!(state.xray && part.userData.isOuterShell) && obj.userData.origMat) {
                        obj.material = obj.userData.origMat;
                    }
                }
            });
        });
    }

    function animateCameraTo(preset) {
        if (!camera || !controls || !preset) return;
        camAnim.startPos = camera.position.clone();
        camAnim.endPos = new THREE.Vector3(...preset.pos);
        camAnim.startTarget = controls.target.clone();
        camAnim.endTarget = new THREE.Vector3(...preset.target);
        camAnim.t = 0;
        camAnim.active = true;
    }

    function focusSubsystem(key) {
        state.activeFocus = key;
        const preset = key
            ? CAMERA_PRESETS[state.vehicle][key]
            : CAMERA_PRESETS[state.vehicle].default;
        animateCameraTo(preset);
        applySubsystemHighlight();
        updateUiText();
    }

    function switchVehicle(nextVeh) {
        if (nextVeh === state.vehicle || holoTrans.active) return;

        // Buton aktifliğini anında güncelle
        ["nazli", "atilay"].forEach((k) => {
            const btn = document.getElementById(`auv3d-btn-${k}`);
            if (btn) {
                btn.classList.toggle("active", k === nextVeh);
                btn.setAttribute("aria-selected", String(k === nextVeh));
            }
        });

        // DOM tarama flaşı tetikle
        const flash = document.getElementById("auv3d-scan-flash");
        if (flash) {
            flash.classList.remove("sweeping");
            void flash.offsetWidth;
            flash.classList.add("sweeping");
        }

        // 3D holografik tarama geçişini başlat
        holoTrans.active = true;
        holoTrans.progress = 0;
        holoTrans.swapped = false;
        holoTrans.targetVehicle = nextVeh;

        if (scanPlaneMesh) scanPlaneMesh.visible = true;
        if (scanRingMesh) scanRingMesh.visible = true;
        if (scanParticles) scanParticles.visible = true;
        applyHoloWire(vehicleModels[state.vehicle], true);
    }

    // =========================================================================
    // 9. STÜDYO SAHNESİ KURULUMU & ANİMASYON DÖNGÜSÜ
    // =========================================================================
    function createStudioScene(host) {
        const isMobile = window.innerWidth <= 768 || window.matchMedia("(pointer: coarse)").matches;
        const width = host.clientWidth || 720;
        const height = host.clientHeight || 420;

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.18;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        host.appendChild(renderer.domElement);

        scene = new THREE.Scene();

        // PMREM Stüdyo Yansıma Haritası (Gerçekçi metal & akrilik yansımalar)
        if (RoomEnvironment) {
            const pmrem = new THREE.PMREMGenerator(renderer);
            scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
            pmrem.dispose();
        }

        // Stüdyo 3-Nokta + Cyan Rim Aydınlatması
        const hemi = new THREE.HemisphereLight(0xd9f2ff, 0x0b1522, 0.75);
        scene.add(hemi);

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
        keyLight.position.set(4.5, 6.0, 4.5);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0x66d4ff, 1.15);
        fillLight.position.set(-5.0, 2.2, 3.0);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0x00bfff, 1.65);
        rimLight.position.set(0, 3.0, -5.5);
        scene.add(rimLight);

        // Kamera & Yumuşak OrbitControls
        camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
        const startPreset = CAMERA_PRESETS.nazli.default;
        camera.position.set(...startPreset.pos);

        controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.06;
        controls.minDistance = 1.65;
        controls.maxDistance = 7.2;
        controls.autoRotate = state.autoRotate;
        controls.autoRotateSpeed = 1.15;
        controls.target.set(...startPreset.target);
        controls.addEventListener("start", () => {
            camAnim.active = false;
        });

        // Zemin HUD Izgarası & Holografik Taban Halkası
        floorGrid = new THREE.GridHelper(7.5, 24, 0x00bfff, 0x0f273d);
        floorGrid.position.y = -0.92;
        if (Array.isArray(floorGrid.material)) {
            floorGrid.material.forEach((m) => {
                m.transparent = true;
                m.opacity = 0.34;
            });
        } else {
            floorGrid.material.transparent = true;
            floorGrid.material.opacity = 0.34;
        }
        scene.add(floorGrid);

        baseRing = new THREE.Mesh(
            new THREE.RingGeometry(1.48, 1.54, 64),
            new THREE.MeshBasicMaterial({ color: 0x00bfff, transparent: true, opacity: 0.32, side: THREE.DoubleSide })
        );
        baseRing.rotation.x = -Math.PI / 2;
        baseRing.position.y = -0.915;
        scene.add(baseRing);

        // PBR Materyaller & Her İki Araç Modeli
        const mats = createMaterials();
        scene.userData.mats = mats;

        vehicleHolder = new THREE.Group();
        scene.add(vehicleHolder);

        vehicleModels.nazli = buildNazliModel(mats);
        vehicleModels.atilay = buildAtilayModel(mats);

        cacheOriginalMaterials(vehicleModels.nazli);
        cacheOriginalMaterials(vehicleModels.atilay);

        vehicleModels.nazli.root.visible = true;
        vehicleModels.atilay.root.visible = false;

        vehicleHolder.add(vehicleModels.nazli.root);
        vehicleHolder.add(vehicleModels.atilay.root);

        // Opsiyonel GLB dosyaları mevcutsa arka planda kontrol et
        tryLoadOptionalGlb("nazli");
        tryLoadOptionalGlb("atilay");

        // Holografik Tarama Düzlemi & Geçiş Parçacıkları
        scanPlaneMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(2.8, 2.2),
            new THREE.MeshBasicMaterial({
                color: 0x00e5ff,
                transparent: true,
                opacity: 0.24,
                side: THREE.DoubleSide,
                depthWrite: false
            })
        );
        scanPlaneMesh.rotation.y = Math.PI / 2;
        scanPlaneMesh.visible = false;
        scene.add(scanPlaneMesh);

        scanRingMesh = new THREE.Mesh(
            new THREE.RingGeometry(1.15, 1.24, 48),
            new THREE.MeshBasicMaterial({
                color: 0x00bfff,
                transparent: true,
                opacity: 0.78,
                side: THREE.DoubleSide,
                depthWrite: false
            })
        );
        scanRingMesh.rotation.y = Math.PI / 2;
        scanRingMesh.visible = false;
        scene.add(scanRingMesh);

        // Holografik geçiş parçacık bulutu
        const pCount = isMobile ? 90 : 180;
        const pPositions = new Float32Array(pCount * 3);
        for (let i = 0; i < pCount; i++) {
            pPositions[i * 3] = (Math.random() - 0.5) * 0.4;
            pPositions[i * 3 + 1] = (Math.random() - 0.5) * 1.6;
            pPositions[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
        scanParticles = new THREE.Points(
            pGeo,
            new THREE.PointsMaterial({ color: 0x00e5ff, size: 0.042, transparent: true, opacity: 0.85 })
        );
        scanParticles.visible = false;
        scene.add(scanParticles);

        // Yeniden boyutlandırma
        const onResize = () => {
            if (!host || !renderer || !camera) return;
            const w = host.clientWidth || 320;
            const h = host.clientHeight || 300;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        };
        if (typeof ResizeObserver !== "undefined") {
            new ResizeObserver(onResize).observe(host);
        } else {
            window.addEventListener("resize", onResize);
        }

        // Görünüm dışı / arka plan sekmesi performans koruması
        if (typeof IntersectionObserver !== "undefined") {
            const io = new IntersectionObserver(
                (entries) => {
                    state.inView = entries[0] ? entries[0].isIntersecting : true;
                    if (state.inView && !document.hidden) startLoop();
                },
                { threshold: 0.05 }
            );
            io.observe(host);
        }

        document.addEventListener("visibilitychange", () => {
            if (!document.hidden && state.inView) startLoop();
        });

        clock = new THREE.Clock();
        state.initialized = true;

        const loaderEl = document.getElementById("auv3d-loader");
        if (loaderEl) loaderEl.classList.add("hidden");

        startLoop();
    }

    function startLoop() {
        if (rafId !== null) return;
        if (clock) clock.getDelta();
        rafId = requestAnimationFrame(tick);
    }

    function tick() {
        if (!state.inView || document.hidden) {
            rafId = null;
            return;
        }
        rafId = requestAnimationFrame(tick);

        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;
        const activeModel = vehicleModels[state.vehicle];

        // 1) Hafif su altı süzülme hareketi + dönen pervaneler + nabız LED'ler
        if (vehicleHolder) {
            vehicleHolder.position.y = Math.sin(elapsed * 1.45) * 0.045;
        }

        if (activeModel) {
            activeModel.propellers.forEach((p) => {
                p.mesh.rotation.y += dt * 3.8 * p.dir;
            });
            activeModel.leds.forEach((led, idx) => {
                if (led.material && "emissiveIntensity" in led.material) {
                    led.material.emissiveIntensity = 1.4 + Math.sin(elapsed * 3.2 + idx * 1.5) * 0.8;
                }
            });

            // 2) Patlatılmış Görünüm (Exploded View) akıcı interpolasyon + CAD kılavuz çizgileri
            const targetEx = state.exploded ? 1 : 0;
            state.explodeProgress += (targetEx - state.explodeProgress) * Math.min(1, dt * 6.5);
            activeModel.parts.forEach((part) => {
                if (!part.userData.basePos || !part.userData.explodeOffset) return;
                part.position.copy(part.userData.basePos).addScaledVector(
                    part.userData.explodeOffset,
                    state.explodeProgress
                );
            });

            // CAD kesikli cyan hizalama çizgilerini patlatma oranına göre yumuşak göster
            if (activeModel.guideLines && activeModel.guideLines.material) {
                const showGuide = state.explodeProgress > 0.06;
                activeModel.guideLines.visible = showGuide;
                if (showGuide) {
                    activeModel.guideLines.material.opacity = Math.max(0, (state.explodeProgress - 0.12) / 0.88) * 0.62;
                }
            }

            // Zemin ızgarası & taban halkası patlatılmış alt şasiyle çakışmasın diye yumuşak alçalır
            const floorY = -0.92 - state.explodeProgress * 0.96;
            if (floorGrid) floorGrid.position.y = floorY;
            if (baseRing) baseRing.position.y = floorY + 0.005;
        }

        // 3) Holografik Araç Geçiş Simülasyonu
        if (holoTrans.active) {
            holoTrans.progress += dt / 1.05;
            const p = Math.min(holoTrans.progress, 1);
            const scanX = -1.75 + p * 3.5;

            if (scanPlaneMesh) scanPlaneMesh.position.x = scanX;
            if (scanRingMesh) {
                scanRingMesh.position.x = scanX;
                scanRingMesh.rotation.z = elapsed * 3.5;
            }
            if (scanParticles) {
                scanParticles.position.x = scanX;
                scanParticles.rotation.x = elapsed * 1.8;
            }

            if (p >= 0.5 && !holoTrans.swapped) {
                holoTrans.swapped = true;
                const oldModel = vehicleModels[state.vehicle];
                if (oldModel) {
                    applyHoloWire(oldModel, false);
                    oldModel.root.visible = false;
                }

                state.vehicle = holoTrans.targetVehicle;
                state.activeFocus = null;
                const newModel = vehicleModels[state.vehicle];
                if (newModel) {
                    newModel.root.visible = true;
                    applyHoloWire(newModel, true);
                }
                animateCameraTo(
                    state.exploded
                        ? CAMERA_PRESETS[state.vehicle].exploded
                        : CAMERA_PRESETS[state.vehicle].default
                );
                updateUiText();
            }

            if (p >= 1) {
                holoTrans.active = false;
                if (scanPlaneMesh) scanPlaneMesh.visible = false;
                if (scanRingMesh) scanRingMesh.visible = false;
                if (scanParticles) scanParticles.visible = false;
                applyHoloWire(vehicleModels[state.vehicle], false);
            }
        }

        // 4) Akıcı Kamera Odak Animasyonu (Alt Sistem Kartları)
        if (camAnim.active && camAnim.startPos && camAnim.endPos) {
            camAnim.t += dt / camAnim.duration;
            const k = Math.min(camAnim.t, 1);
            const ease = 1 - Math.pow(1 - k, 3);
            camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
            controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
            if (k >= 1) camAnim.active = false;
        }

        if (controls) controls.update();
        renderer.render(scene, camera);
    }

    // =========================================================================
    // 10. BAŞLATMA & DİL SENKRONİZASYONU
    // =========================================================================
    async function init() {
        if (!buildShell()) return;

        // Dil değişikliklerini (<html lang="tr|en">) otomatik izle
        if (typeof MutationObserver !== "undefined") {
            const obs = new MutationObserver((mutations) => {
                for (let i = 0; i < mutations.length; i++) {
                    if (mutations[i].attributeName === "lang") {
                        updateUiText();
                        break;
                    }
                }
            });
            obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
        }

        const host = document.getElementById("auv3d-canvas-host");
        try {
            await loadThreeModules();
            createStudioScene(host);
        } catch (err) {
            const msgEl = document.getElementById("auv3d-loader-msg");
            const spinEl = document.querySelector("#auv3d-loader .auv3d-spinner");
            if (spinEl) spinEl.style.display = "none";
            if (msgEl) msgEl.textContent = getDict().webglErr;
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
