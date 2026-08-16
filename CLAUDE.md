# Proje: En Sevdiğim Türk Yemekleri

Basit, tek sayfalık, mobil uyumlu bir web sitesi. Sıcak renkli (kırmızı/turuncu), canlı ve modern tasarım.

## İçerik
5 yemek kartı — her biri gerçek görsel, isim, kısa açıklama ve emoji rozeti içerir:
Kebap 🍢, Mantı 🥟, Lahmacun 🫓, Menemen 🍳, Baklava 🍯.

## Tasarım
- Kırmızı → turuncu gradient arka plan ve başlık/buton renkleri.
- Yemek kartlarında hover efekti: kart yukarı kalkar/büyür, görsel yakınlaşır, emoji rozeti döner.
- Her kartta Wikimedia Commons'tan alınmış, serbest lisanslı (CC BY-SA / GFDL) gerçek yemek fotoğrafı (500px thumbnail, hızlı yükleme için küçük dosya boyutu).
- Mobilde kartlar tek sütuna düşer (responsive grid).

## Etkileşim
"Bugün Ne Yesem?" butonu:
- %90 ihtimalle rastgele bir yemek kartını öne çıkarır ve o karta scroll eder.
- %10 ihtimalle şaka amaçlı "bok ye" mesajı gösterir.

## Dosya yapısı
- `index.html` — sayfa iskeleti, hero bölümü, yemek kartları grid'i (görsel + emoji + açıklama).
- `style.css` — sıcak renk paleti, gradient'ler, kart/buton hover animasyonları, responsive grid.
- `script.js` — "Bugün Ne Yesem?" buton mantığı (rastgele seçim + %10 şaka ihtimali).

## Dağıtım
GitHub reposu: `alieroglua/turk-yemekleri-sitesi`, `main` branch.
