# BİLKЕS Kesici Takım — Modern Endüstriyel Web Sitesi

<p align="center">
  <img src="assets/images/logo.png" alt="Bilkes Kesici Takım Logo" width="340">
</p>

<p align="center">
  <strong>Ahşap, PVC ve Alüminyum Sanayisi İçin Yüksek Hassasiyetli Kesici Takım Mühendisliği</strong><br>
  <em>Ankara Siteler merkezli endüstriyel kesici takım üreticisi Bilkes Kesici Takım İmalat San. Tic. Ltd. Şti. için modern, performans odaklı ve iki dilli kurumsal web arayüzü.</em>
</p>

---

## 📌 Proje Genel Bakışı

Bu proje; **Bilkes Kesici Takım**'ın mevcut kurumsal kimliği ve marka renkleri (Derin Lacivert `#13265f` ve Endüstriyel Kırmızı `#8f110d`) temel alınarak, İsviçre/Alman endüstriyel mühendislik tasarım prensipleriyle (Swiss Precision UI) sıfırdan geliştirilmiştir. Eski sitede yer alan hantal çerçeveler, kopuk dil servisi ve mobil uyumsuzluklar giderilmiş; yerine yüksek dönüşüm odaklı B2B bir deneyim inşa edilmiştir.

---

## ✨ Öne Çıkan Özellikler

### 1. 🎬 Tam Ekran Video Karşılama (Hero Section)
* **Otomatik Döngü (Looping Video):** `assets/videos/bilkes-hero.mp4` dosyası arka planda sessiz ve akıcı bir döngüde oynatılır.
* **Mimari Karartma Katmanı (Directional Scrim):** Soldan sağa açılan özel degrade sayesinde sol taraftaki tipografi ve aksiyon butonları jilet gibi net okunurken, sağ tarafta CNC üretim videosu tüm canlılığıyla izlenebilir.
* **Teknik Özet Şeridi:** Hero alanının tabanında PCD, Sektörler, Servis ve Deneyim metriklerini listeleyen 4 sütunlu teknik veri bandı.

### 2. ⚙️ Akıllı Ürün Karuseli (Precision Vitrine Carousel)
* **5 Ana Ürün Serisi:**
  1. `CAT-01 · PCD` — DİA Kesici Takımlar (Polikristalin Elmas)
  2. `CAT-02 · INSERT` — Takma Uçlu Kesici Takımlar
  3. `CAT-03 · HM BORE` — Göbekli Hard Metal Kesici Takımlar
  4. `CAT-04 · HM SHANK` — Saplı Hard Metal Kesici Takımlar
  5. `CAT-05 · SOLID` — Karbür Freze Kesici Takımlar
* **Otomatik Sağa Kayma:** Sayfa açıldığında karusel kendiliğinden 3 saniyede bir sağa doğru yumuşak adımlarla akar.
* **Fareyle Üzerine Gelince Durma (Hover Pause):** Farenizi ürünlerin üzerine getirdiğiniz anda akış anında durur ve durum rozeti *"Duraklatıldı · Yön tuşları aktif"* moduna geçer.
* **Tam Klavye ve Buton Kontrolü:** Karuselin kenarlarındaki ok butonlarıyla (`❮` / `❯`) veya klavyenizin **Sol (`←`) / Sağ (`→`)** yön tuşlarıyla ürünler arasında serbestçe gezinebilirsiniz.

### 3. 🌐 F5 Gerektirmeyen Anlık Dil Desteği (TR / EN)
* Harici veya yerel geliştirme sunucusuna (`localhost:5503`) bağımlılık olmadan, tarayıcıda sıfır gecikmeyle çalışan yerleşik yerelleştirme modülü.
* `TR` / `EN` butonuna basıldığı anda sayfa yenilenmeden başlıklar, kart açıklamaları, filtreleme, form etiketleri, placeholder'lar, açılır menüler ve sekme başlığı anında güncellenir.

### 4. 🔍 Canlı Arama Modalı (`Ctrl + K`)
* Üst bardaki arama butonuna tıklandığında veya klavyeden `Ctrl + K` (Mac: `Cmd + K`) kısayolu ile açılan hızlı arama modalı.
* Ürün serileri, e-Katalog ve bileme hizmetleri arasında anlık canlı filtreleme yapar.

### 5. 📋 İnteraktif Teklif Formu & WhatsApp Entegrasyonu
* Müşterilerin işlenen malzeme türü (Ahşap, PVC, Alüminyum, Kompozit) ve hizmet türü seçerek doğrudan teknik teklif isteyebileceği form.
* Form gönderildiğinde girilen tüm ölçü ve bilgileri otomatik olarak biçimlendirilmiş bir WhatsApp mesajına dönüştürerek doğrudan firma yetkilisine aktarabilme desteği.

---

## 🎨 Tasarım Sistemi & Renk Paleti

| Token | Değer | Kullanım Alanı |
|---|---|---|
| `--navy-deep` | `#0b1636` | Arka planlar, kart zeminleri, derin kontrast |
| `--navy-brand` | `#13265f` | Kurumsal BİLKЕS laciverti, buton ve başlıklar |
| `--crimson` | `#8f110d` | Eylem butonları (CTA), lazer vurgu çizgileri, rozetler |
| `--surface-light` | `#f4f5f7` | Soğuk endüstriyel açık zemin |
| `--surface-white` | `#ffffff` | Kart iç çerçeveleri, form zeminleri |
| `--ink-primary` | `#0f172a` | Okunabilir ana gövde metinleri |

* **Tipografi:** 
  * `Space Grotesk` — Display & Manşetler
  * `Plus Jakarta Sans` — Gövde ve Paragraf Metinleri
  * `JetBrains Mono` — Kodlar, Kategori Rozetleri ve Ölçüm Metrikleri
* **İkonografi:** Phosphor Icons (Sıfır emoji, endüstriyel vektör disiplini).

---

## 📂 Klasör ve Dosya Yapısı

```
bilkes-web/
├── index.html                  # Ana sayfa şablonu (Semantik HTML5 & A11y)
├── README.md                   # Proje tanıtım ve dokümantasyon dosyası
├── .gitignore                  # Git hariç tutma kuralları
├── css/
│   └── style.css               # Mimari CSS, CSS Custom Properties, Responsive kurallar
├── js/
│   ├── main.js                 # Karusel mantığı, Ctrl+K arama, teklif formu, menü kontrolleri
│   └── i18n.js                 # Anlık çalışan iki dilli (TR/EN) sözlük ve çeviri motoru
└── assets/
    ├── images/                 # Logo ve ürün görselleri
    │   ├── logo.png            # Orijinal Bilkes logosu
    │   ├── hero-poster.svg     # Video yüklenene kadar gösterilen teknik görsel kapak
    │   ├── dia_kesici_takimlar_page-0001.jpg
    │   ├── takma_uclu_kesici_takimlar_page-0001.jpg
    │   ├── gobekli_hard_metal_kesici_takimlar_page-0001.jpg
    │   ├── sapli_hard_metal_kesici_takimlar_page-0001.jpg
    │   └── karbur_freze_kesici_takimlar_page-0001.jpg
    └── videos/
        ├── bilkes-hero.mp4     # Hero alanında dönen tam ekran CNC arka plan videosu
        └── README.md           # Video entegrasyon talimatları
```

---

## 🚀 Yerel Olarak Çalıştırma

Projeyi herhangi bir statik sunucuyla anında başlatabilirsiniz:

```bash
# Proje dizinine gidin
cd bilkes-web

# Python ile yerel sunucu başlatın
python3 -m http.server 8080
```

Tarayıcınızda açın:
```
http://localhost:8080
```

---

## 🏢 Kurumsal İletişim Bilgileri

* **Firma Unvanı:** Bilkes Kesici Takım İmalat San. Tic. Ltd. Şti.
* **Fabrika & Adres:** Çamlıtepe Cd. No:294, 06165 Siteler / Altındağ / Ankara
* **Mobil & WhatsApp:** +90 (533) 727 35 24
* **Sabit Hat:** +90 (312) 351 10 29
* **E-Posta:** info@bilkes.com.tr
* **Instagram:** [@bilkeskesici](https://www.instagram.com/bilkeskesici/)

---

## 📄 Lisans ve Haklar
© 2026 **Bilkes Kesici Takım İmalat San. Tic. Ltd. Şti.** Tüm hakları saklıdır.
