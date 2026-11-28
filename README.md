# BİLKES Kesici Takım — Kurumsal Web Sitesi

<p align="center">
  <img src="public/assets/images/logo.png" alt="BİLKES Kesici Takım Logo" width="320">
</p>

<p align="center">
  <strong>Ahşap, PVC ve Alüminyum Sanayisi İçin Mikron Hassasiyetinde Kesici Takım Mühendisliği</strong><br>
  <em>Ankara Siteler merkezli Bilkes Kesici Takım İmalat San. Tic. Ltd. Şti. için React, TypeScript, Vite ve Tailwind CSS v4 ile geliştirilmiş modern, çok dilli kurumsal web uygulaması.</em>
</p>

<p align="center">
  <img src="public/assets/images/preview.png" alt="BİLKES Kesici Takım Web Sitesi Önizleme" width="100%">
</p>

---

## Öne Çıkan Özellikler

- **Tam Ekran CNC Video Hero & Teknik Metrik Şeridi:** Arka planda döngülü üretim videosu (`public/assets/videos/bilkes-hero.mp4`), mobil ekranlarda ilk ekranı tamamen kaplayan video akışı ve `@number-flow/react` ile akıcı sayısal metrikler (`24.000 RPM`, `5 CAT`, `±3 µm`, `30+`).
- **Stüdyo Kalitesinde Ürün Vitrini & Detay Modalı:** 5 ürün serisi (`DİA`, `Takma Uçlu`, `Göbekli Hard Metal`, `Saplı Hard Metal`, `Karbür Freze`), hover'da duran otomatik karusel, klavye ok tuşu desteği ve `@base-ui/react/dialog` tabanlı erişilebilir teknik detay penceresi.
- **2027 Genel e-Katalog & Seri PDF Dokümanları:** `public/assets/pdfs/` altında toplam 6 adet doğrudan açılabilir ve indirilebilir PDF katalog (Genel Katalog + 5 ürün serisi).
- **Anlık Arama Komut Paleti (`Ctrl + K`):** `cmdk` ile sıfır gecikmeli ürün, hizmet ve katalog araması.
- **IP Tabanlı Otomatik Çoklu Dil Desteği:**
  - Üst barda `TR`, `EN` ve `DE` hızlı geçiş butonları.
  - İlk ziyarette IP ülkesine göre otomatik dil karşılama (`RU` Rusça, `CN` Çince, `AR` Arapça + otomatik RTL, `FR` Fransızca, `ES` İspanyolca, `IT` İtalyanca ve diğer ülkeler).
  - Elle seçilen dil `localStorage` üzerinden hatırlanır.
- **Mobil Alt Çekmece Navigasyonu:** `vaul` ile mobilde dokunmatik kaydırılabilir menü.
- **Teklif Formu, WhatsApp Aktarımı & Toast Bildirimleri:** `sonner` bildirimleriyle anında geri bildirim, tek tıkla iletişim bilgisi kopyalama ve doldurulan formu doğrudan WhatsApp hattına aktarma.

---

## Teknoloji Yığını

- **Çekirdek:** React 19 · TypeScript · Vite 8 · Tailwind CSS v4
- **UI & Etkileşim:** `@base-ui/react`, `cmdk`, `sonner`, `vaul`, `@number-flow/react`, `lucide-react`
- **Kalite Kontrol:** `oxlint`, TypeScript (`tsc -b`)

---

## Klasör Yapısı

```text
├── index.html
├── package.json
├── vite.config.ts
├── public/
│   ├── favicon.png
│   └── assets/
│       ├── images/        # Logo, stüdyo ürün görselleri ve katalog kapağı
│       ├── pdfs/          # Genel e-Katalog + 5 ürün serisi PDF'leri
│       └── videos/        # Hero arka plan CNC videosu
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── components/
    │   ├── CommandMenu.tsx
    │   ├── HeroSpecBar.tsx
    │   ├── MobileNavDrawer.tsx
    │   ├── ProductDetailDialog.tsx
    │   ├── ProductsCarousel.tsx
    │   └── QuoteSection.tsx
    ├── data/
    │   ├── translations.ts
    │   └── extraTranslations.ts
    └── lib/
        └── locale.ts
```

---

## Kurulum ve Çalıştırma

```bash
# Bağımlılıkları kur
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Statik analiz (lint)
npm run lint

# Üretim derlemesi (dist/)
npm run build

# Üretim derlemesini önizle
npm run preview
```

---

## İletişim

- **Adres:** Çamlıtepe Cd. No:294, 06165 Siteler / Altındağ / Ankara
- **Mobil & WhatsApp:** +90 (533) 727 35 24
- **Sabit Hat:** +90 (312) 351 10 29
- **Instagram:** [@bilkeskesici](https://www.instagram.com/bilkeskesici/)
- **E-Posta:** info@bilkes.com.tr
