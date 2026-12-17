/**
 * J.A.R.V.I.S. Core Blue — Modüler Proje Veri Tabanı
 * --------------------------------------------------
 * Yeni projeleri (ör. gömülü sistem, AUV, PCB veya AI projeleri)
 * kolayca eklemek için bu diziye yeni bir nesne eklemeniz yeterlidir.
 *
 * Kategori değerleri (category): 'ai' | 'embedded' | 'web'
 * Durum değerleri (status): 'active' | 'live' | 'wip' | 'done'
 */
window.JARVIS_PROJECTS_DATA = [
    {
        id: "jarvis-ai-assistant",
        category: "ai",
        icon: "🤖",
        status: "active",
        version: "BUILD 6.0.1",
        year: "2025 - 2026",
        title: {
            tr: "J.A.R.V.I.S. — Yapay Zeka Asistanı",
            en: "J.A.R.V.I.S. — AI Voice Assistant"
        },
        shortDesc: {
            tr: [
                "PyQt5 tabanlı, Iron Man temalı sesli yapay zeka asistanı.",
                "Groq API (Llama 3.3-70B) ile doğal dil işleme ve düşük gecikmeli yanıt.",
                "Kalıcı bellek sistemi, otonom ekran kontrolü ve kendini güncelleme modülü."
            ],
            en: [
                "PyQt5-based, Iron Man inspired desktop voice AI assistant.",
                "Low-latency natural language reasoning via Groq API (Llama 3.3-70B).",
                "Persistent JSON memory, autonomous GUI control, and self-updater."
            ]
        },
        summary: {
            tr: "Sesli komutlarla bilgisayarı otonom olarak yönetebilen, doğal dille sohbet eden ve oturumlar arası kalıcı hafızaya sahip masaüstü yapay zeka asistanı. Spotify, Chrome/YouTube otomasyonu ve canlı hava durumu entegrasyonlarını HUD tarzı bir arayüzde birleştirir.",
            en: "A desktop AI assistant capable of autonomous computer control via voice commands, natural conversation, and cross-session persistent memory. Combines Spotify, Chrome/YouTube automation, and live weather inside a custom HUD interface."
        },
        techStack: ["Python", "PyQt5", "Groq API", "Whisper", "Edge-TTS", "PyAutoGUI", "Spotipy", "Pytesseract"],
        challenge: {
            tr: "Ses tanıma (STT), LLM çıkarımı ve ses sentezleme (TTS) adımlarının ana PyQt5 arayüz iş parçacığını (UI thread) kilitlemeden düşük gecikmeyle eşzamanlı çalışması ve bağlamın oturumlar arasında kaybolmaması.",
            en: "Running Speech-to-Text, LLM inference, and Text-to-Speech concurrently with low latency without blocking the PyQt5 UI thread, while preserving user context across restarts."
        },
        solution: {
            tr: "Asenkron işçi (QThread) mimarisi, Groq API üzerinden yüksek hızlı Llama 3.3-70B çıkarımı, yapılandırılmış kalıcı JSON bellek katmanı ve modüler kendi kendini güncelleme motoru geliştirildi.",
            en: "Engineered an asynchronous QThread worker pipeline paired with high-speed Groq Llama 3.3-70B inference, a structured persistent JSON memory store, and a modular self-update routine."
        },
        githubUrl: "https://github.com/thalesing", // TODO: Proje GitHub repo linki
        demoUrl: "blog/post.html?s=jarvis-yapay-zeka-asistani"
    },
    {
        id: "ddd-auv-electronics",
        category: "embedded",
        icon: "⚡",
        status: "wip",
        version: "TEKNOFEST R&D",
        year: "2026",
        title: {
            tr: "Deep Dive Dynamics — AUV Elektronik & Güç Sistemi",
            en: "Deep Dive Dynamics — AUV Electronics & Power System"
        },
        shortDesc: {
            tr: [
                "TEKNOFEST İnsansız Su Altı Sistemleri yarışması için elektronik mimari.",
                "Bileşen seçimi, güç dağıtımı, sensör entegrasyonu ve saha testleri.",
                "Su altı koşullarına dayanıklı modüler donanım ve telemetri altyapısı."
            ],
            en: [
                "Electronics architecture for the TEKNOFEST Unmanned Underwater Vehicle competition.",
                "Component research, power distribution, sensor integration, and hardware testing.",
                "Modular underwater-ready hardware and telemetry subsystem."
            ]
        },
        summary: {
            tr: "Deep Dive Dynamics mühendislik takımının Elektronik Birim Üyesi olarak yürüttüğüm; otonom su altı aracı (AUV) için donanım piyasa analizi, güç dağıtım topolojisi, motor sürücü (ESC) / sensör entegrasyonu ve sistem doğrulama çalışmaları.",
            en: "Hardware architecture, component trade-off analysis, power distribution topology, ESC/thruster & sensor integration, and verification testing developed as an Electronics Unit member of the Deep Dive Dynamics TEKNOFEST team."
        },
        techStack: ["C / C++", "Proteus", "Embedded Systems", "Power Distribution", "ESC / Sensors", "Hardware Testing"],
        challengeTitle: {
            tr: "DONANIM & AR-GE SÜREÇLERİ",
            en: "HARDWARE & R&D PROCESSES"
        },
        challenge: {
            tr: "Elektronik donanım ve bileşenler üzerine kapsamlı araştırma, komponent/piyasa analizi ve üretim süreçlerini yürütüyorum.",
            en: "Conducting comprehensive research, component/market analysis, and production processes for electronic hardware and subsystems."
        },
        solutionTitle: {
            tr: "SİSTEM TASARIMI & TEST",
            en: "SYSTEM DESIGN & TESTING"
        },
        solution: {
            tr: "TEKNOFEST ve RoboSub yarışmaları hazırlıkları kapsamında; takımın sistem tasarımı, donanım entegrasyonu ve test aşamalarında aktif görev alıyorum.",
            en: "Actively contributing to system design, hardware integration, and testing phases in preparation for TEKNOFEST and RoboSub competitions."
        },
        githubUrl: "", // Gizli/Takım Ar-Ge reposu — halka açık olduğunda URL ekleyin
        demoUrl: ""
    },
    {
        id: "jarvis-portfolio-hud",
        category: "web",
        icon: "🌐",
        status: "live",
        version: "MARK XIX",
        year: "2026",
        title: {
            tr: "Kişisel Portföy — J.A.R.V.I.S. Core Blue HUD",
            en: "Personal Portfolio — J.A.R.V.I.S. Core Blue HUD"
        },
        shortDesc: {
            tr: [
                "Iron Man / J.A.R.V.I.S. temalı, çift modlu (HUD & Clean) portföy arayüzü.",
                "Canlı Karabük hava durumu telemetrisi, mini CLI terminali ve TR/EN desteği.",
                "3D hologram reaktör, parçacık ağı ve modüler veri mimarisi."
            ],
            en: [
                "Iron Man / J.A.R.V.I.S. themed dual-mode (HUD & Clean) portfolio interface.",
                "Live Karabuk weather telemetry, interactive mini CLI terminal, and TR/EN i18n.",
                "3D hologram arc reactor, interactive particle network, and modular data."
            ]
        },
        summary: {
            tr: "Klasik mavi J.A.R.V.I.S. HUD estetiğini modern frontend mühendisliği ile birleştiren kişisel web arayüzü. İK ve teknik yöneticiler için tek tıkla yüksek kontrastlı Clean Mode, canlı Open-Meteo önbellekli hava durumu ve interaktif CLI terminali sunar.",
            en: "Personal web platform fusing Classic Blue J.A.R.V.I.S. HUD aesthetics with modern frontend architecture. Features one-click recruiter-friendly Clean Mode, resilient cached Open-Meteo weather telemetry, and an interactive CLI terminal."
        },
        techStack: ["HTML5", "CSS3", "Vanilla JS", "Canvas API", "Open-Meteo API", "i18n JSON"],
        challenge: {
            tr: "Zengin görsel efektleri (Canvas parçacık ağı, 3D kartlar, hologram) mobil cihazlarda batarya/FPS düşüşü yaratmadan ve teknik incelemeciler için okunabilirlikten ödün vermeden sunmak.",
            en: "Delivering rich HUD visuals (Canvas particle mesh, 3D tilt, hologram effects) without tanking mobile FPS/battery or sacrificing quick scannability for recruiters."
        },
        solution: {
            tr: "Dokunmatik cihaz algılama ile özel imleç kapatılıp parçacık yoğunluğu dinamik olarak azaltıldı, arka plan sekmelerinde animasyon duraklatıldı ve tek tıkla yüksek kontrastlı Clean Mode eklendi.",
            en: "Implemented touch-device detection to disable custom cursor and scale down particle density, paused animation frames on hidden tabs, and built a one-click high-contrast Clean Mode."
        },
        githubUrl: "https://github.com/thalesing", // TODO: Portföy GitHub repo linki
        demoUrl: "https://www.tahaefekarabacak.com.tr"
    },
    {
        id: "finance-control",
        category: "web",
        icon: "📊",
        status: "live",
        version: "v2.0",
        year: "2026",
        title: {
            tr: "Finance Control — Portföy & Piyasa Paneli",
            en: "Finance Control — Portfolio & Market Dashboard"
        },
        shortDesc: {
            tr: [
                "TCMB ve CoinGecko verileriyle döviz, kripto ve emtia takibi.",
                "Gerçek zamanlı kur hesaplama ve kişisel portföy yönetim modülleri.",
                "React + TypeScript + Vite ile hızlı ve tip güvenli mimari."
            ],
            en: [
                "FX, crypto, and commodity tracking powered by TCMB & CoinGecko APIs.",
                "Real-time conversion tools and personal portfolio tracking modules.",
                "Fast, type-safe frontend built with React, TypeScript, and Vite."
            ]
        },
        summary: {
            tr: "Çoklu finansal veri kaynaklarını (TCMB kurları ve CoinGecko kripto verileri) tek bir modern kontrol panelinde toplayan, kullanıcıların varlık dağılımını ve anlık piyasa değişimlerini takip etmesini sağlayan web uygulaması.",
            en: "A unified financial dashboard aggregating TCMB exchange rates and CoinGecko market feeds so users can monitor asset allocation and real-time market movements in one clean workspace."
        },
        techStack: ["React", "TypeScript", "Vite", "TCMB API", "CoinGecko API"],
        challenge: {
            tr: "Farklı veri şemalarına ve yenileme hızlarına sahip harici finans API'lerini tek bir tutarlı tip modelinde normalize etmek ve hız limitlerine (rate limit) takılmamak.",
            en: "Normalizing heterogeneous financial API payloads with differing refresh rates into a single strongly-typed state model while respecting API rate limits."
        },
        solution: {
            tr: "TypeScript arayüzleri ile ortak piyasa veri adaptörleri yazıldı, istemci tarafı önbellekleme ve hata toleranslı yenileme mekanizması kuruldu.",
            en: "Built unified TypeScript data adapters with client-side caching and resilient fallback handling for graceful updates."
        },
        githubUrl: "https://github.com/thalesing", // TODO: Finance Control repo linki
        demoUrl: "https://tahaefekarabacakfinancecontrol.ai.studio/"
    },
    {
        id: "tekuni-arsiv",
        category: "web",
        icon: "📚",
        status: "live",
        version: "v1.4",
        year: "2026",
        title: {
            tr: "TekUni Arşiv — Öğrenci Paylaşım Ağı",
            en: "TekUni Archive — Student Resource Network"
        },
        shortDesc: {
            tr: [
                "Üniversite öğrencileri arasında ders notu ve çıkmış soru paylaşım platformu.",
                "Akademisyen değerlendirme, filtreleme ve üyelik sistemi.",
                "Vercel üzerinde yüksek erişilebilirlikli modern web uygulaması."
            ],
            en: [
                "Collaborative platform for sharing lecture notes and past exam archives.",
                "Includes faculty evaluation modules, smart filtering, and user accounts.",
                "Deployed on Vercel with fast, responsive client architecture."
            ]
        },
        summary: {
            tr: "Üniversite öğrencilerinin ders kaynaklarına, çıkmış sınav sorularına ve akademisyen değerlendirmelerine tek merkezden ulaşabilmesi amacıyla geliştirilmiş topluluk odaklı web platformu.",
            en: "A community-driven academic platform enabling university students to centrally access lecture notes, past exams, and faculty insights."
        },
        techStack: ["React", "TypeScript", "Vite", "Vercel"],
        challenge: {
            tr: "Çok sayıda fakülte, bölüm ve ders kaynağını öğrencilerin sınav dönemlerinde saniyeler içinde bulabileceği yalın bir bilgi mimarisinde sunmak.",
            en: "Structuring a growing catalog of faculties, departments, and course materials so students can locate exam resources in seconds."
        },
        solution: {
            tr: "Hiyerarşik kategori filtreleme, bileşen tabanlı React arayüzü ve hızlı sayfa geçişleriyle akıcı bir arama ve paylaşım deneyimi oluşturuldu.",
            en: "Implemented hierarchical category filtering, modular React components, and lightweight routing for instant resource discovery."
        },
        githubUrl: "https://github.com/thalesing", // TODO: TekUni Arşiv repo linki
        demoUrl: "https://tekuniarsiv.vercel.app/"
    }
];
