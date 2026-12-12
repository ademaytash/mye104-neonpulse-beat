# NeonPulse Beat (MYE104 Ödev 1)

Yapay zekâ destekli modern yazılım geliştirme dersi kapsamında geliştirilmiş, **Expo Go** ve **Supabase** tabanlı ritim oyunudur.

## Özellikler
- **Tek Dosya Mimarisi:** Tüm oyun motoru, HTML5 Canvas arayüzü ve Web Audio API ses sentezleyicisi tek bir `App.js` dosyası içinde `react-native-webview` ile çalışır.
- **Ritim ve Oynanış:** 3 farklı zorluk seviyesinde (Neon Breeze, Cyber Sakura, Midnight Rush) BPM senkronizasyonlu tıklama (Hit Circle) ve sürükleme (Slider) mekanikleri sunar.
- **Supabase Liderlik Tablosu:** Oyun sonu skorları, maksimum kombo ve isabet oranları `osu_skorlar` tablosuna kaydedilir ve en yüksek 10 skor canlı olarak listelenir.

## Çalıştırma ve Snack Linki
- **Expo Snack Linki:** https://snack.expo.dev/@ademaytash/osu  
- **Telefonda Test:** Yukarıdaki Snack linkini açıp **My Device** sekmesindeki QR kodu **Expo Go** uygulamasıyla okutarak oynayabilirsiniz.
