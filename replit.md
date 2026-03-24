# Komisyon Hesaplayıcı

Steam Topluluk Pazarı ve CSFloat arasındaki komisyon farklarını karşılaştıran bir web uygulaması.

## Özellikler

- Kullanıcı TL cinsinden bir satış fiyatı girer
- Steam (%15 kesinti) ve CSFloat (%2 kesinti) için ayrı ayrı hesaplama
- Komisyon tutarı ve net kazanç tablo halinde gösterilir
- İki platform arasındaki fark özet olarak sunulur

## Hesaplama Mantığı

- **Steam:** `Net Kazanç = Alıcı Fiyatı / 1.15` (alıcının ödediği fiyat üzerinden %15)
- **CSFloat:** `Net Kazanç = Satış Fiyatı × 0.98` (satış fiyatının %2'si kesinti)

## Teknik Yapı

- **Frontend:** React + TypeScript + Tailwind CSS + shadcn/ui
- **Backend:** Express.js
- **Port:** 5000

## Dosya Yapısı

- `client/src/pages/home.tsx` - Ana hesaplayıcı sayfası
- `client/src/App.tsx` - Uygulama router'ı
- `client/src/index.css` - Dark gaming teması (mavi/turuncu vurgu renkleri)
