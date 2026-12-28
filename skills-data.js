/**
 * J.A.R.V.I.S. Core Blue — Modüler Yetenek Kalibrasyonu Verisi
 * ------------------------------------------------------------
 * Seviye etiketleri (level): 'core' | 'active' | 'exploring'
 * Yeni bir yetenek eklemek için diziye yeni bir nesne eklemeniz yeterlidir.
 */
window.JARVIS_SKILLS_DATA = [
    {
        id: "embedded-cpp",
        level: "core",
        percent: 85,
        name: {
            tr: "C / C++ & Gömülü Sistemler",
            en: "C / C++ & Embedded Systems"
        },
        tools: ["C", "C++", "Pointers & Memory", "Arduino / MCU", "Serial Comm", "Algorithms"]
    },
    {
        id: "python-ai",
        level: "core",
        percent: 88,
        name: {
            tr: "Python & Yapay Zeka Otomasyonu",
            en: "Python & AI Automation"
        },
        tools: ["Python", "PyQt5", "Groq API", "Whisper", "Edge-TTS", "PyAutoGUI"]
    },
    {
        id: "electronics-pcb",
        level: "active",
        percent: 78,
        name: {
            tr: "Devre Analizi, Donanım & PCB",
            en: "Circuit Analysis, Hardware & PCB"
        },
        tools: ["Proteus", "Circuit Design", "Power Distribution", "Sensor Integration", "Multimeter / Test"]
    },
    {
        id: "web-frontend",
        level: "active",
        percent: 82,
        name: {
            tr: "Modern Web & Arayüz Mühendisliği",
            en: "Modern Web & UI Engineering"
        },
        tools: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Vite", "Canvas API"]
    },
    {
        id: "math-strategy",
        level: "core",
        percent: 95,
        name: {
            tr: "Matematik, Analitik & Strateji",
            en: "Mathematics, Analytics & Strategy"
        },
        tools: ["Calculus", "Linear Algebra", "SQL", "Problem Solving", "Chess (11x Medals)"]
    },
    {
        id: "auv-systems",
        level: "exploring",
        percent: 70,
        name: {
            tr: "Otonom Sistemler & AUV Elektroniği",
            en: "Autonomous Systems & AUV Electronics"
        },
        tools: ["TEKNOFEST R&D", "ESC & Thrusters", "PCB Layout (KiCad)", "Go", "C#"]
    }
];
