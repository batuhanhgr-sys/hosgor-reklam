# HOŞGÖR REKLAM

Hoşgör Madeni Yağlar için tamamen kodla oluşturulmuş 30 saniyelik 2D çizgi film servis reklamı.

## İçerik
- 16:9 yatay sahne (1280×720), 30 saniye
- Aracın servise girişi ve hidrolik liftte yükselmesi
- Eski motor yağının boşaltılması
- Yağ filtresi ve hava filtresinin değiştirilmesi
- Yeni motor yağı doldurulması
- Aracın indirilmesi, ustanın el sallaması ve aracın çıkışı
- Harici görsel, ücretli API veya AI video kredisi gerekmez

## Çalıştırma
`index.html` dosyasını Chrome veya Edge ile açıp Oynat düğmesine basın.

## MP4 dışa aktarma (ücretsiz)
Node.js ve FFmpeg kurun. Ardından proje klasöründe:
```bash
npm install
npx playwright install chromium
npm run render
```
Çıktı: `output/hosgor-reklam.mp4`. Render işlemi yerel bilgisayarınızda gerçekleşir.
