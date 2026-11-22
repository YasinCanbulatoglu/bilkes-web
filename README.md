# Bilkes Kesici Takım - Web Sitesi Prototipi

Bu proje, **Bilkes Kesici Takım İmalat San. Tic. Ltd. Şti.** için kurumsal renk kimliği (derin lacivert, BİLKЕS kırmızısı, çelik grisi) korunarak ve önceki web sitesindeki tüm teknik/tasarım hataları düzeltilerek geliştirilmiş yüksek performanslı modern bir prototiptir.

---

## 🚀 Projeyi Çalıştırma

Terminalden proje dizininde bir web sunucusu başlatabilirsiniz:

```bash
cd /home/scr4pp3r/.gemini/antigravity/scratch/bilkes-web
python3 -m http.server 8080
```
Ardından tarayıcınızdan `http://localhost:8080` adresine gidebilirsiniz.

---

## 🎬 Arka Plan Videosunu Ekleme

Projede hero (karşılama) alanında tam ekran arka plan videosu oynatıcı hazır olarak yapılandırılmıştır.

Video dosyanızı eklemek için:
1. MP4 formatındaki video dosyanızı adlandırın: `bilkes-hero.mp4`
2. Şu dizine kopyalayın: `assets/videos/bilkes-hero.mp4`

*(Video henüz eklenmediğinde sistem otomatik olarak şık endüstriyel görsel fallback katmanını gösterir; sayfa asla kırılmaz.)*

---

## 🛠️ Düzeltilen Hatalar ve Eklenen Yeni Özellikler

1. **Tam Ekran Hero Video:** Kontrast koruyucu endüstriyel degrade katmanıyla metinlerin her zaman net okunmasını sağlayan video karşılama alanı.
2. **Kopuk Dil Servisi Düzeltildi:** `localhost:5503` hatası veren harici çeviri kodu kaldırılarak, tarayıcıda sıfır gecikmeyle çalışan saf Türkçe / İngilizce (TR/EN) dil anahtarı kuruldu.
3. **Kusursuz Mobil Menü:** Açıldığında zarifçe 'X' kapatma butonuna dönüşen, link tıklandığında yumuşakça ilgili bölüme kayan mobil navigasyon.
4. **İşlevsel Hızlı Arama (Ctrl+K):** Arama ikonuna tıklandığında veya `Ctrl+K` tuş kombinasyonunda açılan, ürün ve hizmetleri anında listeleyen arama modalı.
5. **Milimetrik Hizalı Ürün Kartları:** 5 ürün kategorisinde metin uzunluğu fark etmeksizin tüm butonlar kartların alt kenarına sabitlendi.
6. **İnteraktif Teklif Formu & WhatsApp Entegrasyonu:** Malzeme türü (Ahşap, PVC, Alüminyum) ve hizmet seçimi içeren teklif formu. Form gönderildiğinde doğrudan WhatsApp mesajına dönüştürebilme yeteneği.
7. **Kurumsal & Yasal Uyum:**
   - `<html lang="tr">` tanımlandı.
   - Footer ve iletişimdeki mükerrer sabit telefon silindi.
   - Hukuki unvan `Ltd. Şti.` olarak düzeltildi.
   - Instagram, WhatsApp ve iletişim kanalları doğrudan tıklandığında çalışır hale getirildi.
