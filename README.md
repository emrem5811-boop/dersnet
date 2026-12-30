# Ders Net

5, 6, 7 ve 8. sınıflar için konu kartları, mini testler, konu anlatım videosu arama bağlantıları ve kalıcı giriş/kayıt ekranı içeren responsive eğitim platformu.

## Özellikler
- Bir kez giriş/kayıt sonrası tekrar sormayan oturum yönetimi (`localStorage`)
- 5, 6, 7 ve 8. sınıf seçimi
- Matematik, Türkçe, Fen Bilimleri, Sosyal Bilgiler ve İngilizce içerikleri
- Konu bazlı 3 soruluk mini testler ve anında geri bildirim
- Konu anlatımı videoları için YouTube arama bağlantıları
- Konu arama, mobil menü ve erişilebilir mobil uyumlu tasarım
- Harici kütüphane veya sunucu gerektirmez

## Yerelde çalıştırma
`index.html` dosyasını bir tarayıcıda açabilir veya basit bir yerel sunucu başlatabilirsin:

```bash
python3 -m http.server 8080
```

## GitHub Pages ile yayınlama
1. GitHub hesabına giriş yap.
2. **New repository** seçeneğiyle `ders-net` adında bir depo oluştur.
3. `index.html`, `styles.css`, `app.js`, `.gitignore` ve `README.md` dosyalarını deponun ana dizinine yükle.
4. Depoda **Settings → Pages** bölümüne gir.
5. **Deploy from a branch** seç; Branch olarak `main`, klasör olarak `/ (root)` seçip **Save** düğmesine bas.
6. Birkaç dakika sonra adresin hazır olur: `https://KULLANICI-ADIN.github.io/ders-net/`

## Notlar
- Giriş/kayıt sistemi tamamen tarayıcı içi (`localStorage`) çalışır; bu sayede GitHub Pages gibi statik ortamlarda sunucusuz olarak çalışır ve bir kez giriş yaptıktan sonra bir daha sorulmaz.
- Video düğmeleri YouTube'da ilgili sınıf ve konu için arama açar.
