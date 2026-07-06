# Canik Psikoteknik Merkezi

Statik web sitesi — HTML5, Tailwind CSS, DaisyUI. Cloudflare Pages ile uyumludur.

## Geliştirme

```bash
npm install
npm run dev
```

CSS değişikliklerini `dist/` klasörüne derler (watch modu). HTML/JS değişiklikleri kaynak dosyalarda yapılır.

Tam build:

```bash
npm run build
```

Yerel önizleme:

```bash
npm run preview
```

Ardından tarayıcıda `http://localhost:8080` adresini açın.

## Yapılandırma

İletişim bilgilerini `js/config.js` dosyasında güncelleyin:

- Telefon numarası
- WhatsApp numarası
- Tam adres
- Çalışma saatleri
- Google Maps embed URL (isteğe bağlı)

## Cloudflare Pages Dağıtımı

1. Depoyu GitHub/GitLab'a yükleyin.
2. Cloudflare Dashboard → Pages → Create a project.
3. Ayarlar:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version:** 18 veya üzeri
4. Özel alan adı: `canikpsikoteknik.com`

## Dosya Yapısı

```
├── index.html          # Kaynak — ana sayfa
├── src/input.css       # Tailwind kaynak dosyası
├── js/
│   ├── config.js       # Site yapılandırması
│   └── main.js         # Etkileşimler
├── assets/favicon.svg
├── _headers            # Cloudflare güvenlik başlıkları
├── scripts/build.js    # Build scripti
├── tailwind.config.js
└── dist/               # Build çıktısı (deploy edilen klasör)
    ├── index.html
    ├── css/styles.css
    ├── js/
    ├── assets/
    └── _headers
```
