/**
 * J.A.R.V.I.S. Core Blue — Merkezi Konfigürasyon Dosyası
 * ------------------------------------------------------
 * Tüm sosyal medya linklerini, CV yollarını ve iletişim formu ayarlarını
 * buradan tek noktadan kolayca güncelleyebilirsiniz.
 */
window.JARVIS_CONFIG = {
    // --- KULLANICI & KONUM BİLGİLERİ ---
    ownerName: "TAHA EFE KARABACAK",
    email: "tahakarabacak7842@gmail.com",
    location: {
        city: "KARABUK, TR",
        coordsLabel: "41.20°N, 32.62°E",
        latitude: 41.2061,
        longitude: 32.6204
    },

    // --- HIZLI ERİŞİM LİNKLERİ (Kendi bağlantılarınızı buradan düzenleyin) ---
    links: {
        // GitHub profil linkiniz (placeholder ise kendi linkinizle değiştirin)
        github: "https://github.com/thalesing", // TODO: Kendi GitHub kullanıcı adınızı doğrulayın
        // LinkedIn profil linkiniz
        linkedin: "https://www.linkedin.com/in/taha-efe-karabacak-4b1a4a389/", // TODO: LinkedIn profil URL'niz
        // Kişisel blog sayfası
        blog: "blog/",
        // CV (Dossier) PDF dosyaları — Dile göre otomatik seçilir
        cvTr: "cv/Taha_Efe_Karabacak_CV_TR.pdf", // TODO: Türkçe CV dosya yolunuz
        cvEn: "cv/Taha_Efe_Karabacak_CV_EN.pdf"  // TODO: İngilizce CV dosya yolunuz
    },

    // --- SECURE COMM-LINK (İLETİŞİM FORMU) AYARLARI ---
    // Seçenek 1: 'web3forms' -> https://web3forms.com adresinden ücretsiz Access Key alın.
    // Seçenek 2: 'formspree' -> https://formspree.io adresinden form endpoint URL'si alın.
    contactForm: {
        provider: "web3forms", // 'web3forms' veya 'formspree'
        // Web3Forms kullanıyorsanız kendi Access Key'inizi aşağıya yapıştırın:
        web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY", // TODO: Web3Forms anahtarınızı buraya girin
        // Formspree kullanıyorsanız provider'ı 'formspree' yapıp endpoint'inizi girin:
        formspreeEndpoint: "https://formspree.io/f/YOUR_FORM_ID" // TODO: Formspree form ID'niz
    },

    // --- HAVA DURUMU ÖNBELLEK AYARLARI ---
    weather: {
        refreshIntervalMs: 900000, // 15 dakika
        timeoutMs: 8000,           // 8 saniye fetch zaman aşımı
        cacheKey: "jarvis_weather_cache_v2",
        maxCacheAgeMs: 21600000    // 6 saat (fallback için geçerli süre)
    }
};
