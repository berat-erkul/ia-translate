# AI Translate / Synonym Visual Vocabulary — Proje Rehberi

Bu dosya, bu repoda çalışan yapay zekâ asistanlarına (Claude, Cursor vb.) yönelik kalıcı bağlamdır. Kullanıcı talimatlarıyla çelişirse kullanıcı talimatı önceliklidir.

## Yeni terminal / yeni Claude oturumu (önemli)

Her **büyük oturumda** (Session 2, Session 3…) genelde **Ctrl+C** ile Claude’u kapatıp **yeni terminal** açıyorsun; önceki sohbet **taşınmaz**. Cursor’daki `@dosya` ile bağlama dayanma.

**Her yeni Claude çalıştırmasında şunu yap:**

1. Terminalde repo köküne gir: `cd .../ai-translate` (kendi yolun).
2. **İlk kullanıcı mesajında** şunu söyle: *“Önce bu repodaki `CLAUDE.md` dosyasını baştan sona oku.”* (Claude Code dosyayı tool ile okuyabiliyorsa bırak okusun; okuyamıyorsan dosyanın içeriğini yapıştır.)
3. Sonra ilgili **Session prompt**unu (aşağıdaki blokları) yapıştır.

Aynı Claude oturumu içinde 2–3 takip mesajı gönderebilirsin; **yeni terminal açtıysan** mutlaka tekrar 1–2–3.

## İlerleme

| Oturum | Durum | Özet |
|--------|--------|------|
| 1 | Tamam | Next.js App Router, SearchBar, tema, README |
| 2 | Tamam | Datamuse + dairesel 6 kelime UI |
| 3 | Tamam | Pexels görsel API, `next/image`, dairesel görseller |
| 4 | Sırada | Cila, a11y, Vercel deploy |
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

## Oturum 2 — Yeni terminalde tek seferde (önerilen)

Aşağıdaki bloğu **yeni terminalde** Claude’a yapıştır. İlk satırdaki “CLAUDE.md oku” adımı bu dosyayla aynı oturumda verilir; `@` kullanma.

### Session 2 — tam prompt (yapıştır)

```
Türkçe yanıt ver. Bu repoda önce CLAUDE.md dosyasını baştan sona oku.

Session 2 görevleri (sırayla, tek oturumda bitir):

1) API: app/api/synonyms/route.ts ekle. GET, query q (trim; boşsa 400). Datamuse: önce rel_syn, yetmezse ml ile tamamla. En fazla 6 benzersiz kelime; küçük harf normalize; aranan kelime ve tekrarları çıkar. JSON: { center: string, synonyms: string[] }. Hata için uygun HTTP status ve mesaj. Anahtarsız Datamuse URL kullan.

2) UI: components/SynonymRadial.tsx — ortada center kelime, etrafında 6 slot (dairesel yerleşim, CSS transform veya SVG); kelime yoksa slot placeholder veya gizle. Mobil uyumlu.

3) SearchBar (ve gerekirse page): submit sonrası /api/synonyms?q=... fetch; loading ve error göster; sonucu SynonymRadial’a ver. Mevcut Tailwind/Geist stiline uy.

4) npm run build ve npm run lint çalıştır, hataları düzelt. Kısa özet: dosyalar + örnek test kelimesi.
```

### Aynı Session 2’yi yarıda bıraktıysan (yeni terminal)

```
Türkçe yanıt ver. CLAUDE.md dosyasını oku. Session 2’nin kalanını tamamla: git status ve dosyalara bak; eksik API, SynonymRadial veya SearchBar entegrasyonunu bitir; npm run build && npm run lint temiz olsun.
```

### İsteğe bağlı — sadece aynı Claude oturumu içinde böl

Önceki mesajlar hâlâ açıkken sırayla: (1) sadece API route, (2) SynonymRadial + bağlama, (3) build/lint. **Yeni terminal açtıysan** yukarıdaki “tam prompt” veya “yarıda kaldıysan” bloğunu kullan.

---

## Oturum 3 — Görseller (yeni terminalde tek seferde)

### Session 3 — tam prompt (yapıştır)

```
Türkçe yanıt ver. Önce bu repodaki CLAUDE.md dosyasını baştan sona oku.

Session 3 görevleri:

1) Sunucu: app/api/image/route.ts (veya kelime başına /api/images) — query ile İngilizce kelime al; Pexels veya Unsplash resmi API ile o kelimeye uygun bir görsel URL’si döndür. API anahtarı sadece process.env (ör. PEXELS_API_KEY veya UNSPLASH_ACCESS_KEY); istemciye anahtar sızdırma.

2) .env.example ekle (gerçek anahtar yazma, sadece değişken isimleri). README’de: .env.local oluştur, Vercel’de env ekle.

3) UI: Her eş anlamlı kelimenin altında next/image ile küçük görsel; merkez kelime için isteğe bağlı. Yükleme/hata/boş sonuçta placeholder veya metin. anlamlı alt metin (kelime + “illustration” vb.).

4) Gerekirse istekleri seri yerine makul şekilde topla veya basit cache (opsiyonel); rate limit için kullanıcıya kısa mesaj.

5) npm run build && npm run lint temiz. Özet: env isimleri, test kelimesi.
```

### Session 3 — yarıda kaldıysan (yeni terminal)

```
Türkçe yanıt ver. CLAUDE.md oku. Session 3 görsel API + next/image kısmını tamamla; git status ile eksikleri bul; build ve lint geçsin.
```

---

## Oturum 4 — Cila ve Vercel (yeni terminalde tek seferde)

### Session 4 — tam prompt (yapıştır)

```
Türkçe yanıt ver. Önce CLAUDE.md dosyasını baştan sona oku.

Session 4 görevleri:

1) UX: mobilde daire düzeni taşmasın; hafif geçiş (transition) abartısız. Loading/error metinleri kullanıcı dostu.

2) Erişilebilirlik: odak sırası, aria-label, klavye ile arama; görsellerde anlamlı alt.

3) SEO/metadata: app/layout.tsx veya page’de title, description; Open Graph basit.

4) README: GitHub → Vercel Import adımları, gerekli env değişkenleri listesi, production build komutu.

5) npm run build && npm run lint. Kısa deploy checklist özeti.
```

### Session 4 — yarıda kaldıysan (yeni terminal)

```
Türkçe yanıt ver. CLAUDE.md oku. Session 4 kalanını bitir: a11y, metadata, README/Vercel, build/lint.
```

---

## Oturum 5 — İsteğe bağlı (yeni terminalde)

### Session 5 — tam prompt (yapıştır)

```
Türkçe yanıt ver. Önce CLAUDE.md dosyasını oku.

Session 5 (isteğe bağlı iyileştirmeler — hepsini veya bir kısmını seç):

- Aynı kelime için kısa süreli önbellek (memory veya basit Map; üretimde dikkat).
- Basit rate limiting mesajı / istek sayacı UI’da.
- PWA manifest veya “Add to Home” için minimal dokunuş (scope küçük tut).
- Türkçe arayüz metinleri (i18n ağır olmadan) veya analytics hook placeholder.

Değişiklikleri README’de not et. npm run build && npm run lint.
```

---

## Vercel

[vercel.com/docs](https://vercel.com/docs) — Import Git repo, env değişkenleri, deploy.

## Dil

Kullanıcı Türkçe konuşuyorsa açıklamalar Türkçe; kod ve commit mesajları repo dilinde tutarlı olsun (İngilizce veya Türkçe).
