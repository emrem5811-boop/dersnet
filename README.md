# Ders Net

5, 6, 7 ve 8. sınıflar için konu kartları, mini testler ve konu anlatım videosu arama bağlantıları içeren responsive eğitim platformu.

## Özellikler
- 5, 6, 7 ve 8. sınıf seçimi
- Matematik, Türkçe, Fen Bilimleri, Sosyal Bilgiler ve İngilizce içerikleri
- Konu bazlı 3 soruluk mini testler ve anında geri bildirim
- Konu anlatımı videoları için YouTube arama bağlantıları
- Konu arama, mobil menü ve mobil uyumlu tasarım
- Harici kütüphane veya sunucu gerektirmez

## Yerelde çalıştırma
`index.html` dosyasını tarayıcıda açman yeterli.

## GitHub Pages ile yayınlama
1. GitHub hesabına giriş yap.
2. **New repository** seçeneğiyle `ders-net` adında bir depo oluştur.
3. Bu klasördeki `index.html`, `styles.css`, `app.js` ve `README.md` dosyalarını deponun ana dizinine yükle.
4. Depoda **Settings → Pages** bölümüne gir.
5. **Deploy from a branch** seç; Branch olarak `main`, klasör olarak `/ (root)` seçip **Save** düğmesine bas.
6. Birkaç dakika sonra GitHub Pages adresin hazır olur: `https://KULLANICI-ADIN.github.io/ders-net/`

## İçerik notu
Bu sürüm örnek mini test sorularıyla çalışır. Video düğmeleri YouTube'da ilgili sınıf ve konu için arama açar; belirli bir video veya kanalın varlığını garanti etmez. Müfredat ve soru içeriklerini öğretmen kontrolünden geçirerek genişletebilirsin.


## Yeni sürüm notları
- Kayıt/profil penceresi demo amaçlıdır. Yalnızca ad ve e-posta tarayıcıdaki localStorage alanında tutulur; parola alınmaz. Bu gerçek kullanıcı doğrulama sistemi değildir.
- Ders Net Asistan temel matematik ifadelerini tarayıcı içinde hesaplar. Genel amaçlı bir yapay zekâ değildir.
- Gerçek üyelik için Firebase Authentication veya Supabase Auth gibi bir kimlik doğrulama servisi; gerçek AI için de API anahtarını tarayıcıdan gizleyen bir backend gerekir. GitHub Pages yalnızca statik site barındırır. API anahtarını `app.js` içine kesinlikle koyma.

## Gerçek yapay zekâ bağlantısı
Bu projede güvenli AI sunucusu henüz kurulmamıştır. Bunu tamamlamak için bir backend (ör. ayrı bir sunucu/Function) kurulmalı, AI sağlayıcısının anahtarı sunucuda gizli ortam değişkeni olarak tutulmalı ve ön yüz yalnızca bu sunucuya istek göndermelidir. Anahtar veya parola GitHub deposuna yüklenmemelidir.
