# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proje Özeti

"En Sevdiğim Türk Yemekleri" — basit, tek sayfalık, mobil uyumlu bir web sitesi. Sıcak renkli (kırmızı/turuncu), canlı ve modern tasarım. Derleme aracı, paket yöneticisi veya bağımlılık yok: saf HTML/CSS/JS.

## Geliştirme

Build/lint/test aracı yok. `index.html` dosyasını doğrudan tarayıcıda açarak ya da basit bir statik sunucu ile (`npx serve .` gibi) çalıştırıp önizleyebilirsin.

## Mimari

Üç dosya birbirine sıkı bağlı:

- `index.html` — Sayfa iskeleti ve içerik. Her yemek kartı bir `<article class="card" data-food="...">` öğesidir; `data-food` niteliği `script.js` içindeki rastgele seçim mantığının okuduğu isimdir.
- `style.css` — Tema, `:root` içindeki CSS custom properties (`--accent`, `--accent-2`, `--accent-3`, `--bg-1/2`, vb.) üzerinden yönetilir; renk şemasını değiştirmek için bunları güncellemek yeterli. `.card.highlight` sınıfı, "Bugün Ne Yesem?" butonunun öne çıkardığı kartı vurgulamak için `.card:hover` stilleriyle aynı görsel dili (kalkma/büyüme + turuncu glow) tekrar kullanır. Grid, `repeat(auto-fit, minmax(240px, 1fr))` ile responsive; `480px` altında tek sütuna düşer.
- `script.js` — Tek bir click handler'ı: önce tüm kartlardan `highlight` sınıfını temizler, `%10` ihtimalle şaka mesajı gösterip çıkar, aksi halde `cards` NodeList'inden rastgele birini seçip `highlight` ekler ve `scrollIntoView` ile ona kaydırır.

Kart görselleri Wikimedia Commons'tan (CC BY-SA / GFDL), `upload.wikimedia.org` üzerinden `500px` thumbnail genişliğiyle çekiliyor — bu genişlik Wikimedia'nın izin verdiği önayarlı boyutlardan biri (rastgele genişlikler, ör. `800px`, HTTP 400 döner). Yeni bir yemek görseli eklerken aynı `/thumb/.../500px-{dosya adı}` deseni kullanılmalı.

## İçerik

5 yemek kartı: Kebap 🍢, Mantı 🥟, Köfte 🍖, Menemen 🍳, Baklava 🍯 — her biri gerçek görsel, isim, kısa açıklama ve emoji rozeti içerir.

## Dağıtım

GitHub reposu: `alieroglua/turk-yemekleri-sitesi`, `main` branch.

## Kurallar
Kod yazarken `RULES.md` dosyasındaki kurallara uy.
