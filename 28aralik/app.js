/**
 * ============================================================================
 * 28 ARALIK 2026 — TAHA & NEHİR 1. YIL DÖNÜMÜ DİJİTAL KASA (app.js)
 * ============================================================================
 * Tüm fotoğraf yolları, mektup metni, gizli anı kartları ve kilit ayarı
 * kolayca düzenlenebilmesi için dosyanın hemen üstünde toplanmıştır.
 */

// Geliştirme / test için şifre ekranını geçmek istersen `true` yapabilirsin:
const BYPASS_LOCK = false;

(function () {
    "use strict";

    // =========================================================================
    // DÜZENLENEBİLİR İÇERİK AYARLARI
    // =========================================================================

    // Kasa şifresi (büyük/küçük harf duyarsız, boşluklar otomatik temizlenir)
    const VAULT_PASSWORD = "parla";

    // Birliktelik başlangıç tarihi (Türkiye Saati UTC+03:00 — süresiz aktif)
    const ANNIVERSARY_START = new Date("2025-12-28T00:00:00+03:00").getTime();

    // Hatalı şifre denemelerinde dönecek tatlı uyarılar
    const WRONG_PASS_HINTS = [
        "Hmm, kasa bu kelimeyle açılmadı... İpucu: Yıldızlar ne yapar? ✨",
        "Çok yaklaştın ama kilit hâlâ gülümsüyor... 5 harfli, ışık saçan bir kelime 🌟",
        "Leo (Fırfır) bile şifreyi tahmin etti 🐾 İpucu: 'P' ile başlıyor..."
    ];

    // FOTOĞRAF VE ÇİZGİ ROMAN PANELLERİ BURADAN DÜZENLENECEK
    // Gerçek dosyalar: `28aralik/assets/foto1.jpg` .. `foto4.jpg`
    // Netlify'da hem `/28aralik` hem `/28aralik/` için kök-göreli `/28aralik/assets/...`,
    // yerel dosya (`file://`) açılışında `./assets/...` kullanılır.
    const IS_FILE_PROTOCOL = window.location.protocol === "file:";
    const ASSET_BASE = IS_FILE_PROTOCOL ? "./assets" : "/28aralik/assets";

    function buildPhotoCandidates(fileBase) {
        const list = [
            `assets/${fileBase}.jpg`,
            `/28aralik/assets/${fileBase}.jpg`,
            `./assets/${fileBase}.jpg`,
            `/assets/${fileBase}.jpg`,
            `assets/${fileBase}.jpeg`,
            `/28aralik/assets/${fileBase}.jpeg`
        ];
        return list.filter((item, idx) => list.indexOf(item) === idx);
    }

    const COMIC_PANELS = [
        {
            scene: "Sahne 01 / 04",
            date: "20 Ekim 2025",
            title: "Her şeyin başladığı gün...",
            narrator: "Sıradan bir Ekim günü gibi başlamıştı; ta ki sen hayatıma sessizce ışık saçana kadar.",
            photo: `${ASSET_BASE}/foto1.jpg`,
            photoCandidates: buildPhotoCandidates("foto1"),
            photoPlaceholderTitle: "İlk Tanışma Anımız",
            polaroidCaption: "20.10.2025 — Hikayemizin ilk karesi ✨",
            bubble: "\"O gün bilmiyordum ama hayatımın en güzel yılı o saniye başlamıştı...\"",
            nextLabel: "Sonraki Sahne →"
        },
        {
            scene: "Sahne 02 / 04",
            date: "28 Kasım 2025",
            title: "İçimdekileri saklayamadığım o an...",
            narrator: "Günler geçtikçe kalbimdeki heyecan kelimelere sığmaz oldu; sonunda her şeyi sana açtığım o unutulmaz gün geldi.",
            photo: `${ASSET_BASE}/foto2.jpg`,
            photoCandidates: buildPhotoCandidates("foto2"),
            photoPlaceholderTitle: "İtiraf Günü",
            polaroidCaption: "28.11.2025 — Kalbimin sana ilk kez dürüst olduğu gün 💛",
            bubble: "\"Sana bunu söylemeden bir gün daha bekleyemezdim Nehir...\"",
            nextLabel: "Sonraki Sahne →"
        },
        {
            scene: "Sahne 03 / 04",
            date: "28 Aralık 2025",
            title: "Ve 'biz' olduk.",
            narrator: "Dışarıda kışın soğuğu vardı ama bizim için dünyanın en sıcak mevsimi tam o gün başladı.",
            photo: `${ASSET_BASE}/foto3.jpg`,
            photoCandidates: buildPhotoCandidates("foto3"),
            photoPlaceholderTitle: "Ve 'Biz' Olduk",
            polaroidCaption: "28.12.2025 — En güzel başlangıç ❄️❤️",
            bubble: "\"Artık 'sen' ve 'ben' değil, el ele yürüyen 'biz' varız.\"",
            nextLabel: "Final Sahnesi →"
        },
        {
            scene: "Sahne 04 / 04",
            date: "28 Aralık 2026",
            title: "Tam 365 gün, sayısız anı...",
            narrator: "Birlikte güldüğümüz, büyüdüğümüz, birbirimize güç olduğumuz koca bir yıl. Ve bu sadece ilk bölüm...",
            photo: `${ASSET_BASE}/foto4.jpg`,
            photoCandidates: buildPhotoCandidates("foto4"),
            photoPlaceholderTitle: "1. Yılımız Kutlu Olsun",
            polaroidCaption: "28.12.2026 — İlk 365 gün, nice sonsuz yıllara 🌟",
            bubble: "\"İyi ki varsın sevdiğim. Birlikte yazacağımız daha nice sayfalar var!\"",
            nextLabel: "Anı Kartlarına Geç →"
        }
    ];

    // MEKTUP METNİ BURADAN DÜZENLENECEK
    const ANNIVERSARY_LETTER = `Sevgilim,

Tam 365 gün oldu. 20 Ekim'de yollarımızın kesiştiği o günden, 28 Kasım'da içimdekileri sana açtığım ana ve 28 Aralık'ta "biz" olduğumuz güne kadar geçen her an, hayatımın en güzel dönemi oldu.

Bugün için aklımdaki en kusursuz hediyeyi yapamadım belki ama elimden gelen en iyi şeyi yapıp sadece bugüne, sadece sana özel bu küçük dünyayı kodlamak istedim. Çünkü seninle geçen bir yıl, herhangi bir hediyeye sığmayacak kadar değerli.

Hayatıma girdiğin günden beri yatağımda rahat uyuyabiliyorum; hayatım daha düzenli, daha sakin, daha güzel. En yorucu, en karmaşık günlerim bile senin sesini duyduğumda ya da bir gülüşünü gördüğümde bir anda anlam kazanıyor. Sadece sevgilim değil, bana huzur veren en güvenli limanım oldun.

Mesafeler, yoğunluklar ya da zaman ne getirirse getirsin, elini tuttuğum sürece her şeyin üstesinden gelebileceğimi biliyorum. Seninle gülmeyi, büyümeyi ve geleceğe dair hayaller kurmayı çok seviyorum. Bu daha ilk yılımız; birlikte kutlayacağımız daha nice 28 Aralıklara, nice güzel anılara...

Seni çok seviyorum sevgilim. İyi ki hayatımdasın, iyi ki benimlesin.

— Taha`;

    // GİZLİ ANI KARTLARI BURADAN DÜZENLENECEK (3 adet 3D dönen kart)
    const MEMORY_CARDS = [
        {
            icon: "⚡",
            frontTitle: "En Ağır Yükleri Hafifletenim ⚡❤️",
            backLabel: "GİZLİ ANI #1",
            backText: "Mühendisliğin tüm o zorluğu, bitmeyen projeler, kodlar ve yoğun günler bazen omuzlarıma ağır gelse de; seninle konuşunca, bir gülüşünü görünce bütün yüküm bir anda hafifliyor. En karmaşık günlerimin en güzel çözümü sensin."
        },
        {
            icon: "🐾",
            frontTitle: "Evin Gerçek Patronu 🐾",
            backLabel: "GİZLİ ANI #2",
            backText: "Leo'ya 'Fırfır' adını taktığın günden beri evin havası değişti. Bazen benden bile çok şımartıyorsun ama ikinizin yan yana olduğu anları görmek bana huzur veriyor."
        },
        {
            icon: "✈️",
            frontTitle: "Bir Sonraki Durak: Yurt Dışı ✈️🌍",
            backLabel: "GİZLİ ANI #3",
            backText: "Bu yıl ilk senemizi kendi küçük dünyamızda kutladık ama hayallerimiz çok daha büyük. 2. senemizi yurt dışında, bambaşka bir şehrin sokaklarında el ele kutlayacağımız günlerin planı şimdiden hazır. Birlikte gezeceğimiz çok yer var sevgilim."
        }
    ];

    // LEO ("FIRFIR") KONUŞMA BALONU SÖZLERİ
    const LEO_QUOTES = [
        "Miyav! 1. yılınız kutlu olsun! 🐾",
        "Fırfır bu siteyi onayladı ❤️",
        "Taha bu kodu yazarken bana mama vermeyi unuttu...",
        "Çok yakışıyorsunuz ama en tatlı hala benim 😼"
    ];

    // =========================================================================
    // DURUM DEĞİŞKENLERİ
    // =========================================================================
    let isUnlocked = false;
    let wrongAttempts = 0;
    let letterStarted = false;
    let letterFinished = false;
    let letterTimer = null;
    let lastLeoQuoteIdx = -1;
    let leoBubbleTimer = null;

    // Müzik durumu (MP3 veya Web Audio yumuşak kış piyanosu fallback + 3 sn fade-in)
    const music = {
        playing: false,
        starting: false,
        userStopped: false,
        autoplayBlocked: false,
        mode: "mp3", // 'mp3' | 'synth'
        audioCtx: null,
        masterGain: null,
        synthTimer: null,
        fadeRafId: null,
        targetVolume: 0.25,
        fadeDurationMs: 3000,
        step: 0
    };

    // =========================================================================
    // YARDIMCI FONKSİYONLAR
    // =========================================================================
    function esc(str) {
        return String(str == null ? "" : str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function pad2(n) {
        return String(Math.max(0, Math.floor(n))).padStart(2, "0");
    }

    // =========================================================================
    // 1. YUMUŞAK KAR YAĞIŞI CANVAS MOTORU
    // =========================================================================
    function initSnowfall() {
        const canvas = document.getElementById("snow-canvas");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let flakes = [];
        let rafId = null;

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const isMobile = window.innerWidth < 640;
            const count = reduced ? 18 : (isMobile ? 42 : 78);
            flakes = [];
            for (let i = 0; i < count; i++) {
                const depth = Math.random(); // 0 = uzak, 1 = yakın
                // Her ~22 kar tanesinden 1'i göze batmayan gizli sıcak altın/gül kurusu kalp
                const isHeart = !reduced && i > 0 && i % 22 === 0;
                flakes.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    r: isHeart ? (4.4 + depth * 2.4) : (1.1 + depth * 2.6),
                    vy: isHeart ? (0.32 + depth * 0.42) : (0.35 + depth * 0.85),
                    vx: (Math.random() - 0.5) * 0.35,
                    wobblePhase: Math.random() * Math.PI * 2,
                    wobbleSpeed: isHeart ? (0.006 + Math.random() * 0.008) : (0.008 + Math.random() * 0.012),
                    alpha: isHeart ? (0.20 + depth * 0.16) : (0.22 + depth * 0.52),
                    warm: Math.random() > 0.82,
                    isHeart,
                    heartRose: Math.random() > 0.48,
                    rot: (Math.random() - 0.5) * 0.5,
                    rotSpeed: (Math.random() - 0.5) * 0.006
                });
            }
        }

        function drawSubtleHeart(x, y, size, rot, color) {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rot);
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(0, size * 0.35);
            ctx.bezierCurveTo(-size * 0.9, -size * 0.32, -size * 0.55, -size * 1.02, 0, -size * 0.42);
            ctx.bezierCurveTo(size * 0.55, -size * 1.02, size * 0.9, -size * 0.32, 0, size * 0.35);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        function draw() {
            if (document.hidden) {
                rafId = null;
                return;
            }
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < flakes.length; i++) {
                const f = flakes[i];
                if (!reduced) {
                    f.wobblePhase += f.wobbleSpeed;
                    f.y += f.vy;
                    f.x += f.vx + Math.sin(f.wobblePhase) * 0.28;
                    if (f.isHeart) f.rot += f.rotSpeed;
                    if (f.y > canvas.height + 10) {
                        f.y = -10;
                        f.x = Math.random() * canvas.width;
                    }
                    if (f.x > canvas.width + 10) f.x = -10;
                    if (f.x < -10) f.x = canvas.width + 10;
                }
                if (f.isHeart) {
                    const hColor = f.heartRose
                        ? `rgba(241, 148, 138, ${f.alpha.toFixed(2)})`
                        : `rgba(245, 176, 65, ${f.alpha.toFixed(2)})`;
                    drawSubtleHeart(f.x, f.y, f.r, f.rot, hColor);
                } else {
                    ctx.beginPath();
                    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                    ctx.fillStyle = f.warm
                        ? `rgba(253, 230, 138, ${f.alpha.toFixed(2)})`
                        : `rgba(253, 246, 227, ${f.alpha.toFixed(2)})`;
                    ctx.fill();
                }
            }
            if (!reduced) {
                rafId = requestAnimationFrame(draw);
            }
        }

        window.addEventListener("resize", () => {
            resize();
            if (reduced) draw();
        });
        document.addEventListener("visibilitychange", () => {
            if (!document.hidden && !rafId && !reduced) {
                rafId = requestAnimationFrame(draw);
            }
        });

        resize();
        draw();
    }

    // =========================================================================
    // 2. KASA AÇILIŞI ALTIN IŞILTI PATLAMASI
    // =========================================================================
    function triggerGoldenBurst() {
        const canvas = document.getElementById("sparkle-canvas");
        if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const ctx = canvas.getContext("2d");
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const particles = [];
        const colors = ["#F5B041", "#FDE68A", "#FDF6E3", "#F7DC6F", "#F1948A"];

        for (let i = 0; i < 85; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 1.8 + Math.random() * 6.5;
            particles.push({
                x: cx,
                y: cy,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 1.2,
                size: 2 + Math.random() * 4.2,
                alpha: 1,
                decay: 0.012 + Math.random() * 0.012,
                color: colors[i % colors.length]
            });
        }

        function animateBurst() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let alive = false;
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                if (p.alpha <= 0) continue;
                alive = true;
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.06;
                p.vx *= 0.985;
                p.alpha -= p.decay;

                ctx.save();
                ctx.globalAlpha = Math.max(0, p.alpha);
                ctx.fillStyle = p.color;
                ctx.shadowColor = p.color;
                ctx.shadowBlur = 10;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
            if (alive) {
                requestAnimationFrame(animateBurst);
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }
        requestAnimationFrame(animateBurst);
    }

    // =========================================================================
    // 3. CANLI BİRLİKTELİK SAYACI (SÜRESİZ AÇIK)
    // =========================================================================
    function updateTimers() {
        const now = Date.now();

        // Birliktelik Sayacı (28 Aralık 2025'ten itibaren)
        const diffLove = Math.max(0, now - ANNIVERSARY_START);
        const totalSecs = Math.floor(diffLove / 1000);
        const days = Math.floor(totalSecs / 86400);
        const hours = Math.floor((totalSecs % 86400) / 3600);
        const mins = Math.floor((totalSecs % 3600) / 60);
        const secs = totalSecs % 60;

        const dEl = document.getElementById("cnt-days");
        const hEl = document.getElementById("cnt-hours");
        const mEl = document.getElementById("cnt-mins");
        const sEl = document.getElementById("cnt-secs");

        if (dEl) dEl.textContent = String(days);
        if (hEl) hEl.textContent = pad2(hours);
        if (mEl) mEl.textContent = pad2(mins);
        if (sEl) sEl.textContent = pad2(secs);
    }

    // =========================================================================
    // 4. ŞİFRELİ KASA AÇILIŞ MANTIĞI
    // =========================================================================
    function openVault(instant) {
        if (isUnlocked) return;
        isUnlocked = true;

        const lockScreen = document.getElementById("lock-screen");
        const mainContent = document.getElementById("main-content");
        const emblem = document.getElementById("vault-emblem");
        const flash = document.getElementById("welcome-flash");

        if (instant) {
            if (lockScreen) lockScreen.classList.add("hidden");
            if (mainContent) {
                mainContent.classList.remove("hidden");
                mainContent.setAttribute("aria-hidden", "false");
            }
            document.body.classList.remove("locked-scroll");
            observeComicPanels();
            observeLetterSection();
            startLeoNuzzleLoop();
            return;
        }

        // Sinematik kilit açılışı
        if (emblem) emblem.classList.add("unlocked");
        triggerGoldenBurst();

        // Müzik zaten doğrudan click/submit anında tetiklendi; başlamadıysa yedek çağrı
        if (!music.playing && !music.starting && !music.userStopped) {
            startMusic();
        }

        setTimeout(() => {
            if (lockScreen) lockScreen.classList.add("unlocking");
            if (flash) {
                flash.classList.add("show");
                flash.setAttribute("aria-hidden", "false");
            }
        }, 320);

        setTimeout(() => {
            if (lockScreen) lockScreen.classList.add("hidden");
            if (mainContent) {
                mainContent.classList.remove("hidden");
                mainContent.setAttribute("aria-hidden", "false");
            }
            document.body.classList.remove("locked-scroll");
            observeComicPanels();
            observeLetterSection();
            startLeoNuzzleLoop();
        }, 1250);

        setTimeout(() => {
            if (flash) {
                flash.classList.remove("show");
                flash.setAttribute("aria-hidden", "true");
            }
        }, 2350);
    }

    function initVaultForm() {
        const form = document.getElementById("vault-form");
        const input = document.getElementById("vault-password");
        const submitBtn = document.getElementById("vault-submit-btn");
        const feedback = document.getElementById("vault-feedback");
        const card = document.getElementById("vault-card");
        if (!form || !input) return;

        // Mobil Safari / Chrome: audio.play() doğrudan giriş butonunun click olayında senkron tetiklenir
        if (submitBtn) {
            submitBtn.addEventListener("click", () => {
                const entered = input.value.trim().toLocaleLowerCase("tr-TR");
                if (entered === VAULT_PASSWORD && !music.playing && !music.starting) {
                    music.userStopped = false;
                    startMusic();
                }
            });
        }

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const entered = input.value.trim().toLocaleLowerCase("tr-TR");
            if (entered === VAULT_PASSWORD) {
                // Klavyeden Enter/Git ile gönderildiyse blur/animasyondan ÖNCE doğrudan audio.play() çağır
                if (!music.playing && !music.starting) {
                    music.userStopped = false;
                    startMusic();
                }
                if (feedback) feedback.textContent = "Kilit açılıyor... ✨";
                input.blur();
                openVault(false);
            } else {
                const msg = WRONG_PASS_HINTS[wrongAttempts % WRONG_PASS_HINTS.length];
                wrongAttempts++;
                if (feedback) feedback.textContent = msg;
                if (card) {
                    card.classList.remove("shake");
                    void card.offsetWidth;
                    card.classList.add("shake");
                }
                input.select();
            }
        });
    }

    // =========================================================================
    // 5. ÇİZGİ ROMAN PANELLERİ & GİZLİ ANI KARTLARI RENDER
    // =========================================================================
    function renderComicPanels() {
        const container = document.getElementById("comic-panels-container");
        if (!container) return;

        container.innerHTML = COMIC_PANELS.map((p, idx) => {
            const tiltCls = idx % 2 === 0 ? "tilt-left" : "tilt-right";
            const nextTarget = idx < COMIC_PANELS.length - 1
                ? `comic-panel-${idx + 1}`
                : "memories-section";

            return `
                <article class="comic-panel ${tiltCls}" id="comic-panel-${idx}">
                    <div class="comic-top-strip">
                        <span class="comic-date-tag">📅 ${esc(p.date)}</span>
                        <span class="comic-scene-num">${esc(p.scene)}</span>
                    </div>

                    <div class="comic-narrator-box">
                        <h3 class="comic-panel-title">${esc(p.title)}</h3>
                        <p class="comic-narrator-text">${esc(p.narrator)}</p>
                    </div>

                    <div class="comic-photo-frame">
                        <div class="comic-photo-inner" data-photo-placeholder="${esc(p.photoPlaceholderTitle)}" data-photo-file="${esc(p.photo)}">
                            <img class="comic-photo-img" alt="${esc(p.title)}" decoding="async">
                        </div>
                        <div class="polaroid-caption">${esc(p.polaroidCaption)}</div>
                    </div>

                    <div class="comic-speech-bubble">${esc(p.bubble)}</div>

                    <div class="comic-next-row">
                        <button type="button" class="comic-next-btn" data-scroll-to="${nextTarget}">
                            ${esc(p.nextLabel)}
                        </button>
                    </div>
                </article>
            `;
        }).join("");

        // Fotoğraf yükleme: error dinleyicisini src atanmadan önce bağla (yarış koşulunu önle),
        // tüm aday yollar (kök-göreli + göreli) başarısız olursa Polaroid placeholder göster
        container.querySelectorAll(".comic-photo-img").forEach((img, idx) => {
            const candidates = (COMIC_PANELS[idx] && COMIC_PANELS[idx].photoCandidates) || [COMIC_PANELS[idx].photo];
            let candIdx = 0;

            img.addEventListener("error", () => {
                candIdx++;
                if (candIdx < candidates.length) {
                    img.src = candidates[candIdx];
                    return;
                }
                const box = img.parentNode;
                if (!box) return;
                const phTitle = box.getAttribute("data-photo-placeholder") || "Anımız";
                const phFile = box.getAttribute("data-photo-file") || "";
                img.remove();
                box.innerHTML = `
                    <div class="comic-photo-placeholder">
                        <span class="placeholder-icon">📸</span>
                        <span class="placeholder-title">${esc(phTitle)}</span>
                        <span class="placeholder-hint">${esc(phFile)}</span>
                    </div>
                `;
            });

            img.src = candidates[0];
        });

        // "Sonraki Sahne" butonları akıcı kaydırma
        container.querySelectorAll(".comic-next-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const targetId = btn.getAttribute("data-scroll-to");
                const target = document.getElementById(targetId);
                if (target) {
                    target.classList.add("visible");
                    target.scrollIntoView({ behavior: "smooth", block: "center" });
                }
            });
        });

        const startBtn = document.getElementById("start-story-btn");
        if (startBtn) {
            startBtn.addEventListener("click", () => {
                // Müzik henüz başlamadıysa "Hikayeye Başla" tıklamasında doğrudan başlat
                if (!music.playing && !music.starting && !music.userStopped) {
                    startMusic();
                }
                const first = document.getElementById("comic-panel-0");
                if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
            });
        }
    }

    function observeComicPanels() {
        const panels = document.querySelectorAll(".comic-panel");
        if (!panels.length) return;

        if (typeof IntersectionObserver === "undefined") {
            panels.forEach((p) => p.classList.add("visible"));
            return;
        }

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        io.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.16 }
        );
        panels.forEach((p) => io.observe(p));
    }

    function renderMemoryCards() {
        const grid = document.getElementById("memory-cards-grid");
        if (!grid) return;

        grid.innerHTML = MEMORY_CARDS.map(
            (card, idx) => `
                <button type="button" class="flip-card" data-flip-idx="${idx}" aria-pressed="false">
                    <div class="flip-card-inner">
                        <div class="flip-face flip-front">
                            <span class="flip-front-icon" aria-hidden="true">${card.icon}</span>
                            <h3 class="flip-front-title">${esc(card.frontTitle)}</h3>
                            <span class="flip-front-hint">Çevirmek için dokun ↻</span>
                        </div>
                        <div class="flip-face flip-back">
                            <span class="flip-back-label">${esc(card.backLabel)}</span>
                            <p class="flip-back-text">${esc(card.backText)}</p>
                        </div>
                    </div>
                </button>
            `
        ).join("");

        grid.querySelectorAll(".flip-card").forEach((btn) => {
            btn.addEventListener("click", () => {
                const flipped = btn.classList.toggle("flipped");
                btn.setAttribute("aria-pressed", String(flipped));
                spawnCardEdgeHearts(btn);
            });
        });
    }

    function spawnCardEdgeHearts(cardEl) {
        if (!cardEl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const rect = cardEl.getBoundingClientRect();
        const colors = ["#F5B041", "#FDE68A", "#F1948A", "#FADBD8"];
        const count = 3 + (Math.random() > 0.45 ? 1 : 0); // 3-4 minik parlak kalp

        // Kartın sol, sağ ve üst kenar noktaları
        const anchors = [
            { x: rect.left + 8, y: rect.top + rect.height * 0.25 },
            { x: rect.right - 8, y: rect.top + rect.height * 0.28 },
            { x: rect.left + rect.width * 0.32, y: rect.top + 6 },
            { x: rect.right - rect.width * 0.30, y: rect.top + 8 }
        ];

        for (let i = 0; i < count; i++) {
            const pt = anchors[i % anchors.length];
            const heart = document.createElement("span");
            heart.className = "tap-heart";
            heart.textContent = "❤";
            const color = colors[i % colors.length];
            const size = 13 + Math.random() * 8;
            const dx = Math.round((pt.x < rect.left + rect.width / 2 ? -1 : 1) * (10 + Math.random() * 24));
            const dy = Math.round(54 + Math.random() * 38);
            const rot = Math.round((Math.random() - 0.5) * 26);
            const dur = (1.1 + Math.random() * 0.4).toFixed(2);

            heart.style.left = `${pt.x + (Math.random() - 0.5) * 10}px`;
            heart.style.top = `${pt.y + (Math.random() - 0.5) * 10}px`;
            heart.style.color = color;
            heart.style.fontSize = `${size.toFixed(1)}px`;
            heart.style.textShadow = `0 0 12px ${color}`;
            heart.style.setProperty("--dx", `${dx}px`);
            heart.style.setProperty("--dy", `${dy}px`);
            heart.style.setProperty("--rot", `${rot}deg`);
            heart.style.setProperty("--dur", `${dur}s`);

            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), Number(dur) * 1000 + 80);
        }
    }

    // =========================================================================
    // 6. DAKTİLO EFEKTLİ MEKTUP
    // =========================================================================
    function startTypewriterLetter() {
        const el = document.getElementById("typewriter-letter");
        if (!el) return;

        clearTimeout(letterTimer);
        letterStarted = true;
        letterFinished = false;
        el.innerHTML = "";

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) {
            showFullLetter();
            return;
        }

        const textNode = document.createTextNode("");
        const cursor = document.createElement("span");
        cursor.className = "type-cursor";
        el.appendChild(textNode);
        el.appendChild(cursor);

        let i = 0;
        function typeNext() {
            if (i < ANNIVERSARY_LETTER.length) {
                const ch = ANNIVERSARY_LETTER.charAt(i);
                textNode.nodeValue += ch;
                i++;
                const delay = ch === "\n" ? 210 : (ch === "." || ch === "," ? 95 : 26);
                letterTimer = setTimeout(typeNext, delay);
            } else {
                letterFinished = true;
                cursor.remove();
            }
        }
        typeNext();
    }

    function showFullLetter() {
        const el = document.getElementById("typewriter-letter");
        if (!el) return;
        clearTimeout(letterTimer);
        letterStarted = true;
        letterFinished = true;
        el.textContent = ANNIVERSARY_LETTER;
    }

    function observeLetterSection() {
        const sec = document.getElementById("letter-section");
        if (!sec || letterStarted) return;

        if (typeof IntersectionObserver === "undefined") {
            startTypewriterLetter();
            return;
        }

        const io = new IntersectionObserver(
            (entries) => {
                if (entries[0] && entries[0].isIntersecting && !letterStarted) {
                    startTypewriterLetter();
                    io.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        io.observe(sec);
    }

    function generateLetterCardPng() {
        const W = 1080;
        const padX = 128;
        const maxWidth = W - padX * 2;
        const bodyFont = '500 31px "Cormorant Garamond", Georgia, serif';
        const lineHeight = 50;
        const emptyLineHeight = 24;

        // Mektup gövdesinden sondaki "— Taha" imzasını ayır (imza alt blokta özel gösterilecek)
        const cleanBody = ANNIVERSARY_LETTER.replace(/\n*\s*—\s*Taha\s*$/u, "").trim();

        // 1. Geçiş: Dinamik yükseklik için tüm satırları ölç
        const measureCanvas = document.createElement("canvas");
        const mCtx = measureCanvas.getContext("2d");
        mCtx.font = bodyFont;
        const lines = wrapCanvasLines(mCtx, cleanBody, maxWidth);

        let bodyHeight = 0;
        lines.forEach((line) => {
            bodyHeight += line === "" ? emptyLineHeight : lineHeight;
        });

        const topArea = 380;
        const bottomArea = 310;
        const H = Math.max(1600, Math.ceil(topArea + bodyHeight + bottomArea));

        const canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext("2d");

        // Koyu gece mavisi arka plan (#0B1021 - #161E38)
        const bg = ctx.createLinearGradient(0, 0, W, H);
        bg.addColorStop(0, "#0B1021");
        bg.addColorStop(0.5, "#161E38");
        bg.addColorStop(1, "#0B1021");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // Yumuşak üst altın ay ışığı parıltısı
        const glow = ctx.createRadialGradient(W * 0.5, 220, 20, W * 0.5, 220, 560);
        glow.addColorStop(0, "rgba(245, 176, 65, 0.14)");
        glow.addColorStop(1, "rgba(245, 176, 65, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H);

        // Minimal yıldız & köşe botanik parıltıları
        const stars = [
            [140, 168, 2.0], [235, 138, 1.3], [845, 146, 1.4], [936, 182, 2.1],
            [156, H - 188, 1.8], [248, H - 146, 1.3], [835, H - 152, 1.4], [924, H - 190, 1.9],
            [116, Math.round(H * 0.48), 1.3], [964, Math.round(H * 0.54), 1.4]
        ];
        ctx.fillStyle = "rgba(253, 230, 138, 0.48)";
        stars.forEach(([sx, sy, sr]) => {
            ctx.beginPath();
            ctx.arc(sx, sy, sr, 0, Math.PI * 2);
            ctx.fill();
        });

        // Köşelerde ince altın botanik yaprak/filiz detayları
        function drawCornerSprig(cx, cy, flipX, flipY) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.scale(flipX, flipY);
            ctx.strokeStyle = "rgba(245, 176, 65, 0.34)";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.quadraticCurveTo(38, 10, 74, 46);
            ctx.stroke();

            ctx.fillStyle = "rgba(253, 230, 138, 0.16)";
            ctx.beginPath();
            ctx.ellipse(28, 12, 14, 5, 0.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.ellipse(52, 28, 12, 4.5, 0.85, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "rgba(181, 43, 57, 0.72)";
            ctx.beginPath();
            ctx.arc(18, 20, 3.6, 0, Math.PI * 2);
            ctx.arc(27, 25, 3.1, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        drawCornerSprig(94, 94, 1, 1);
        drawCornerSprig(W - 94, 94, -1, 1);
        drawCornerSprig(94, H - 94, 1, -1);
        drawCornerSprig(W - 94, H - 94, -1, -1);

        // Çift katmanlı ince sıcak altın çerçeve
        ctx.strokeStyle = "rgba(245, 176, 65, 0.54)";
        ctx.lineWidth = 2;
        ctx.strokeRect(60, 60, W - 120, H - 120);

        ctx.strokeStyle = "rgba(253, 230, 138, 0.22)";
        ctx.lineWidth = 1;
        ctx.strokeRect(78, 78, W - 156, H - 156);

        // Köşe elmasları
        const corners = [[60, 60], [W - 60, 60], [60, H - 60], [W - 60, H - 60]];
        ctx.fillStyle = "#F5B041";
        corners.forEach(([cx, cy]) => {
            ctx.beginPath();
            ctx.moveTo(cx, cy - 6);
            ctx.lineTo(cx + 6, cy);
            ctx.lineTo(cx, cy + 6);
            ctx.lineTo(cx - 6, cy);
            ctx.closePath();
            ctx.fill();
        });

        // Üst başlık: "28 ARALIK 2026 • 1. YILIMIZ"
        ctx.textAlign = "center";
        ctx.fillStyle = "#FDE68A";
        ctx.font = '600 24px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.fillText("28 ARALIK 2026  •  1. YILIMIZ", W / 2, 174);

        ctx.fillStyle = "#FDF6E3";
        ctx.font = '600 58px "Cormorant Garamond", Georgia, serif';
        ctx.fillText("Sevgili Nehir'e", W / 2, 250);

        // İnce altın ayırıcı
        ctx.strokeStyle = "rgba(245, 176, 65, 0.42)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(W / 2 - 200, 304);
        ctx.lineTo(W / 2 - 24, 304);
        ctx.moveTo(W / 2 + 24, 304);
        ctx.lineTo(W / 2 + 200, 304);
        ctx.stroke();

        ctx.fillStyle = "#FDE68A";
        ctx.font = '24px Georgia, serif';
        ctx.fillText("✦", W / 2, 312);

        // Mektup gövdesi (ferah satır aralığı, sol hizalı editoryal blok)
        ctx.textAlign = "left";
        ctx.fillStyle = "#FDF6E3";
        ctx.font = bodyFont;

        let cursorY = topArea + 18;
        lines.forEach((line) => {
            if (line === "") {
                cursorY += emptyLineHeight;
            } else {
                ctx.fillText(line, padX, cursorY);
                cursorY += lineHeight;
            }
        });

        // Alt imza ("— Taha")
        const signY = cursorY + 42;
        ctx.textAlign = "right";
        ctx.fillStyle = "#FDE68A";
        ctx.font = 'italic 600 44px "Cormorant Garamond", Georgia, serif';
        ctx.fillText("— Taha", W - padX, signY);

        // Alt ince çizgi & zarif mühür detayı ("20.10.2025 → ∞")
        const sealY = H - 154;
        ctx.strokeStyle = "rgba(245, 176, 65, 0.28)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(W / 2 - 170, sealY - 46);
        ctx.lineTo(W / 2 + 170, sealY - 46);
        ctx.stroke();

        // Küçük zarif mühür halkası
        ctx.beginPath();
        ctx.arc(W / 2, sealY - 46, 20, 0, Math.PI * 2);
        ctx.fillStyle = "#111932";
        ctx.fill();
        ctx.strokeStyle = "rgba(245, 176, 65, 0.65)";
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.fillStyle = "#FDE68A";
        ctx.font = '600 13px "Cormorant Garamond", Georgia, serif';
        ctx.fillText("T&N", W / 2, sealY - 41);

        ctx.fillStyle = "rgba(253, 246, 227, 0.72)";
        ctx.font = '600 22px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.fillText("20.10.2025  →  ∞", W / 2, sealY + 12);

        return canvas;
    }

    function initLetterControls() {
        document.getElementById("btn-letter-instant")?.addEventListener("click", showFullLetter);
        document.getElementById("btn-letter-replay")?.addEventListener("click", startTypewriterLetter);

        const dlBtn = document.getElementById("btn-letter-download");
        const dlStatus = document.getElementById("letter-download-status");
        if (dlBtn) {
            dlBtn.addEventListener("click", () => {
                const canvas = generateLetterCardPng();
                const filename = "taha-nehir-1-yil-mektubu.png";

                function triggerDownload(url, revoke) {
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = filename;
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    if (revoke) setTimeout(() => URL.revokeObjectURL(url), 2500);
                }

                if (canvas.toBlob) {
                    canvas.toBlob((blob) => {
                        if (blob) {
                            triggerDownload(URL.createObjectURL(blob), true);
                        } else {
                            triggerDownload(canvas.toDataURL("image/png"), false);
                        }
                        if (dlStatus) dlStatus.textContent = "Mektup hatıra kartı olarak indirildi ✨";
                    }, "image/png");
                } else {
                    triggerDownload(canvas.toDataURL("image/png"), false);
                    if (dlStatus) dlStatus.textContent = "Mektup hatıra kartı olarak indirildi ✨";
                }
            });
        }
    }

    // =========================================================================
    // 7. LEO ("FIRFIR") EASTER EGG ETKİLEŞİMİ & KAFA SÜRTME ANİMASYONU
    // =========================================================================
    let leoNuzzleLoopStarted = false;
    let leoNuzzleInitTimer = null;
    let leoNuzzleInterval = null;
    let leoNuzzleEndTimer = null;
    let leoPurrHideTimer = null;
    let leoManualCooldownUntil = 0;

    function triggerLeoNuzzle() {
        const wrap = document.getElementById("leo-nuzzle-wrap");
        const bubble = document.getElementById("leo-bubble");
        const purrBubble = document.getElementById("leo-purr-bubble");
        const heartsHost = document.getElementById("leo-hearts");
        if (!wrap) return;
        if (document.hidden || !isUnlocked) return;
        if (Date.now() < leoManualCooldownUntil) return;
        if (bubble && bubble.classList.contains("show")) return;

        // Çakışmasız wrapper animasyonunu sıfırdan tetikle (2.6s -> 2.7s sonra sınıfı kaldır)
        wrap.classList.remove("leo-nuzzle");
        void wrap.offsetWidth;
        wrap.classList.add("leo-nuzzle");

        clearTimeout(leoNuzzleEndTimer);
        leoNuzzleEndTimer = setTimeout(() => {
            wrap.classList.remove("leo-nuzzle");
        }, 2700);

        // Zarif mırlama baloncuğu (3 saniye sonra yumuşakça kaybolur)
        if (purrBubble) {
            purrBubble.textContent = "*kafasını sürtüyor* mırrr... 🐾";
            purrBubble.classList.add("show");
            purrBubble.setAttribute("aria-hidden", "false");
            clearTimeout(leoPurrHideTimer);
            leoPurrHideTimer = setTimeout(() => {
                purrBubble.classList.remove("show");
                purrBubble.setAttribute("aria-hidden", "true");
            }, 3000);
        }

        // Yukarı süzülen 2-3 sıcak altın & pembe minik kalp
        if (heartsHost) {
            const colors = ["#F5B041", "#F1948A", "#FDE68A"];
            const count = 3;
            for (let i = 0; i < count; i++) {
                const h = document.createElement("span");
                h.className = "leo-nuzzle-heart";
                h.textContent = "❤";
                h.style.color = colors[i % colors.length];
                h.style.textShadow = `0 0 10px ${colors[i % colors.length]}`;
                h.style.left = `${8 + i * 16 + Math.random() * 6}px`;
                h.style.bottom = `${10 + Math.random() * 10}px`;
                h.style.setProperty("--hx", `${Math.round((Math.random() - 0.5) * 34)}px`);
                h.style.animationDelay = `${i * 220}ms`;
                heartsHost.appendChild(h);
                setTimeout(() => h.remove(), 3100);
            }
        }
    }

    function startLeoNuzzleLoop() {
        if (leoNuzzleLoopStarted) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        leoNuzzleLoopStarted = true;

        // Kasa açıldıktan tam 5 saniye sonra ilk kafa sürtme animasyonu
        clearTimeout(leoNuzzleInitTimer);
        leoNuzzleInitTimer = setTimeout(() => {
            triggerLeoNuzzle();

            // Ardından her 22 saniyede bir düzenli tekrarla (20-25 sn aralığı)
            clearInterval(leoNuzzleInterval);
            leoNuzzleInterval = setInterval(triggerLeoNuzzle, 22000);
        }, 5000);
    }

    function initLeoCompanion() {
        const btn = document.getElementById("leo-btn");
        const wrap = document.getElementById("leo-nuzzle-wrap");
        const bubble = document.getElementById("leo-bubble");
        const purrBubble = document.getElementById("leo-purr-bubble");
        const heartsHost = document.getElementById("leo-hearts");
        if (!btn || !bubble) return;

        btn.addEventListener("click", () => {
            // Manuel tıklamada olası kafa sürtme baloncuğuyla çakışmayı önle
            leoManualCooldownUntil = Date.now() + 6000;
            if (wrap) wrap.classList.remove("leo-nuzzle");
            if (purrBubble) {
                purrBubble.classList.remove("show");
                purrBubble.setAttribute("aria-hidden", "true");
            }

            // Aynı sözün üst üste gelmesini önleyerek rastgele seç
            let idx = Math.floor(Math.random() * LEO_QUOTES.length);
            if (idx === lastLeoQuoteIdx && LEO_QUOTES.length > 1) {
                idx = (idx + 1) % LEO_QUOTES.length;
            }
            lastLeoQuoteIdx = idx;

            bubble.textContent = LEO_QUOTES[idx];
            bubble.classList.add("show");

            clearTimeout(leoBubbleTimer);
            leoBubbleTimer = setTimeout(() => {
                bubble.classList.remove("show");
            }, 5200);

            // Minik yükselen kalpler ve patiler oluştur
            if (heartsHost) {
                const icons = ["❤️", "💛", "✨", "🐾", "❤️"];
                for (let i = 0; i < 6; i++) {
                    const span = document.createElement("span");
                    span.className = "leo-heart-particle";
                    span.textContent = icons[i % icons.length];
                    span.style.left = `${8 + Math.random() * 44}px`;
                    span.style.bottom = `${Math.random() * 14}px`;
                    span.style.setProperty("--hx", `${Math.round((Math.random() - 0.5) * 46)}px`);
                    span.style.animationDelay = `${i * 75}ms`;
                    heartsHost.appendChild(span);
                    setTimeout(() => span.remove(), 1500);
                }
            }
        });
    }

    // =========================================================================
    // 7B. İNTERAKTİF KALP EFEKTLERİ (DOKUNMA KALPLERİ & FİNAL PARLAYAN KALP)
    // =========================================================================
    function initTapHearts() {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const colors = ["#F5B041", "#FDE68A", "#F1948A", "#E57373", "#E74C3C"];

        document.addEventListener("pointerdown", (e) => {
            if (e.target && e.target.closest("input, textarea, .flip-card, .shooting-star, .heart-lightbox")) return;
            const count = 3 + (Math.random() > 0.5 ? 1 : 0); // 3-4 minik kalp parçacığı
            for (let i = 0; i < count; i++) {
                const heart = document.createElement("span");
                heart.className = "tap-heart";
                heart.textContent = "❤";
                const color = colors[Math.floor(Math.random() * colors.length)];
                const size = 12 + Math.random() * 10;
                const dx = Math.round((Math.random() - 0.5) * 62);
                const dy = Math.round(52 + Math.random() * 44);
                const rot = Math.round((Math.random() - 0.5) * 28);
                const dur = (1.05 + Math.random() * 0.45).toFixed(2);

                heart.style.left = `${e.clientX + (Math.random() - 0.5) * 14}px`;
                heart.style.top = `${e.clientY + (Math.random() - 0.5) * 10}px`;
                heart.style.color = color;
                heart.style.fontSize = `${size.toFixed(1)}px`;
                heart.style.textShadow = `0 0 10px ${color}`;
                heart.style.setProperty("--dx", `${dx}px`);
                heart.style.setProperty("--dy", `${dy}px`);
                heart.style.setProperty("--rot", `${rot}deg`);
                heart.style.setProperty("--dur", `${dur}s`);

                document.body.appendChild(heart);
                setTimeout(() => heart.remove(), Number(dur) * 1000 + 80);
            }
        });
    }

    function triggerHeartConfetti(originX, originY) {
        const canvas = document.getElementById("sparkle-canvas");
        if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const ctx = canvas.getContext("2d");
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const cx = typeof originX === "number" ? originX : canvas.width / 2;
        const cy = typeof originY === "number" ? originY : canvas.height / 2;
        const palette = ["#F5B041", "#FDE68A", "#F1948A", "#E74C3C", "#FADBD8"];
        const pieces = [];

        for (let i = 0; i < 64; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2.0 + Math.random() * 6.2;
            pieces.push({
                x: cx,
                y: cy,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 2.2,
                size: 5 + Math.random() * 8,
                rot: (Math.random() - 0.5) * 0.8,
                vRot: (Math.random() - 0.5) * 0.06,
                alpha: 1,
                decay: 0.011 + Math.random() * 0.009,
                color: palette[i % palette.length],
                isHeart: i % 3 !== 0
            });
        }

        function drawHeart(x, y, s, rot) {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rot);
            ctx.beginPath();
            ctx.moveTo(0, s * 0.35);
            ctx.bezierCurveTo(-s * 0.9, -s * 0.35, -s * 0.55, -s * 1.05, 0, -s * 0.45);
            ctx.bezierCurveTo(s * 0.55, -s * 1.05, s * 0.9, -s * 0.35, 0, s * 0.35);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let alive = false;
            for (let i = 0; i < pieces.length; i++) {
                const p = pieces[i];
                if (p.alpha <= 0) continue;
                alive = true;
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.07;
                p.vx *= 0.985;
                p.rot += p.vRot;
                p.alpha -= p.decay;

                ctx.save();
                ctx.globalAlpha = Math.max(0, p.alpha);
                ctx.fillStyle = p.color;
                ctx.shadowColor = p.color;
                ctx.shadowBlur = 10;
                if (p.isHeart) {
                    drawHeart(p.x, p.y, p.size, p.rot);
                } else {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size * 0.36, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.restore();
            }
            if (alive) {
                requestAnimationFrame(animate);
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }
        requestAnimationFrame(animate);
    }

    function initFinalHeartButton() {
        const btn = document.getElementById("final-heart-btn");
        const msg = document.getElementById("heart-finale-msg");
        const hint = document.getElementById("heart-finale-hint");
        if (!btn || !msg) return;

        btn.addEventListener("click", () => {
            const rect = btn.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;

            btn.classList.add("activated");
            if (hint) hint.textContent = "✨";
            msg.textContent = "Kalbim hep seninle atıyor, iyi ki varsın ❤️";
            msg.classList.add("show");
            triggerHeartConfetti(cx, cy);
        });
    }

    // =========================================================================
    // 8. ARKA PLAN MÜZİĞİ (./assets/music.mp3 + 3 SN YUMUŞAK FADE-IN)
    // =========================================================================
    function updateMusicButton() {
        const btn = document.getElementById("music-toggle-btn");
        const label = document.getElementById("music-label");
        if (!btn || !label) return;
        btn.classList.toggle("playing", music.playing);
        btn.setAttribute("aria-pressed", String(music.playing));
        label.textContent = music.playing ? "Müzik Kapat" : "Müzik Aç";
    }

    function cancelAudioFade() {
        if (music.fadeRafId) {
            cancelAnimationFrame(music.fadeRafId);
            music.fadeRafId = null;
        }
    }

    // Ses seviyesini yumuşakça hedef değere (fade-in veya ducking) taşır
    function rampAudioVolume(audio, targetVol, durationMs) {
        cancelAudioFade();
        const startVol = typeof audio.volume === "number" ? audio.volume : 0;
        const startTime = performance.now();

        function step(now) {
            if (!music.playing) {
                cancelAudioFade();
                return;
            }
            const progress = Math.min(1, (now - startTime) / durationMs);
            const eased = progress < 0.5
                ? 2 * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;
            const nextVol = startVol + (targetVol - startVol) * eased;
            try {
                audio.volume = Math.min(1, Math.max(0, nextVol));
            } catch (e) {}
            if (progress < 1) {
                music.fadeRafId = requestAnimationFrame(step);
            } else {
                try {
                    audio.volume = Math.min(1, Math.max(0, targetVol));
                } catch (e) {}
                music.fadeRafId = null;
            }
        }
        music.fadeRafId = requestAnimationFrame(step);
    }

    // Ses seviyesini 0'dan başlayarak 3 saniye içinde yumuşakça 0.25'e yükseltir
    function fadeInAudioElement(audio, targetVol, durationMs) {
        try {
            audio.volume = 0;
        } catch (e) {}
        rampAudioVolume(audio, targetVol, durationMs);
    }

    // Sesli not çalarken arka plan müziğini yumuşakça kıs (0.04) / bitince 0.25'e geri çıkar
    let bgPausedByVoiceNote = false;

    function duckBackgroundMusic(duck) {
        if (!music.playing) return;
        const bgAudio = document.getElementById("bg-music-audio");
        const duckVol = 0.04;

        if (music.mode === "mp3" && bgAudio) {
            if (duck) {
                // iOS Safari gibi audio.volume salt-okunur cihazlarda iki ses karışmasın diye geçici duraklat
                const beforeVol = bgAudio.volume;
                try {
                    bgAudio.volume = Math.max(0, Math.min(beforeVol, 0.2));
                } catch (e) {}
                const volumeControllable = Math.abs(bgAudio.volume - beforeVol) > 0.001 || beforeVol <= 0.21;

                if (volumeControllable) {
                    try {
                        bgAudio.volume = beforeVol;
                    } catch (e) {}
                    rampAudioVolume(bgAudio, duckVol, 520);
                } else if (!bgAudio.paused) {
                    bgPausedByVoiceNote = true;
                    bgAudio.pause();
                }
            } else {
                if (bgPausedByVoiceNote) {
                    bgPausedByVoiceNote = false;
                    bgAudio.play().catch(() => {});
                } else {
                    rampAudioVolume(bgAudio, music.targetVolume, 750);
                }
            }
        } else if (music.audioCtx && music.masterGain) {
            const t = music.audioCtx.currentTime;
            music.masterGain.gain.cancelScheduledValues(t);
            music.masterGain.gain.setValueAtTime(Math.max(0.0001, music.masterGain.gain.value), t);
            music.masterGain.gain.linearRampToValueAtTime(
                duck ? duckVol : music.targetVolume,
                t + (duck ? 0.52 : 0.75)
            );
        }
    }

    // Harici music.mp3 yoksa hata vermeden çalan yumuşak Web Audio müzik kutusu ambiyansı
    function playSynthNote(freq) {
        if (!music.audioCtx || music.audioCtx.state !== "running" || !music.masterGain) return;
        const now = music.audioCtx.currentTime;
        const osc = music.audioCtx.createOscillator();
        const overtone = music.audioCtx.createOscillator();
        const gain = music.audioCtx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        overtone.type = "triangle";
        overtone.frequency.setValueAtTime(freq * 2, now);

        const overtoneGain = music.audioCtx.createGain();
        overtoneGain.gain.setValueAtTime(0.08, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.16, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

        osc.connect(gain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(gain);
        gain.connect(music.masterGain);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + 2.5);
        overtone.stop(now + 2.5);
    }

    function startWinterMusicBox() {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!music.audioCtx) {
            music.audioCtx = new AudioCtx();
            music.masterGain = music.audioCtx.createGain();
            music.masterGain.gain.setValueAtTime(0.0001, music.audioCtx.currentTime);
            music.masterGain.connect(music.audioCtx.destination);
        }
        if (music.audioCtx.state === "suspended") {
            music.audioCtx.resume().catch(() => {});
        }
        // 3 saniyede 0 -> 0.25 yumuşak fade-in
        const t = music.audioCtx.currentTime;
        music.masterGain.gain.cancelScheduledValues(t);
        music.masterGain.gain.setValueAtTime(0.0001, t);
        music.masterGain.gain.linearRampToValueAtTime(music.targetVolume, t + music.fadeDurationMs / 1000);

        const melody = [
            261.63, 329.63, 392.0, 493.88,
            220.0, 261.63, 329.63, 392.0,
            174.61, 220.0, 261.63, 329.63,
            196.0, 246.94, 293.66, 329.63
        ];
        clearInterval(music.synthTimer);
        playSynthNote(melody[music.step % melody.length]);
        music.step++;
        music.synthTimer = setInterval(() => {
            if (!music.playing || document.hidden) return;
            playSynthNote(melody[music.step % melody.length]);
            music.step++;
        }, 720);
    }

    function stopWinterMusicBox() {
        clearInterval(music.synthTimer);
        music.synthTimer = null;
    }

    function setMusicUnlockPrompt(visible) {
        const btn = document.getElementById("music-toggle-btn");
        const prompt = document.getElementById("music-unlock-prompt");
        music.autoplayBlocked = Boolean(visible);
        if (btn) btn.classList.toggle("needs-unlock", Boolean(visible));
        if (prompt) {
            prompt.classList.toggle("show", Boolean(visible));
            prompt.setAttribute("aria-hidden", String(!visible));
        }
    }

    function startMusic() {
        if (music.playing || music.starting) return;
        const audio = document.getElementById("bg-music-audio");
        music.userStopped = false;

        if (audio && music.mode === "mp3") {
            music.starting = true;
            try {
                audio.volume = 0;
            } catch (e) {}

            // Doğrudan kullanıcı tıklama olayı içinde senkron play() çağrısı
            const playPromise = audio.play();
            if (playPromise && typeof playPromise.then === "function") {
                playPromise
                    .then(() => {
                        music.starting = false;
                        if (music.userStopped) {
                            try { audio.pause(); } catch (e) {}
                            return;
                        }
                        music.playing = true;
                        setMusicUnlockPrompt(false);
                        updateMusicButton();
                        fadeInAudioElement(audio, music.targetVolume, music.fadeDurationMs);
                    })
                    .catch((err) => {
                        music.starting = false;
                        music.playing = false;
                        const isBlocked = !err || err.name === "NotAllowedError" || err.name === "AbortError";
                        if (isBlocked) {
                            // Tarayıcı otomatik oynatmayı engelledi: MP3 modunu koru ve "Müziği Başlat 🎵" uyarısını göster
                            updateMusicButton();
                            setMusicUnlockPrompt(true);
                        } else {
                            // MP3 dosyası oynatılamadıysa Web Audio kış müzik kutusuna geç
                            music.mode = "synth";
                            music.playing = true;
                            setMusicUnlockPrompt(false);
                            updateMusicButton();
                            startWinterMusicBox();
                        }
                    });
            } else {
                music.starting = false;
                music.playing = true;
                setMusicUnlockPrompt(false);
                updateMusicButton();
                fadeInAudioElement(audio, music.targetVolume, music.fadeDurationMs);
            }
        } else {
            music.playing = true;
            setMusicUnlockPrompt(false);
            updateMusicButton();
            startWinterMusicBox();
        }
    }

    function stopMusic() {
        music.playing = false;
        music.starting = false;
        music.userStopped = true;
        bgPausedByVoiceNote = false;
        cancelAudioFade();
        setMusicUnlockPrompt(false);
        const audio = document.getElementById("bg-music-audio");
        if (audio) {
            try {
                audio.pause();
                audio.volume = 0;
            } catch (e) {}
        }
        stopWinterMusicBox();
        updateMusicButton();
    }

    function initMusicToggle() {
        const btn = document.getElementById("music-toggle-btn");
        const promptBtn = document.getElementById("music-unlock-prompt");
        const audio = document.getElementById("bg-music-audio");

        if (audio) {
            audio.addEventListener("error", () => {
                // Yalnızca tüm <source> kaynakları başarısız olursa synth yedeğine düş
                if (audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
                    music.mode = "synth";
                }
            });
        }

        if (btn) {
            btn.addEventListener("click", () => {
                if (music.playing) stopMusic();
                else startMusic();
            });
        }

        if (promptBtn) {
            promptBtn.addEventListener("click", () => {
                setMusicUnlockPrompt(false);
                startMusic();
            });
        }
    }

    // =========================================================================
    // 9. GECE GÖKYÜZÜNDE KAYAN YILDIZ & DİLEK BİLDİRİMİ (TOAST)
    // =========================================================================
    let wishToastTimer = null;

    function showWishToast(message) {
        const toast = document.getElementById("wish-toast");
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(wishToastTimer);
        wishToastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }

    function spawnStarCatchSparkles(cx, cy) {
        const glyphs = ["✨", "✦", "★", "💛"];
        for (let i = 0; i < 8; i++) {
            const sp = document.createElement("span");
            sp.className = "shooting-star-spark";
            sp.textContent = glyphs[i % glyphs.length];
            const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.35;
            const dist = 28 + Math.random() * 34;
            sp.style.left = `${cx}px`;
            sp.style.top = `${cy}px`;
            sp.style.setProperty("--sx", `${Math.round(Math.cos(angle) * dist)}px`);
            sp.style.setProperty("--sy", `${Math.round(Math.sin(angle) * dist)}px`);
            document.body.appendChild(sp);
            setTimeout(() => sp.remove(), 900);
        }
    }

    function initShootingStar() {
        const layer = document.getElementById("shooting-star-layer");
        if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let nextTimer = null;
        let activeStar = null;

        function scheduleNext() {
            clearTimeout(nextTimer);
            // Her 12-18 saniyede bir yeni kayan yıldız
            const delay = 12000 + Math.random() * 6000;
            nextTimer = setTimeout(launchStar, delay);
        }

        function launchStar() {
            if (document.hidden || activeStar) {
                scheduleNext();
                return;
            }

            const w = window.innerWidth;
            const h = window.innerHeight;
            const leftToRight = Math.random() > 0.35;

            const startX = leftToRight ? (w * (0.06 + Math.random() * 0.32)) : (w * (0.62 + Math.random() * 0.32));
            const startY = h * (0.06 + Math.random() * 0.14);
            const travelX = (leftToRight ? 1 : -1) * Math.min(w * 0.62, 560);
            const travelY = h * (0.20 + Math.random() * 0.14);

            const angleDeg = (Math.atan2(travelY, travelX) * 180) / Math.PI;
            const duration = 2900 + Math.random() * 600; // Yakalanabilir zarif süzülüş (~3 sn)

            const starBtn = document.createElement("button");
            starBtn.type = "button";
            starBtn.className = "shooting-star";
            starBtn.setAttribute("aria-label", "Kayan yıldızı yakala ve dilek tut");
            starBtn.innerHTML = `<span class="shooting-star-tail"></span><span class="shooting-star-head"></span>`;

            layer.appendChild(starBtn);
            activeStar = starBtn;

            let caught = false;
            let rafId = null;
            const startTime = performance.now();

            function cleanup() {
                if (rafId) cancelAnimationFrame(rafId);
                if (starBtn.parentNode) starBtn.remove();
                if (activeStar === starBtn) activeStar = null;
                scheduleNext();
            }

            function handleCatch(e) {
                if (caught) return;
                caught = true;
                e.stopPropagation();
                const rect = starBtn.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                spawnStarCatchSparkles(cx, cy);
                showWishToast("Bir dilek tut sevgilim, gerçekleştirmek benden ✨");
                cleanup();
            }

            starBtn.addEventListener("pointerdown", handleCatch);
            starBtn.addEventListener("click", handleCatch);

            function animate(now) {
                if (caught) return;
                const progress = (now - startTime) / duration;
                if (progress >= 1) {
                    cleanup();
                    return;
                }

                // Hafif yumuşak akış ve giriş/çıkış opaklığı
                const eased = 1 - Math.pow(1 - progress, 1.35);
                const x = startX + travelX * eased;
                const y = startY + travelY * eased;

                let opacity = 1;
                if (progress < 0.14) opacity = progress / 0.14;
                else if (progress > 0.78) opacity = (1 - progress) / 0.22;

                starBtn.style.opacity = opacity.toFixed(3);
                starBtn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${angleDeg.toFixed(1)}deg)`;

                rafId = requestAnimationFrame(animate);
            }

            rafId = requestAnimationFrame(animate);
        }

        // İlk yıldızı 12-18 sn aralığında planla
        scheduleNext();
    }

    // =========================================================================
    // 11. ZARİF ALTIN OKUMA İLERLEME ÇUBUĞU (SCROLL PROGRESS BAR)
    // =========================================================================
    function initScrollProgress() {
        const bar = document.getElementById("scroll-progress-bar");
        if (!bar) return;

        let ticking = false;
        function update() {
            ticking = false;
            const docEl = document.documentElement;
            const maxScroll = Math.max(0, docEl.scrollHeight - window.innerHeight);
            const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
            bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }

        function onScroll() {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        }

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        update();
    }

    // =========================================================================
    // 12. İNTERAKTİF FOTOĞRAF KALBİ (7x6 SÜZÜLEN POLAROİD KALP) & LIGHTBOX
    // =========================================================================
    function buildKalpPhotoCandidates(num) {
        // Gerçek dosya konumu: 28aralik/assets/kalp/1.jpg .. 12.jpg
        // Önce 28aralik/index.html ile aynı dizindeki relative yol (assets/kalp/1.jpg),
        // ardından Netlify kök-göreli (/28aralik/assets/kalp/1.jpg) ve olası uzantı/klasör yedekleri denenir.
        const list = [
            `assets/kalp/${num}.jpg`,
            `/28aralik/assets/kalp/${num}.jpg`,
            `./assets/kalp/${num}.jpg`,
            `assets/kalp/${num}.jpeg`,
            `/28aralik/assets/kalp/${num}.jpeg`,
            `assets/kalp/${num}.JPG`,
            `/28aralik/assets/kalp/${num}.JPG`,
            `assets/kalp/${num}.png`,
            `/28aralik/assets/kalp/${num}.png`,
            `assets/kalp/${num}.webp`,
            `/28aralik/assets/kalp/${num}.webp`,
            `/assets/kalp/${num}.jpg`,
            `/public/assets/kalp/${num}.jpg`,
            `kalp/${num}.jpg`,
            `/28aralik/kalp/${num}.jpg`
        ];
        return list.filter((item, idx) => list.indexOf(item) === idx);
    }

    function createHeartFallbackHtml() {
        return `
            <span class="heart-tile-fallback" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                    <path d="M12 20.6l-1.35-1.23C5.8 14.95 2.6 12.05 2.6 8.5 2.6 5.6 4.88 3.4 7.75 3.4c1.62 0 3.18.76 4.25 1.96 1.07-1.2 2.63-1.96 4.25-1.96 2.87 0 5.15 2.2 5.15 5.1 0 3.55-3.2 6.45-8.05 10.87L12 20.6z"/>
                </svg>
            </span>
        `;
    }

    function initPhotoHeartMosaic() {
        const grid = document.getElementById("photo-heart-grid");
        const lightbox = document.getElementById("heart-lightbox");
        const lbImg = document.getElementById("lightbox-img");
        const lbCaption = document.getElementById("lightbox-caption");
        const lbClose = document.getElementById("lightbox-close");
        const lbPrev = document.getElementById("lightbox-prev");
        const lbNext = document.getElementById("lightbox-next");
        if (!grid) return;

        // 7 sütun x 6 satır akıcı 27 karelik kalp silueti
        // (photoNum: 1..12 arası, hiçbir yatay/dikey komşu tekrar etmez)
        const HEART_MATRIX = [
            // Satır 1 (Üst iki yuvarlak lob)
            { col: 2, row: 1, photoNum: 1, edge: "heart-edge-tl", tilt: -1.4 },
            { col: 3, row: 1, photoNum: 2, edge: "heart-edge-tr", tilt: 1.1 },
            { col: 5, row: 1, photoNum: 3, edge: "heart-edge-tl", tilt: -1.1 },
            { col: 6, row: 1, photoNum: 4, edge: "heart-edge-tr", tilt: 1.4 },
            // Satır 2 (En geniş üst omuz)
            { col: 1, row: 2, photoNum: 5, edge: "heart-edge-tl", tilt: -1.6 },
            { col: 2, row: 2, photoNum: 6, edge: "", tilt: 0.8 },
            { col: 3, row: 2, photoNum: 7, edge: "", tilt: -0.9 },
            { col: 4, row: 2, photoNum: 8, edge: "", tilt: 0.6 },
            { col: 5, row: 2, photoNum: 9, edge: "", tilt: -0.8 },
            { col: 6, row: 2, photoNum: 10, edge: "", tilt: 1.0 },
            { col: 7, row: 2, photoNum: 11, edge: "heart-edge-tr", tilt: 1.6 },
            // Satır 3 (Dolu gövde)
            { col: 1, row: 3, photoNum: 12, edge: "heart-edge-bl", tilt: 1.2 },
            { col: 2, row: 3, photoNum: 3, edge: "", tilt: -1.0 },
            { col: 3, row: 3, photoNum: 4, edge: "", tilt: 0.9 },
            { col: 4, row: 3, photoNum: 11, edge: "", tilt: -0.5 },
            { col: 5, row: 3, photoNum: 5, edge: "", tilt: 0.9 },
            { col: 6, row: 3, photoNum: 6, edge: "", tilt: -1.1 },
            { col: 7, row: 3, photoNum: 1, edge: "heart-edge-br", tilt: -1.3 },
            // Satır 4 (Zarif daralma)
            { col: 2, row: 4, photoNum: 8, edge: "heart-edge-bl", tilt: -1.2 },
            { col: 3, row: 4, photoNum: 9, edge: "", tilt: 0.8 },
            { col: 4, row: 4, photoNum: 2, edge: "", tilt: -0.7 },
            { col: 5, row: 4, photoNum: 10, edge: "", tilt: 0.9 },
            { col: 6, row: 4, photoNum: 7, edge: "heart-edge-br", tilt: 1.3 },
            // Satır 5 (Alt daralma)
            { col: 3, row: 5, photoNum: 12, edge: "heart-edge-bl", tilt: -1.1 },
            { col: 4, row: 5, photoNum: 4, edge: "", tilt: 0.5 },
            { col: 5, row: 5, photoNum: 1, edge: "heart-edge-br", tilt: 1.1 },
            // Satır 6 (Kalp ucu)
            { col: 4, row: 6, photoNum: 8, edge: "heart-edge-tip", tilt: 0 }
        ];

        // Lightbox için 12 benzersiz fotoğrafın çözümlenen URL listesi
        const resolvedPhotos = [];
        for (let n = 1; n <= 12; n++) {
            resolvedPhotos.push({
                num: n,
                candidates: buildKalpPhotoCandidates(n),
                activeSrc: buildKalpPhotoCandidates(n)[0],
                loaded: false
            });
        }

        grid.innerHTML = "";
        HEART_MATRIX.forEach((cell) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `heart-photo-tile ${cell.edge}`.trim();
            btn.style.gridColumn = String(cell.col);
            btn.style.gridRow = String(cell.row);
            btn.style.setProperty("--tile-tilt", `${cell.tilt}deg`);
            btn.setAttribute("data-photo-idx", String(cell.photoNum - 1));
            btn.setAttribute("role", "listitem");
            btn.setAttribute("aria-label", `Bizden kare ${cell.photoNum} büyüt`);

            const img = document.createElement("img");
            img.alt = `Bizden kare ${cell.photoNum}`;
            img.decoding = "async";

            const photoEntry = resolvedPhotos[cell.photoNum - 1];
            const candidates = photoEntry.candidates;
            let candIdx = 0;

            img.addEventListener("load", () => {
                photoEntry.activeSrc = img.currentSrc || img.src;
                photoEntry.loaded = true;
            });

            img.addEventListener("error", () => {
                candIdx++;
                if (candIdx < candidates.length) {
                    img.src = candidates[candIdx];
                    return;
                }
                // Hiçbir yol yüklenemezse kırık resim ikonu yerine zarif gece mavisi-altın kalp placeholder
                img.remove();
                btn.innerHTML = createHeartFallbackHtml();
            });

            btn.appendChild(img);
            grid.appendChild(btn);
            img.src = candidates[0];
        });

        // Lightbox kontrolü (kırık görsel önleyici onerror + yedek kartlı)
        if (!lightbox || !lbImg) return;
        const lbFallback = document.getElementById("lightbox-fallback");
        const lbFallbackText = document.getElementById("lightbox-fallback-text");
        let currentIdx = 0;
        let lbCandIdx = 0;
        let lbCurrentCandidates = [];
        let touchStartX = 0;

        lbImg.addEventListener("load", () => {
            lbImg.classList.remove("hidden");
            if (lbFallback) {
                lbFallback.classList.add("hidden");
                lbFallback.setAttribute("aria-hidden", "true");
            }
            const entry = resolvedPhotos[currentIdx];
            if (entry) {
                entry.activeSrc = lbImg.currentSrc || lbImg.src;
                entry.loaded = true;
            }
        });

        lbImg.addEventListener("error", () => {
            lbCandIdx++;
            if (lbCandIdx < lbCurrentCandidates.length) {
                lbImg.src = lbCurrentCandidates[lbCandIdx];
                return;
            }
            // Hiçbir yol yüklenemediyse kırık ikon yerine zarif gece mavisi-altın kart göster
            lbImg.classList.add("hidden");
            if (lbFallback) {
                lbFallback.classList.remove("hidden");
                lbFallback.setAttribute("aria-hidden", "false");
            }
            const entry = resolvedPhotos[currentIdx];
            if (lbFallbackText && entry) {
                lbFallbackText.textContent = `28aralik/assets/kalp/${entry.num}.jpg henüz sunucuda bulunamadı`;
            }
        });

        function renderLightbox() {
            const total = resolvedPhotos.length;
            currentIdx = ((currentIdx % total) + total) % total;
            const entry = resolvedPhotos[currentIdx];

            // Önce doğrulanmış çalışan yolu dene, yoksa tüm aday listesini sırayla dene
            lbCurrentCandidates = entry.loaded
                ? [entry.activeSrc, ...entry.candidates.filter((c) => c !== entry.activeSrc)]
                : entry.candidates.slice();
            lbCandIdx = 0;

            lbImg.classList.remove("hidden");
            if (lbFallback) {
                lbFallback.classList.add("hidden");
                lbFallback.setAttribute("aria-hidden", "true");
            }
            lbImg.alt = `Bizden kare ${entry.num} / ${total}`;
            if (lbCaption) {
                lbCaption.textContent = `Kare ${entry.num} / ${total} · 365 Günün Özeti`;
            }
            lbImg.src = lbCurrentCandidates[0];
        }

        function openLightbox(idx) {
            currentIdx = idx;
            renderLightbox();
            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
            document.body.classList.add("locked-scroll");
        }

        function closeLightbox() {
            if (!lightbox.classList.contains("open")) return;
            lightbox.classList.remove("open");
            lightbox.setAttribute("aria-hidden", "true");
            if (isUnlocked) {
                document.body.classList.remove("locked-scroll");
            }
        }

        grid.querySelectorAll(".heart-photo-tile").forEach((tile) => {
            tile.addEventListener("click", () => {
                const idx = parseInt(tile.getAttribute("data-photo-idx") || "0", 10);
                openLightbox(idx);
            });
        });

        lbClose?.addEventListener("click", closeLightbox);
        lbPrev?.addEventListener("click", (e) => {
            e.stopPropagation();
            currentIdx--;
            renderLightbox();
        });
        lbNext?.addEventListener("click", (e) => {
            e.stopPropagation();
            currentIdx++;
            renderLightbox();
        });

        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener("keydown", (e) => {
            if (!lightbox.classList.contains("open")) return;
            if (e.key === "Escape") closeLightbox();
            else if (e.key === "ArrowLeft") {
                currentIdx--;
                renderLightbox();
            } else if (e.key === "ArrowRight") {
                currentIdx++;
                renderLightbox();
            }
        });

        // Mobil yatay kaydırma (swipe) desteği
        lightbox.addEventListener(
            "touchstart",
            (e) => {
                if (e.touches && e.touches.length === 1) {
                    touchStartX = e.touches[0].clientX;
                }
            },
            { passive: true }
        );

        lightbox.addEventListener(
            "touchend",
            (e) => {
                if (!e.changedTouches || !e.changedTouches.length) return;
                const deltaX = e.changedTouches[0].clientX - touchStartX;
                if (Math.abs(deltaX) > 45) {
                    currentIdx += deltaX < 0 ? 1 : -1;
                    renderLightbox();
                }
            },
            { passive: true }
        );
    }

    // =========================================================================
    // 13. 2. YIL ZAMAN KAPSÜLÜ (PNG HATIRA KARTI OLUŞTURUCU & KOPYALAMA)
    // =========================================================================
    function wrapCanvasLines(ctx, text, maxWidth) {
        const paragraphs = String(text || "").split(/\r?\n/);
        const lines = [];
        paragraphs.forEach((para) => {
            const trimmed = para.trim();
            if (!trimmed) {
                lines.push("");
                return;
            }
            const words = trimmed.split(/\s+/);
            let current = "";
            for (let i = 0; i < words.length; i++) {
                const candidate = current ? `${current} ${words[i]}` : words[i];
                if (ctx.measureText(candidate).width <= maxWidth) {
                    current = candidate;
                } else {
                    if (current) lines.push(current);
                    current = words[i];
                }
            }
            if (current) lines.push(current);
        });
        return lines;
    }

    function generateTimeCapsulePng(noteText) {
        const canvas = document.createElement("canvas");
        const W = 1080;
        const H = 1350;
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext("2d");

        // Koyu gece mavisi arka plan gradyanı
        const bg = ctx.createLinearGradient(0, 0, W, H);
        bg.addColorStop(0, "#0A0F20");
        bg.addColorStop(0.5, "#121B36");
        bg.addColorStop(1, "#0B1021");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // Yumuşak üst altın ay ışığı halosu
        const glow = ctx.createRadialGradient(W * 0.5, H * 0.22, 20, W * 0.5, H * 0.22, 520);
        glow.addColorStop(0, "rgba(245, 176, 65, 0.14)");
        glow.addColorStop(1, "rgba(245, 176, 65, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H);

        // Minimal yıldız noktaları
        const stars = [
            [140, 180, 1.8], [260, 140, 1.3], [880, 195, 2.0], [940, 310, 1.4],
            [175, 1140, 1.6], [890, 1120, 1.8], [760, 150, 1.2], [320, 1190, 1.3]
        ];
        ctx.fillStyle = "rgba(253, 230, 138, 0.45)";
        stars.forEach(([sx, sy, sr]) => {
            ctx.beginPath();
            ctx.arc(sx, sy, sr, 0, Math.PI * 2);
            ctx.fill();
        });

        // Çift ince altın editoryal çerçeve
        ctx.strokeStyle = "rgba(245, 176, 65, 0.52)";
        ctx.lineWidth = 2;
        ctx.strokeRect(64, 64, W - 128, H - 128);

        ctx.strokeStyle = "rgba(253, 230, 138, 0.22)";
        ctx.lineWidth = 1;
        ctx.strokeRect(82, 82, W - 164, H - 164);

        // Zarif köşe elmasları
        const corners = [[64, 64], [W - 64, 64], [64, H - 64], [W - 64, H - 64]];
        ctx.fillStyle = "#F5B041";
        corners.forEach(([cx, cy]) => {
            ctx.beginPath();
            ctx.moveTo(cx, cy - 6);
            ctx.lineTo(cx + 6, cy);
            ctx.lineTo(cx, cy + 6);
            ctx.lineTo(cx - 6, cy);
            ctx.closePath();
            ctx.fill();
        });

        // Üst etiket ve tarih
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(253, 230, 138, 0.78)";
        ctx.font = '600 22px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.fillText("2 .   Y I L   Z A M A N   K A P S Ü L Ü", W / 2, 188);

        ctx.fillStyle = "#FDF6E3";
        ctx.font = '600 54px "Cormorant Garamond", Georgia, serif';
        ctx.fillText("28 Aralık 2027'ye Not", W / 2, 266);

        ctx.fillStyle = "#F5B041";
        ctx.font = '500 24px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.fillText("28.12.2026  →  28.12.2027", W / 2, 322);

        // İnce altın ayırıcı çizgi
        ctx.strokeStyle = "rgba(245, 176, 65, 0.4)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(W / 2 - 190, 368);
        ctx.lineTo(W / 2 - 22, 368);
        ctx.moveTo(W / 2 + 22, 368);
        ctx.lineTo(W / 2 + 190, 368);
        ctx.stroke();

        ctx.fillStyle = "#FDE68A";
        ctx.font = '24px Georgia, serif';
        ctx.fillText("✦", W / 2, 376);

        // Not kutusu içi metin (dinamik satır kaydırma)
        const fontSize = noteText.length > 220 ? 34 : 40;
        const lineHeight = Math.round(fontSize * 1.56);
        ctx.fillStyle = "#FDF6E3";
        ctx.font = `italic 500 ${fontSize}px "Cormorant Garamond", Georgia, serif`;

        const lines = wrapCanvasLines(ctx, `"${noteText}"`, W - 260).slice(0, 12);
        const totalTextHeight = lines.length * lineHeight;
        const centerY = 710;
        let y = centerY - totalTextHeight / 2 + fontSize * 0.4;

        lines.forEach((line) => {
            ctx.fillText(line, W / 2, y);
            y += lineHeight;
        });

        // Alt ayırıcı & mühür bilgisi
        ctx.strokeStyle = "rgba(245, 176, 65, 0.28)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(W / 2 - 140, 1098);
        ctx.lineTo(W / 2 + 140, 1098);
        ctx.stroke();

        ctx.fillStyle = "#FDE68A";
        ctx.font = '600 32px "Cormorant Garamond", Georgia, serif';
        ctx.fillText("Taha & Nehir", W / 2, 1154);

        ctx.fillStyle = "rgba(253, 246, 227, 0.62)";
        ctx.font = '500 20px "Plus Jakarta Sans", Arial, sans-serif';
        ctx.fillText("MÜHÜR TARİHİ: 28.12.2026  •  1. YIL DÖNÜMÜ HATIRASI", W / 2, 1204);

        return canvas;
    }

    function initTimeCapsule() {
        const input = document.getElementById("capsule-note-input");
        const countEl = document.getElementById("capsule-char-count");
        const downloadBtn = document.getElementById("btn-capsule-download");
        const copyBtn = document.getElementById("btn-capsule-copy");
        const statusEl = document.getElementById("capsule-status");
        if (!input) return;

        const STORAGE_KEY = "taha_nehir_capsule_2027";
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) input.value = saved;
        } catch (e) {}

        function updateCount() {
            if (countEl) countEl.textContent = `${input.value.length} / 360`;
        }
        updateCount();

        input.addEventListener("input", () => {
            updateCount();
            try {
                localStorage.setItem(STORAGE_KEY, input.value);
            } catch (e) {}
        });

        downloadBtn?.addEventListener("click", () => {
            const note = input.value.trim();
            if (!note) {
                if (statusEl) statusEl.textContent = "Mühürlemeden önce 2027 için kısa bir not yaz sevgilim.";
                input.focus();
                return;
            }

            const canvas = generateTimeCapsulePng(note);
            const filename = "28-aralik-2027-zaman-kapsulu.png";

            function triggerLink(url, revoke) {
                const a = document.createElement("a");
                a.href = url;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                a.remove();
                if (revoke) setTimeout(() => URL.revokeObjectURL(url), 2500);
            }

            if (canvas.toBlob) {
                canvas.toBlob((blob) => {
                    if (blob) {
                        const url = URL.createObjectURL(blob);
                        triggerLink(url, true);
                    } else {
                        triggerLink(canvas.toDataURL("image/png"), false);
                    }
                    if (statusEl) statusEl.textContent = "Kapsül 28.12.2026 tarihiyle mühürlendi ve PNG olarak indirildi ✨";
                }, "image/png");
            } else {
                triggerLink(canvas.toDataURL("image/png"), false);
                if (statusEl) statusEl.textContent = "Kapsül 28.12.2026 tarihiyle mühürlendi ve PNG olarak indirildi ✨";
            }
        });

        copyBtn?.addEventListener("click", async () => {
            const note = input.value.trim();
            if (!note) {
                if (statusEl) statusEl.textContent = "Kopyalamak için önce kısa bir not yaz sevgilim.";
                input.focus();
                return;
            }
            const formatted = `28 Aralık 2027'ye Not (Mühür: 28.12.2026)\n\n"${note}"\n\n— Taha & Nehir`;
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(formatted);
                } else {
                    const tmp = document.createElement("textarea");
                    tmp.value = formatted;
                    document.body.appendChild(tmp);
                    tmp.select();
                    document.execCommand("copy");
                    tmp.remove();
                }
                if (statusEl) statusEl.textContent = "Notun tarihle birlikte panoya kopyalandı ✓";
            } catch (e) {
                if (statusEl) statusEl.textContent = "Kopyalama izni verilemedi, notu seçerek kopyalayabilirsin.";
            }
        });
    }

    // =========================================================================
    // 14. KİŞİSEL SESLİ NOT OYNATICISI (AKILLI MÜZİK KISMA & DALGA FORMU)
    // =========================================================================
    function formatVoiceTime(seconds) {
        if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${String(secs).padStart(2, "0")}`;
    }

    function initVoiceNotePlayer() {
        const card = document.getElementById("voice-note-card");
        const playBtn = document.getElementById("voice-play-btn");
        const waveform = document.getElementById("voice-waveform");
        const curTimeEl = document.getElementById("voice-time-current");
        const totTimeEl = document.getElementById("voice-time-total");
        const subEl = document.getElementById("voice-note-sub");
        const statusEl = document.getElementById("voice-note-status");
        const audio = document.getElementById("voice-note-audio");
        if (!card || !playBtn || !waveform || !audio) return;

        // 28 adet ince altın ses dalgası çubuğu (organik ses dalgası profili)
        const heights = [
            28, 42, 62, 46, 78, 54, 90, 68, 44, 82,
            96, 64, 48, 86, 72, 56, 92, 60, 42, 76,
            88, 52, 66, 44, 74, 50, 38, 28
        ];
        waveform.innerHTML = heights
            .map(
                (h, i) =>
                    `<span class="voice-bar" style="--bar-h:${h}%;--bar-delay:${((i % 7) * 0.14).toFixed(2)}s"></span>`
            )
            .join("");
        const bars = Array.from(waveform.querySelectorAll(".voice-bar"));

        // Netlify + yerel dosya uyumlu ses yolu adayları (.mp3 ve .m4a)
        const candidates = [
            "assets/sesli-not.mp3",
            "/28aralik/assets/sesli-not.mp3",
            "assets/sesli-not.m4a",
            "/28aralik/assets/sesli-not.m4a",
            "/public/assets/sesli-not.mp3",
            "/public/assets/sesli-not.m4a",
            "/assets/sesli-not.mp3",
            "/assets/sesli-not.m4a"
        ];
        let candIdx = 0;
        let sourceReady = false;
        let allFailed = false;
        let pendingPlay = false;

        function setPlayingUi(playing) {
            card.classList.toggle("is-playing", playing);
            playBtn.setAttribute("aria-pressed", String(playing));
            playBtn.setAttribute("aria-label", playing ? "Sesli notu duraklat" : "Sesli notu oynat");
            if (subEl) {
                subEl.textContent = playing ? "Dinleniyor..." : "Dinlemek için dokun";
            }
        }

        function updateProgressUi() {
            const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
            const cur = audio.currentTime || 0;
            const ratio = dur > 0 ? Math.min(1, Math.max(0, cur / dur)) : 0;

            if (curTimeEl) curTimeEl.textContent = formatVoiceTime(cur);
            if (totTimeEl && dur > 0) totTimeEl.textContent = formatVoiceTime(dur);
            waveform.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));

            const activeCount = Math.round(ratio * bars.length);
            bars.forEach((bar, idx) => {
                bar.classList.toggle("played", idx < activeCount);
            });
        }

        function tryNextCandidate() {
            candIdx++;
            if (candIdx < candidates.length) {
                audio.src = candidates[candIdx];
                audio.load();
                return;
            }
            const wasTryingToPlay = pendingPlay;
            allFailed = true;
            pendingPlay = false;
            setPlayingUi(false);
            duckBackgroundMusic(false);
            if (statusEl && wasTryingToPlay) {
                statusEl.textContent = "Sesli not dosyası henüz yüklenmemiş (28aralik/assets/sesli-not.mp3 veya .m4a).";
            }
        }

        audio.addEventListener("loadedmetadata", () => {
            sourceReady = true;
            allFailed = false;
            if (statusEl) statusEl.textContent = "";
            if (totTimeEl && Number.isFinite(audio.duration)) {
                totTimeEl.textContent = formatVoiceTime(audio.duration);
            }
            if (pendingPlay) {
                pendingPlay = false;
                startVoicePlayback();
            }
        });

        audio.addEventListener("error", () => {
            if (!sourceReady) {
                tryNextCandidate();
            }
        });

        audio.addEventListener("timeupdate", updateProgressUi);

        audio.addEventListener("ended", () => {
            setPlayingUi(false);
            if (subEl) subEl.textContent = "Tekrar dinlemek için dokun";
            duckBackgroundMusic(false);
        });

        audio.addEventListener("pause", () => {
            if (!audio.ended) {
                setPlayingUi(false);
                duckBackgroundMusic(false);
            }
        });

        function startVoicePlayback() {
            if (statusEl) statusEl.textContent = "";
            duckBackgroundMusic(true);
            const p = audio.play();
            if (p && typeof p.then === "function") {
                p.then(() => {
                    setPlayingUi(true);
                }).catch(() => {
                    if (!sourceReady && !allFailed) {
                        pendingPlay = true;
                        tryNextCandidate();
                    } else {
                        setPlayingUi(false);
                        duckBackgroundMusic(false);
                    }
                });
            } else {
                setPlayingUi(true);
            }
        }

        playBtn.addEventListener("click", () => {
            if (!audio.paused && !audio.ended) {
                audio.pause();
                return;
            }
            if (allFailed) {
                candIdx = 0;
                allFailed = false;
                pendingPlay = true;
                audio.src = candidates[0];
                audio.load();
                return;
            }
            if (audio.ended) {
                audio.currentTime = 0;
            }
            startVoicePlayback();
        });

        // Dalga formu üzerine tıklayarak ses içinde ileri/geri sarma
        function seekByClientX(clientX) {
            if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
            const rect = waveform.getBoundingClientRect();
            const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
            audio.currentTime = ratio * audio.duration;
            updateProgressUi();
        }

        waveform.addEventListener("click", (e) => seekByClientX(e.clientX));
        waveform.addEventListener("keydown", (e) => {
            if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
            if (e.key === "ArrowRight") {
                audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
                updateProgressUi();
            } else if (e.key === "ArrowLeft") {
                audio.currentTime = Math.max(0, audio.currentTime - 5);
                updateProgressUi();
            }
        });

        // İlk adayı yükle (dosya mevcutsa toplam süre hemen görünür)
        audio.src = candidates[0];
    }

    // =========================================================================
    // 15. SANAL SARILMA BUTONU (HAPTIC KALP ATIŞI & ALTIN VIGNETTE HALESİ)
    // =========================================================================
    function initVirtualHug() {
        const btn = document.getElementById("virtual-hug-btn");
        const msg = document.getElementById("virtual-hug-msg");
        const overlay = document.getElementById("hug-vignette-overlay");
        if (!btn) return;

        const HEARTBEAT_PATTERN = [70, 90, 120, 450, 70, 90, 120, 450, 70, 90, 120];
        let hugTimer = null;

        btn.addEventListener("click", () => {
            // 1) Destekleyen cihazlarda kalp atışı titreşim paterni
            try {
                if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
                    navigator.vibrate(HEARTBEAT_PATTERN);
                }
            } catch (e) {}

            // 2) Ekran kenarlarından 3 kez nefes alan altın/amber ışık halesi (her basışta yeniden tetiklenir)
            if (overlay) {
                overlay.classList.remove("active");
                void overlay.offsetWidth;
                overlay.classList.add("active");
            }

            // 3) Buton yumuşak parıltı ve alt mesaj
            btn.classList.add("hugging");
            clearTimeout(hugTimer);
            hugTimer = setTimeout(() => {
                btn.classList.remove("hugging");
            }, 2200);

            if (msg) {
                msg.textContent = "Sıkıca sarıldım sevgilim... 🤍";
                msg.classList.remove("show");
                void msg.offsetWidth;
                msg.classList.add("show");
            }
        });
    }

    // =========================================================================
    // BAŞLATMA
    // =========================================================================
    function init() {
        initSnowfall();
        initScrollProgress();
        renderComicPanels();
        renderMemoryCards();
        initPhotoHeartMosaic();
        initTimeCapsule();
        initVoiceNotePlayer();
        initVirtualHug();
        initVaultForm();
        initLetterControls();
        initLeoCompanion();
        initTapHearts();
        initFinalHeartButton();
        initMusicToggle();
        initShootingStar();

        // İlk canlı birliktelik sayacı
        updateTimers();
        setInterval(updateTimers, 1000);

        if (BYPASS_LOCK) {
            openVault(true);
        } else {
            document.body.classList.add("locked-scroll");
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
