# MYE104 Ödev 1 - Yapay Zekâ Promptları ve Hata Çözümleri

## Kullanılan Yapay Zekâ Modelleri (LLM)
- **Claude AI:** İlk sürüm `App.js` mimarisinin, Web Audio API ses sentezleyicisinin, HTML5 Canvas arayüzünün ve Supabase CDN entegrasyonunun oluşturulması.
- **Gemini:** Oynanış mekaniklerinin geliştirilmesi (BPM & AudioContext ritim senkronizasyonu, osu! Slider sürükleme mekaniği) ve hata ayıklama.

---

## Sırasıyla Kullanılan Promptlar

### 1. Prompt (İlk Sürüm - Claude AI)
> Expo Snack (snack.expo.dev) üzerinde Expo Go ile hem mobil dokunmatik ekranda hem de web tarayıcısında (mouse sol tık) sorunsuz çalışacak, osu! tarzı bir ritim oyunu geliştirmeni istiyorum.
>
> TEKNİK VE MİMARİ ZORUNLULUKLAR:
> 1. Tüm kod TEK BİR `App.js` dosyası içinde olmalıdır. Başka hiçbir dosya veya bileşen oluşturma.
> 2. Oyunun tüm arayüzü, HTML5 Canvas çizimleri, CSS stilleri ve JavaScript oyun mantığı `App.js` içine bir template literal (string) olarak gömülmeli ve `react-native-webview` bileşeni (`<WebView originWhitelist={['*']} source={{ html: HTML_CONTENT }} ... />`) ile tam ekran gösterilmelidir.
> 3. Harici hiçbir MP3 veya ses dosyası linki kullanma. Müzikleri ve tıklama efektlerini (hitsound) tamamen tarayıcı içi Web Audio API kullanarak gerçek zamanlı ve ritme tam senkronize şekilde üret.
> 4. Supabase bağlantısı HTML içerisine CDN (`https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2`) üzerinden eklenmelidir.
> 5. Kodun en üstünde veya HTML scriptinin başında mutlaka şu iki yer tutucu sabit bulunsun:
>    `const SUPABASE_URL = 'SUPABASE_URL';`
>    `const SUPABASE_KEY = 'SUPABASE_KEY';`
>
> SUPABASE VERİTABANI YAPISI:
> - Tablo adı: `osu_skorlar`
> - Sütunlar: `oyuncu_adi` (text), `sarki_adi` (text), `puan` (integer), `maks_kombo` (integer), `isabet_orani` (numeric)
> - Oyun bittiğinde ekranda oyuncunun adını gireceği form çıksın ve "Skoru Kaydet" butonuna basınca `insert` ile veriyi göndersin.
> - Ana menüde ve oyun sonu ekranında "Liderlik Tablosu" bölümü olsun; en yüksek 10 skoru çekip göstersin.
>
> OYUN MEKANİKLERİ VE TASARIM (NeonPulse Beat):
> - Koyu arka planlı, siberpunk/neon pembe-turkuaz renk paletine sahip akıcı bir arayüz.
> - 3 şarkı seçeneği: Neon Breeze (Kolay - 105 BPM), Cyber Sakura (Orta - 128 BPM), Midnight Rush (Orta-Zor - 142 BPM).
> - Yaklaşan dış çember (Approach Circle) iç çembere oturduğunda zamanlamaya göre 300, 100, 50 veya Miss (X) puanlaması yapılsın.

### 2. Prompt (Ritim Senkronizasyonu ve Slider Mekaniği Ekleme - Gemini)
> Mevcut `App.js` kodunu koruyarak (tek dosya yapısı, WebView + Web iframe desteği ve Supabase `osu_skorlar` bağlantısı bozulmadan) oynanışı gerçek osu! standartlarına getirmek için şu 2 büyük güncellemeyi eksiksiz uygula:
> 1. KUSURSUZ RİTİM SENKRONİZASYONU (BPM VE AUDIO CLOCK KİLİTLEME): Her şarkı için sabit bir `BPM` ve `beatInterval = 60 / BPM` hesapla. Tüm notaların hedef vuruş zamanları (`targetTime`) tam olarak vuruş katlarına denk gelsin. Web Audio API'deki davul ve melodi notaları ile dış çemberin kapanma anı birebir aynı milisaniyeye denk gelsin.
> 2. OSU! SLIDER (SÜRÜKLEMELİ BUTON) MEKANİĞİ: Oyuna klasik tekli tıklama çemberlerinin yanına Slider (Sürüklemeli Nota) mekaniğini ekle. Oyuncu basılı tutarken top (Slider Ball) yol boyunca ilerlesin ve takip çemberi (Follow Circle) içinde bitiş noktasına kadar sürüklerse tam puan (300) kazansın.

---

## Karşılaşılan Hatalar ve Çözümleri

1. **Hata:** `React Native WebView does not support this platform.`
   - **Nedeni:** Expo Snack arayüzünde sağ üstteki önizleme sekmesi "Web" modundayken `react-native-webview` bileşeni tarayıcıda desteklenmediği için uyarı verdi.
   - **Çözümü:** `Platform.OS === 'web'` kontrolü eklenerek tarayıcı önizlemesinde `<iframe srcDoc={HTML_CONTENT} />` gösterilmesi, mobil cihazlarda (Expo Go - Android/iOS) ise zorunlu `<WebView>` bileşeninin çalışması sağlandı.

2. **Hata:** `ReferenceError: styles is not defined`
   - **Nedeni:** `App` bileşeni güncellenirken dosyanın en altındaki `StyleSheet.create` tanımı eksik kaldı.
   - **Çözümü:** Dosya sonuna `container` ve `web` stillerini içeren `const styles = StyleSheet.create(...)` bloğu yeniden eklendi.

3. **Hata / İyileştirme:** İlk sürümde notaların müzik ritmiyle tam örtüşmemesi ve sadece tekli tıklama bulunması
   - **Nedeni:** İlk algoritmada adım aralıklarının ritmik vuruşlarla gevşek bağlanması.
   - **Çözümü:** Nota haritası `songStartTime` ve `beatInterval = 60 / BPM` üzerine kilitlendi; ayrıca parmak/mouse ile takip edilebilen osu! Slider mekaniği eklendi.

4. **Güvenlik ve Veritabanı İzin Yapılandırması:**
   - **Uygulama:** Supabase üzerinde `osu_skorlar` tablosu için Row Level Security (RLS) aktif bırakıldı. Yalnızca `SELECT` ve `INSERT` politikaları ile `anon` rolüne `GRANT SELECT, INSERT` izinleri tanımlandı; `UPDATE` ve `DELETE` işlemleri engellendi.
