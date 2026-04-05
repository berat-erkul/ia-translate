# AI Translate / Synonym Visual Vocabulary — Proje Rehberi

Bu dosya, bu repoda çalışan yapay zekâ asistanlarına (Claude, Cursor vb.) yönelik kalıcı bağlamdır. Kullanıcı talimatlarıyla çelişirse kullanıcı talimatı önceliklidir.

## İlerleme

| Oturum | Durum | Özet |
|--------|--------|------|
| 1 | Tamam | Next.js App Router, SearchBar, tema, README |
| 2 | Sırada | Datamuse + dairesel 6 kelime UI |
| 3 | Bekliyor | Görsel API, `next/image` |
| 4 | Bekliyor | Cila, a11y, Vercel deploy |
| 5 | İsteğe bağlı | Önbellek, PWA, analitik |

## Ürün özeti

Kullanıcı ortada İngilizce bir kelime arar; etrafında **6 eş anlamlı/yakın anlamlı** kelime dairesel yerleşir; her kelimenin altında **ilgili görsel** gösterilir (Session 3).

## Teknoloji yığını (güncel, önerilen)

| Katman | Seçim | Not |
|--------|--------|-----|
| Framework | **Next.js** (App Router) | Route Handlers, `next/image`, Vercel |
| Dil | **TypeScript** (strict) | |
| Stil | **Tailwind CSS** | Projeyle uyumlu sürüm |
| Dağıtım | **Vercel** | Env: Dashboard → Project → Settings |
| Paket yöneticisi | **npm** (bu repo) veya pnpm | `package-lock.json` var → npm |

## Dış servisler

- **Session 2 — Kelimeler:** [Datamuse API](https://www.datamuse.com/api/)  
  - Örnek: `https://api.datamuse.com/words?rel_syn=word&max=6` (eş anlamlı)  
  - Yedek veya tamamlayıcı: `ml=` (anlamca benzer), `rel_trg=` vb. — dokümante et.
- **Session 3 — Görseller:** Unsplash veya Pexels API; anahtar **sadece sunucuda**.

API anahtarları **asla** client bundle’a girmemeli. İstekler `app/api/...` Route Handler üzerinden.

## Ortam değişkenleri

`.env.local` (git’e girmez). Session 2 için Datamuse genelde anahtarsız; Session 3 için örn. `PEXELS_API_KEY` veya `UNSPLASH_ACCESS_KEY`.

Asistan: `.env` dosyalarını okuma; `env` / `printenv` çalıştırma.

## Kod ilkeleri

1. Sunucuda gizli bilgi; istemci yalnızca UI.
2. Boş / hata / yavaş ağ için kullanıcı mesajı.
3. Erişilebilirlik: klavye, odak, anlamlı `alt` (Session 3).
4. Gereksiz refactor yok; oturum kapsamına sadık kal.

## Mevcut dosyalar (Session 1 sonrası)

- `app/layout.tsx`, `app/page.tsx`, `app/globals.css`
- `components/SearchBar.tsx` — Session 2’de burada veya yeni bileşende sonuç alanı genişletilir
- `app/api/synonyms/route.ts` — **Session 2’de eklenecek** (GET veya POST; query body/query param)

## Oturum 2 — Hedef teknik çıktı

1. `GET /api/synonyms?q=...` (veya POST): Datamuse’ten en fazla **6** kelime; normalize et, tekrar ve aranan kelimeyi ele.
2. Yeni bileşen (örn. `SynonymRadial`): merkezde aranan kelime, etrafında 6 slot — **CSS** (`transform: rotate` + child `rotate` tersi) veya SVG; responsive.
3. `SearchBar` (veya `page`): fetch `/api/synonyms`, loading + error state.
4. `npm run build` ve `npm run lint` temiz.

## Oturum 2 — Claude / Cursor için yapıştırılabilir promptlar

Aşağıdaki blokları yeni sohbette sırayla veya tek mesajda birleştirerek kullan.

### Prompt 2A — API

```
@claude.md dosyasını oku; bu repo Session 1 tamamlandı.

Görev: app/api/synonyms/route.ts ekle. GET ile query parametresi q alsın (trim, boşsa 400). Sunucudan Datamuse çağır: önce rel_syn, yeterli sonuç yoksa ml (means like) ile tamamla; toplam en fazla 6 benzersiz kelime döndür (küçük harf normalize, aranan kelimeyi ve tekrarları çıkar). JSON: { center: string, synonyms: string[] }. Hata durumunda uygun status ve mesaj. API anahtarı gerektirmeyen endpoint kullan.
```

### Prompt 2B — Daire UI + bağlama

```
Aynı projede @claude.md: Session 2 devam.

SynonymRadial adında bir client (veya server+client ihtiyacına göre) bileşen yaz: ortada büyük center kelime, etrafında tam 6 pozisyon (kelime yoksa o slot “—” veya gizli). Kelimeler dairesel dizilsin; mobilde taşma olmasın. SearchBar veya page.tsx: form submit sonrası /api/synonyms?q=... fetch, loading spinner veya metin, hata mesajı. Mevcut Tailwind/Geist stiline uy.
```

### Prompt 2C — Doğrulama

```
Build ve lint çalıştır (npm run build, npm run lint), hataları düzelt. Kısaca özet: hangi dosyalar, nasıl test edilir (örnek kelime).
```

---

## Vercel

[vercel.com/docs](https://vercel.com/docs) — Import Git repo, env değişkenleri, deploy.

## Dil

Kullanıcı Türkçe konuşuyorsa açıklamalar Türkçe; kod ve commit mesajları repo dilinde tutarlı olsun (İngilizce veya Türkçe).
