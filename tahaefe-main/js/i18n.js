/**
 * J.A.R.V.I.S. Core Blue — Çoklu Dil Sözlüğü (TR / EN)
 * ----------------------------------------------------
 * Tüm arayüz metinleri, biyografi, teknik modüller, akademik protokol
 * ve terminal mesajları burada tutulur.
 */
window.JARVIS_I18N = {
    tr: {
        htmlLang: "tr",
        pageTitle: "Taha Efe | J.A.R.V.I.S. Core Blue",

        // Top HUD Control Bar
        controls: {
            langLabel: "TR",
            langTitle: "Dili İngilizce yap",
            hudMode: "HUD MODU",
            cleanMode: "SADE MOD",
            modeTitle: "Görünüm modunu değiştir (HUD / Sade)",
            terminalBtn: "TERMİNAL",
            terminalTitle: "J.A.R.V.I.S. Komut Terminalini Aç/Kapat (Ctrl+K)",
            cvBtn: "CV İNDİR",
            cvTitle: "Özgeçmiş Dosyasını İndir (PDF)",
            blogBtn: "BLOG",
            githubTitle: "GitHub Profili",
            linkedinTitle: "LinkedIn Profili"
        },

        // HUD Overlay Labels
        hud: {
            systemTime: "SİSTEM SAATİ",
            date: "TARİH",
            location: "KONUM",
            coords: "KOORDİNAT",
            weather: "HAVA DURUMU (CANLI)",
            weatherConnecting: "BAĞLANIYOR...",
            weatherStandby: "SİNYAL BEKLEMEDE",
            weatherCachedTag: "ÖNBELLEK",
            cpuLoad: "İŞLEMCİ YÜKÜ",
            memory: "BELLEK",
            radarScan: "RADAR TARAMA",
            network: "AĞ DURUMU",
            online: "ÇEVRİMİÇİ"
        },

        // Boot Screen
        boot: {
            initializing: "Başlatılıyor...",
            skipHint: "[ GEÇMEK İÇİN TIKLA ]",
            logs: [
                "Uyduya Bağlanılıyor...",
                "El Sıkışma Protokolü: Kuruldu",
                "Arayüz Yükleniyor: Mark XIX",
                "Biyometri: Doğrulandı",
                "Hoş Geldin Taha Efe"
            ]
        },

        // Hero Section
        hero: {
            systemTitle: "SİSTEM J.A.R.V.I.S.",
            name: "TAHA EFE KARABACAK",
            subtitle: "Elektrik-Elektronik Mühendisliği | Karabük Üniversitesi"
        },

        // Identity & Mission Card
        identity: {
            title: "🧬 Kimlik & Misyon",
            p1: "Merhaba, ben Taha Efe. Karabük Üniversitesi <strong>Elektrik-Elektronik Mühendisliği</strong> öğrencisiyim.",
            p2: "Mühendislik disiplinini sanatsal vizyonla birleştiriyorum. Satranç tahtasındaki stratejik derinliği, elektronik devrelerin karmaşık dünyasına taşıyorum.",
            quote: "\"Hedefim: Geleceğin teknolojilerini sadece kullanmak değil, bizzat inşa etmek.\""
        },

        // Technical Database Card
        techDb: {
            title: "📂 Teknik Veri Tabanı",
            hint: "(Detaylı analiz için modüllere tıklayınız)",
            specs: {
                misyon: { label: "Ana Direktif", value: "Vizyon & Misyon" },
                egitim: { label: "Mimari / Bölüm", value: "Elektrik-Elektronik" },
                dil: { label: "İletişim", value: "%100 İngilizce" },
                strateji: { label: "Algoritma", value: "14x Madalya" },
                takim: { label: "Sadakat", value: "Fenerbahçe SK" }
            },
            modals: {
                misyon: {
                    title: "🚀 VİZYON & MİSYON",
                    content: "■ HEDEF: Türkiye'nin teknolojik bağımsızlığına katkı sağlamak.\n\nBir mühendis olarak görevim; savunma sanayi, enerji sistemleri ve yapay zeka entegrasyonları üzerine yerli ve milli çözümler üretmektir."
                },
                egitim: {
                    title: "🎓 AKADEMİK ALTYAPI",
                    content: "■ KURUM: Karabük Üniversitesi\n■ BÖLÜM: Elektrik-Elektronik Mühendisliği\n\nBu disiplin, modern dünyanın sinir sistemini oluşturur. Devre teorisinden sinyal işlemeye kadar geniş bir spektrumda uzmanlaşıyorum."
                },
                dil: {
                    title: "🌐 KÜRESEL İLETİŞİM",
                    content: "■ DİL: İngilizce (C2 / Advanced Level)\n■ ENTEGRASYON: %100\n\nTeknik literatürü ana kaynağında takip edebilmek adına eğitimimi tamamen İngilizce sürdürüyorum."
                },
                strateji: {
                    title: "🏆 STRATEJİK ZEKA",
                    content: "■ TOPLAM ENVANTER: 14 Madalya\n   ├─ 11x Satranç (Stratejik Derinlik)\n   └─ 3x Futbol (Takım Çalışması)\n\nZihin ve beden senkronizasyonu tam."
                },
                takim: {
                    title: "🛡️ SADAKAT",
                    content: "■ KULÜP: Fenerbahçe Spor Kulübü\n\nSadece bir takım değil, bir duruş."
                }
            }
        },

        // Academic Card
        academic: {
            title: "🎓 Akademik Veri",
            university: "Karabük Üniversitesi",
            department: "Elektrik-Elektronik Müh. (%100 İngilizce)",
            btnShow: "▼ DETAY",
            btnHide: "▲ GİZLE",
            protocolHeader: "> J.A.R.V.I.S. ACADEMIC PROTOCOL v2.5",
            statusLabel: "> DURUM:",
            statusValue: "AKTİF VERİ TOPLAMA...",
            nodeLabel: "[KONUM DÜĞÜMÜ]:",
            nodeValue: "Karabük Üniversitesi Üssü.",
            directiveLabel: "[ANA DİREKTİF]:",
            directiveValue: "Elektrik-Elektronik Mühendisliği.",
            langLabel: "[DİL PARAMETRESİ]:",
            langValue: "%100 İngilizce Entegrasyonu.",
            teamLabel: "[MÜHENDİSLİK TAKIMI]:",
            teamValue: "Deep Dive Dynamics — Elektronik Birim Üyesi (TEKNOFEST).",
            analysisLabel: "> SİSTEM ANALİZİ:",
            analysisBody: "Efendim, şu anda temel veri toplama ve donanım entegrasyonu aşamasındayım. Eğitim modülü, küresel mühendislik standartlarına erişim için %100 İngilizce olarak kodlanmıştır."
        },

        // Skills Section
        skills: {
            title: "Yetenek Kalibrasyonu (Mark III)",
            subtitle: "Seviye sınıflandırması ve aktif geliştirme araç seti",
            levels: {
                core: "CORE",
                active: "ACTIVE",
                exploring: "EXPLORING"
            },
            levelTooltips: {
                core: "Temel uzmanlık & düzenli kullanım",
                active: "Aktif projelerde yoğun kullanım",
                exploring: "Derinleştirilen & Ar-Ge alanı"
            }
        },

        // Projects Section
        projects: {
            sectionTitle: "◈   PROJE VERİ TABANI   ◈",
            filters: {
                all: "Tümü",
                ai: "Yapay Zeka",
                embedded: "Gömülü & Donanım",
                web: "Web"
            },
            status: {
                active: "AKTİF GELİŞTİRME",
                live: "CANLI",
                wip: "AR-GE / GELİŞTİRME",
                done: "TAMAMLANDI"
            },
            inspectBtn: "İNCELE",
            emptyMsg: "Bu kategoride henüz kayıtlı proje bulunmuyor.",
            modal: {
                overview: "PROJE ÖZETİ",
                techStack: "KULLANILAN TEKNOLOJİLER",
                challenge: "TEKNİK ZORLUK",
                solution: "MÜHENDİSLİK ÇÖZÜMÜ",
                githubBtn: "GITHUB REPO",
                demoBtn: "CANLI DEMO",
                privateRepo: "ÖZEL REPO",
                closeBtn: "KAPAT"
            }
        },

        // System Diagnostic
        diagnostic: {
            btnLabel: "SİSTEM ANALİZİ",
            modalTitle: "⚠️ SİSTEM TANI RAPORU",
            modalBody: "▌ J.A.R.V.I.S. SYSTEM DIAGNOSTIC v3.0\n▌ ------------------------------------\n■ USER ID: TAHA EFE KARABACAK\n■ SECURITY: ALPHA-1\n\n■ SYSTEM STATUS:\n   [OK] Arc Reactor Core\n   [OK] Neural Network & CLI Engine\n   [OK] Biometric Sensors\n   [OK] Weather Telemetry Link\n\n■ MISSION: Engineering The Future\n\n>> ALL SYSTEMS ONLINE. WELCOME SIR.",
            acknowledge: "ONAYLA"
        },

        // Secure Comm-Link (Email + Contact Form)
        comm: {
            label: "SECURE COMM-LINK",
            copied: "ADRES KOPYALANDI ✓",
            copyHint: "E-postayı kopyalamak için tıklayın veya doğrudan şifreli mesaj gönderin",
            formTitle: "ŞİFRELİ MESAJ İLETİMİ",
            nameLabel: "AD / ÇAĞRI İŞARETİ",
            namePlaceholder: "Adınız Soyadınız",
            emailLabel: "E-POSTA ADRESİ",
            emailPlaceholder: "ornek@eposta.com",
            messageLabel: "MESAJ İÇERİĞİ",
            messagePlaceholder: "Proje, iş birliği veya merhaba demek için yazın...",
            submitBtn: "TRANSMIT",
            sendingBtn: "İLETİLİYOR...",
            quickLinksLabel: "HIZLI ERİŞİM KANALLARI",
            cvDownloadLabel: "CV İndir (TR / PDF)",
            toastSuccess: "✓ İLETİM ONAYLANDI — Mesajınız J.A.R.V.I.S. iletişim hattından başarıyla gönderildi.",
            toastDemo: "✓ SİMÜLASYON İLETİMİ BAŞARILI — Gerçek gönderim için js/config.js içine Web3Forms veya Formspree anahtarınızı ekleyin.",
            toastError: "⚠ İLETİM HATASI — Bağlantı kurulamadı. Lütfen doğrudan e-posta butonunu kullanın.",
            validationError: "⚠ Lütfen geçerli bir isim, e-posta ve mesaj girin."
        },

        // Footer & Secret Protocol
        footer: {
            copy: "J.A.R.V.I.S. Arayüzü Mark XIX (Classic Blue) | © 2026",
            secretMessage: "Nehir, sen benim gerçek güç kaynağımsın."
        },

        // Interactive Terminal
        terminal: {
            title: "J.A.R.V.I.S. CLI // v3.0",
            placeholder: "Komut yazın... (örn: help)",
            welcome: "J.A.R.V.I.S. Komut Terminali çevrimiçi. Komut listesi için 'help' yazın veya aşağıdaki hızlı butonlara tıklayın.",
            unknownCmd: "Bilinmeyen komut: '{cmd}'. Kullanılabilir komutlar için 'help' yazın.",
            helpText: [
                "KULLANILABİLİR KOMUTLAR:",
                "  help      — Tüm komutları listeler",
                "  about     — Kimlik, eğitim ve misyon özeti",
                "  skills    — Yetenek kalibrasyonu & araçlar",
                "  projects  — Kayıtlı mühendislik projeleri",
                "  contact   — İletişim kanalları ve form",
                "  cv        — Özgeçmiş (Dossier) PDF indir",
                "  status    — Anlık sistem & hava durumu telemetrisi",
                "  clear     — Terminal ekranını temizler"
            ],
            aboutText: [
                "■ KİMLİK : Taha Efe Karabacak",
                "■ BÖLÜM  : Karabük Üniversitesi — Elektrik-Elektronik Müh. (%100 İngilizce)",
                "■ TAKIM  : Deep Dive Dynamics (Elektronik Birim Üyesi · TEKNOFEST)",
                "■ ODAK   : Yapay Zeka, Gömülü Sistemler, Devre Tasarımı & Yazılım",
                "■ MİSYON : Geleceğin teknolojilerini sadece kullanmak değil, bizzat inşa etmek."
            ],
            contactText: [
                "■ E-POSTA  : tahakarabacak7842@gmail.com",
                "■ KONUM    : Karabük, Türkiye (41.20°N, 32.62°E)",
                "■ FORM     : Sayfadaki SECURE COMM-LINK bölümüne kaydırılıyor..."
            ],
            cvTriggered: "■ DOSSIER ERİŞİMİ: Türkçe CV (PDF) indirme başlatıldı. Alternatif linkler hazır.",
            easterNehir: "❤️ [GİZLİ PROTOKOL AKTİF]: Nehir, sen benim gerçek güç kaynağımsın.",
            easterFb: "🛡️ [SADAKAT MODÜLÜ]: Fenerbahçe Spor Kulübü — Sadece bir takım değil, bir duruş."
        },

        // WMO Weather Descriptions (TR)
        weatherCodes: {
            0: "AÇIK",
            1: "AZ BULUTLU",
            2: "PARÇALI BULUTLU",
            3: "KAPALI",
            45: "SİSLİ",
            48: "KIRAĞILI SİS",
            51: "HAFİF ÇİSELEME",
            53: "ÇİSELEME",
            55: "YOĞUN ÇİSELEME",
            56: "DONAN ÇİSELEME",
            57: "YOĞUN DONAN ÇİSELEME",
            61: "HAFİF YAĞMUR",
            63: "YAĞMURLU",
            65: "SAĞANAK YAĞMUR",
            66: "DONAN YAĞMUR",
            67: "YOĞUN DONAN YAĞMUR",
            71: "HAFİF KAR",
            73: "KAR YAĞIŞLI",
            75: "YOĞUN KAR",
            77: "KAR TANELERİ",
            80: "HAFİF SAĞANAK",
            81: "SAĞANAK",
            82: "ŞİDDETLİ SAĞANAK",
            85: "KAR SAĞANAĞI",
            86: "YOĞUN KAR SAĞANAĞI",
            95: "FIRTINA",
            96: "DOLULU FIRTINA",
            99: "ŞİDDETLİ FIRTINA"
        }
    },

    en: {
        htmlLang: "en",
        pageTitle: "Taha Efe | J.A.R.V.I.S. Core Blue",

        controls: {
            langLabel: "EN",
            langTitle: "Switch language to Turkish",
            hudMode: "HUD MODE",
            cleanMode: "CLEAN MODE",
            modeTitle: "Toggle visual mode (HUD / Clean Recruiter Mode)",
            terminalBtn: "TERMINAL",
            terminalTitle: "Toggle J.A.R.V.I.S. Command Terminal (Ctrl+K)",
            cvBtn: "DOWNLOAD DOSSIER",
            cvTitle: "Download Resume / CV (PDF)",
            blogBtn: "BLOG",
            githubTitle: "GitHub Profile",
            linkedinTitle: "LinkedIn Profile"
        },

        hud: {
            systemTime: "SYSTEM TIME",
            date: "DATE",
            location: "LOCATION",
            coords: "COORDS",
            weather: "WEATHER (LIVE)",
            weatherConnecting: "CONNECTING...",
            weatherStandby: "SIGNAL STANDBY",
            weatherCachedTag: "CACHED",
            cpuLoad: "CPU LOAD",
            memory: "MEMORY",
            radarScan: "RADAR SCAN",
            network: "NETWORK",
            online: "ONLINE"
        },

        boot: {
            initializing: "Initializing...",
            skipHint: "[ CLICK TO SKIP ]",
            logs: [
                "Connecting to Satellite...",
                "Handshake Protocol: Established",
                "Loading Interface: Mark XIX",
                "Biometrics: Confirmed",
                "Welcome Taha Efe"
            ]
        },

        hero: {
            systemTitle: "SYSTEM J.A.R.V.I.S.",
            name: "TAHA EFE KARABACAK",
            subtitle: "Electrical & Electronics Engineering | Karabuk University"
        },

        identity: {
            title: "🧬 Identity & Mission",
            p1: "Hello, I'm Taha Efe. I am an <strong>Electrical & Electronics Engineering</strong> undergraduate at Karabuk University.",
            p2: "I merge engineering discipline with creative vision — bringing the strategic depth of the chessboard into the intricate world of electronic circuits and software.",
            quote: "\"My goal: Not merely to use the technologies of the future, but to build them myself.\""
        },

        techDb: {
            title: "📂 Technical Database",
            hint: "(Click any module for detailed diagnostics)",
            specs: {
                misyon: { label: "Prime Directive", value: "Vision & Mission" },
                egitim: { label: "Architecture / Major", value: "Electrical-Electronics" },
                dil: { label: "Communication", value: "100% English" },
                strateji: { label: "Algorithm", value: "14x Medals" },
                takim: { label: "Allegiance", value: "Fenerbahce SK" }
            },
            modals: {
                misyon: {
                    title: "🚀 VISION & MISSION",
                    content: "■ OBJECTIVE: Contribute to technological independence through high-impact engineering.\n\nMy mission as an engineer is to design and build autonomous, reliable solutions across defense electronics, energy systems, embedded hardware, and AI integration."
                },
                egitim: {
                    title: "🎓 ACADEMIC ARCHITECTURE",
                    content: "■ INSTITUTION: Karabuk University\n■ PROGRAM: Electrical & Electronics Engineering (100% English)\n\nThis discipline forms the nervous system of modern technology — spanning circuit theory, embedded systems, and signal processing."
                },
                dil: {
                    title: "🌐 GLOBAL COMMUNICATION",
                    content: "■ LANGUAGE: English (EF SET C2 Proficient — 89/100)\n■ INTEGRATION: 100% English Program\n\nI pursue my engineering education entirely in English to engage directly with primary technical literature and international teams."
                },
                strateji: {
                    title: "🏆 STRATEGIC INTELLIGENCE",
                    content: "■ TOTAL INVENTORY: 14 Medals\n   ├─ 11x Chess (Strategic Depth & Tactical Foresight)\n   └─ 3x Football (Teamwork & Execution)\n\nMind and execution fully synchronized."
                },
                takim: {
                    title: "🛡️ ALLEGIANCE",
                    content: "■ CLUB: Fenerbahce Sports Club\n\nNot just a team — a lifelong stance."
                }
            }
        },

        academic: {
            title: "🎓 Academic Telemetry",
            university: "Karabuk University",
            department: "Electrical & Electronics Eng. (100% English)",
            btnShow: "▼ DETAILS",
            btnHide: "▲ HIDE",
            protocolHeader: "> J.A.R.V.I.S. ACADEMIC PROTOCOL v2.5",
            statusLabel: "> STATUS:",
            statusValue: "ACTIVE DATA ACQUISITION...",
            nodeLabel: "[LOCATION NODE]:",
            nodeValue: "Karabuk University Base.",
            directiveLabel: "[PRIMARY DIRECTIVE]:",
            directiveValue: "Electrical & Electronics Engineering.",
            langLabel: "[LANGUAGE PARAMETER]:",
            langValue: "100% English Curriculum Integration.",
            teamLabel: "[ENGINEERING TEAM]:",
            teamValue: "Deep Dive Dynamics — Electronics Unit Member (TEKNOFEST).",
            analysisLabel: "> SYSTEM ANALYSIS:",
            analysisBody: "Sir, core engineering acquisition and hardware integration are currently active. The curriculum is fully encoded in English to align with global engineering standards."
        },

        skills: {
            title: "Skill Calibration (Mark III)",
            subtitle: "Proficiency tiers and concrete engineering toolchain",
            levels: {
                core: "CORE",
                active: "ACTIVE",
                exploring: "EXPLORING"
            },
            levelTooltips: {
                core: "Core competency & daily driver",
                active: "Actively used in production/team projects",
                exploring: "Currently deepening & R&D focus"
            }
        },

        projects: {
            sectionTitle: "◈   PROJECT DATABASE   ◈",
            filters: {
                all: "All",
                ai: "AI",
                embedded: "Embedded / Hardware",
                web: "Web"
            },
            status: {
                active: "ACTIVE DEV",
                live: "LIVE",
                wip: "R&D / IN PROGRESS",
                done: "COMPLETED"
            },
            inspectBtn: "INSPECT",
            emptyMsg: "No projects logged in this category yet.",
            modal: {
                overview: "PROJECT SUMMARY",
                techStack: "TECHNOLOGY STACK",
                challenge: "TECHNICAL CHALLENGE",
                solution: "ENGINEERING SOLUTION",
                githubBtn: "GITHUB REPO",
                demoBtn: "LIVE DEMO",
                privateRepo: "PRIVATE REPO",
                closeBtn: "CLOSE"
            }
        },

        diagnostic: {
            btnLabel: "SYSTEM DIAGNOSTIC",
            modalTitle: "⚠️ SYSTEM DIAGNOSTIC",
            modalBody: "▌ J.A.R.V.I.S. SYSTEM DIAGNOSTIC v3.0\n▌ ------------------------------------\n■ USER ID: TAHA EFE KARABACAK\n■ SECURITY: ALPHA-1\n\n■ SYSTEM STATUS:\n   [OK] Arc Reactor Core\n   [OK] Neural Network & CLI Engine\n   [OK] Biometric Sensors\n   [OK] Weather Telemetry Link\n\n■ MISSION: Engineering The Future\n\n>> ALL SYSTEMS ONLINE. WELCOME SIR.",
            acknowledge: "ACKNOWLEDGE"
        },

        comm: {
            label: "SECURE COMM-LINK",
            copied: "ADDRESS COPIED ✓",
            copyHint: "Click to copy email address or transmit an encrypted message directly",
            formTitle: "ENCRYPTED MESSAGE TRANSMISSION",
            nameLabel: "NAME / CALLSIGN",
            namePlaceholder: "Your full name",
            emailLabel: "EMAIL ADDRESS",
            emailPlaceholder: "you@domain.com",
            messageLabel: "MESSAGE PAYLOAD",
            messagePlaceholder: "Reach out for projects, internships, or engineering collaboration...",
            submitBtn: "TRANSMIT",
            sendingBtn: "TRANSMITTING...",
            quickLinksLabel: "QUICK ACCESS CHANNELS",
            cvDownloadLabel: "Download Dossier (EN / PDF)",
            toastSuccess: "✓ TRANSMISSION CONFIRMED — Your message was delivered via J.A.R.V.I.S. Comm-Link.",
            toastDemo: "✓ SIMULATION TRANSMISSION OK — Add your Web3Forms or Formspree key in js/config.js to enable live delivery.",
            toastError: "⚠ TRANSMISSION FAILED — Connection error. Please use the direct email button above.",
            validationError: "⚠ Please provide a valid name, email address, and message."
        },

        footer: {
            copy: "J.A.R.V.I.S. Interface Mark XIX (Classic Blue) | © 2026",
            secretMessage: "Nehir, sen benim gerçek güç kaynağımsın."
        },

        terminal: {
            title: "J.A.R.V.I.S. CLI // v3.0",
            placeholder: "Type a command... (e.g. help)",
            welcome: "J.A.R.V.I.S. Command Terminal online. Type 'help' for available commands or click a quick-command chip below.",
            unknownCmd: "Unknown command: '{cmd}'. Type 'help' to see available commands.",
            helpText: [
                "AVAILABLE COMMANDS:",
                "  help      — List all available commands",
                "  about     — Identity, education & mission brief",
                "  skills    — Skill calibration & concrete toolchain",
                "  projects  — Logged engineering projects",
                "  contact   — Communication channels & form",
                "  cv        — Download Resume / Dossier PDF",
                "  status    — Live system & weather telemetry",
                "  clear     — Clear terminal output"
            ],
            aboutText: [
                "■ IDENTITY : Taha Efe Karabacak",
                "■ MAJOR    : Karabuk University — Electrical & Electronics Eng. (100% EN)",
                "■ TEAM     : Deep Dive Dynamics (Electronics Unit · TEKNOFEST)",
                "■ FOCUS    : AI Systems, Embedded Hardware, Circuit Design & Software",
                "■ MISSION  : Not just using future technologies, but engineering them."
            ],
            contactText: [
                "■ EMAIL    : tahakarabacak7842@gmail.com",
                "■ LOCATION : Karabuk, Turkey (41.20°N, 32.62°E)",
                "■ FORM     : Scrolling to SECURE COMM-LINK..."
            ],
            cvTriggered: "■ DOSSIER ACCESS: English CV (PDF) download initiated. Direct links ready.",
            easterNehir: "❤️ [SECRET PROTOCOL ACTIVE]: Nehir, sen benim gerçek güç kaynağımsın.",
            easterFb: "🛡️ [ALLEGIANCE MODULE]: Fenerbahce SK — Not just a team, a stance."
        },

        // WMO Weather Descriptions (EN)
        weatherCodes: {
            0: "CLEAR SKY",
            1: "MAINLY CLEAR",
            2: "PARTLY CLOUDY",
            3: "OVERCAST",
            45: "FOGGY",
            48: "RIME FOG",
            51: "LIGHT DRIZZLE",
            53: "DRIZZLE",
            55: "HEAVY DRIZZLE",
            56: "FREEZING DRIZZLE",
            57: "HEAVY FREEZING DRIZZLE",
            61: "LIGHT RAIN",
            63: "RAIN",
            65: "HEAVY RAIN",
            66: "FREEZING RAIN",
            67: "HEAVY FREEZING RAIN",
            71: "LIGHT SNOW",
            73: "SNOW",
            75: "HEAVY SNOW",
            77: "SNOW GRAINS",
            80: "LIGHT SHOWERS",
            81: "RAIN SHOWERS",
            82: "VIOLENT SHOWERS",
            85: "SNOW SHOWERS",
            86: "HEAVY SNOW SHOWERS",
            95: "THUNDERSTORM",
            96: "STORM WITH HAIL",
            99: "SEVERE STORM"
        }
    }
};
