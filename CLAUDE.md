# AI Translate / Synonym Visual Vocabulary — Proje Rehberi

Bu dosya, bu repoda çalışan yapay zekâ asistanlarına (Claude, Cursor vb.) yönelik kalıcı bağlamdır. Kullanıcı talimatlarıyla çelişirse kullanıcı talimatı önceliklidir.

## Yeni terminal / yeni Claude oturumu (önemli)

Her oturumda **Ctrl+C** ile Claude’u kapatıp **yeni terminal** açıyorsun; önceki sohbet **taşınmaz**. Cursor’daki `@dosya` ile bağlama dayanma.

**Her yeni Claude çalıştırmasında:**

1. `cd .../ai-translate` (repo kökü).
2. İlk mesaj: *“Önce bu repodaki `CLAUDE.md` dosyasını baştan sona oku.”* (Gerekirse dosya içeriğini yapıştır.)
3. Sonra aşağıdaki ilgili **Session** bloğunu yapıştır.

Aynı terminal oturumunda takip mesajları serbest; **yeni terminal = tekrar 1–2–3**.

---

## İlerleme (yol haritası)

| Session | Durum | Konu |
|---------|--------|------|
| **1** | Tamam | Next.js App Router, SearchBar, tema, README |
| **2** | Tamam | Datamuse, dairesel 6 kelime, `/api/synonyms` |
| **3** | Tamam | Pexels, `/api/image`, `next/image`, dairede görseller |
| **4** | Sırada | **Gemini:** sunucu route, Türkçe açıklama üretimi (şema aşağıda) |
| **5** | Sırada | **İstemci:** arka plan prefetch, hover/focus açıklama kartı |
| **6** | Sırada | Cila, a11y, metadata, README + **Vercel** (tüm env’ler) |
| **7** | İsteğe bağlı | Sunucu/istemci önbellek, rate limit, PWA, TR UI metinleri |

---

## Ürün özeti

Kullanıcı ortada İngilizce kelime arar; etrafında **6** eş anlamlı/yakın kelime **dairesel** dizilir; altlarında **Pexels** görseli.

**Session 4–5 sonrası:** Kelime veya görsel üzerine gelindiğinde (veya klavye odağı) boş alanda bir **kutu** açılır; içerik **Türkçe**, **yalnızca Google Gemini** ile üretilir (sunucu route). İlk ekran **beklemez**; açıklamalar **prefetch** ile arka planda yüklenir.

---

## Teknoloji yığını

| Katman | Seçim |
|--------|--------|
| Framework | Next.js (App Router) |
| Dil | TypeScript (strict) |
| Stil | Tailwind CSS |
| Dağıtım | Vercel |
| Paket | **npm** (`package-lock.json`) |

---

## Dış servisler

- **Eş anlamlı:** [Datamuse](https://www.datamuse.com/api/) — `app/api/synonyms`
- **Görsel:** Pexels — `app/api/image`, `PEXELS_API_KEY`
- **Açıklama metni:** [Google Gemini](https://ai.google.dev/) — yalnız sunucuda, `GEMINI_API_KEY`

Anahtarlar **asla** client bundle’da olmaz.

---

## Gemini — zorunlu çıktı yapısı (referans)

Üretilen metin Türkçe olacak ve aşağıdaki **“like” örneğiyle aynı mantıksal düzeni** takip edecek: giriş cümlesi (bağlama göre farklı karşılıklar); **1. 2. 3. …** numaralı maddeler; her maddede kısa başlık (fiil / edat / …), Türkçe karşılıklar; altında **`•` ile İngilizce örnek cümle → ok veya tire ile Türkçe çeviri**; mümkünse ekstra kullanım alanları (ör. sosyal medya); en sonda **özet cümle** (“En temel iki anlam: …” gibi).

**Örnek (birebir şablon referansı — model çıktısı da bu tarzda olmalı):**

```
"Like" kelimesi bağlama göre farklı Türkçe karşılıklara sahip olabilir:
1. Fiil (to like): sevmek, hoşlanmak
• I like this song. → Bu şarkıyı seviyorum / Bu şarkıdan hoşlanıyorum.
2. Edat / bağlaç (similar to): gibi
• He runs like a cheetah. → Çita gibi koşuyor.
3. Örnek vermede: gibi, mesela
• You should eat more fruit, like apples and oranges. → Elma, portakal gibi daha fazla meyve yemelisin.
4. Sosyal medyada beğeni: beğeni, beğenmek
• I got ten likes. → On beğeni aldım.
En temel iki anlam: "sevmek/hoşlanmak" ve "gibi".
```

Prompt’ta bu yapı **zorunlu** olarak tarif edilecek; JSON cevap örneği: `{ "word": string, "explanation": string }` (`explanation` düz metin, satır sonları korunur).

---

## Ortam değişkenleri

- `PEXELS_API_KEY` — Session 3
- `GEMINI_API_KEY` — Session 4+ (Google AI Studio)

`.env.local` commit edilmez. `.env.example` sadece isimler.

**Asistan:** `.env` / `.env.local` içeriğini okuma; `env` / `printenv` çalıştırma.

---

## Kod ilkeleri

1. Gizlilik sunucuda; istemci sadece kendi API route’larına istek atar.
2. Boş sonuç, ağ ve API hatalarında anlaşılır mesaj.
3. Hover + **klavye** (focus) ile aynı bilgi erişilebilir olsun (Session 5–6).
4. Oturum kapsamı dışına taşma; gereksiz refactor yok.

---

## Mevcut kod yapısı (Session 3 sonrası — özet)

- `app/api/synonyms/route.ts`, `app/api/image/route.ts`
- `components/SearchBar.tsx`, `components/SynonymRadial.tsx`
- `next.config.ts` (Pexels remote patterns), `.env.example`, `scripts/verify-pexels-env.cjs`

Session 4’te eklenecek örnek: `app/api/word-explain/route.ts` (veya benzer isim).

---

## Oturum promptları (yeni terminal = tek blok)

### Her oturumda kullanabileceğin giriş (isteğe bağlı ayrı mesaj)

```
Türkçe yanıt ver. Bu repoda önce CLAUDE.md dosyasını baştan sona oku.
```

---

### Session 1 — Tamamlandı (arşiv / sıfırdan repo için)

```
Türkçe yanıt ver. CLAUDE.md oku.

Session 1: Next.js (App Router) + TypeScript + Tailwind kur. app/layout.tsx, app/page.tsx — orta-üstte arama formu (SearchBar client): input, Search, Enter. Henüz gerçek API yok; submit’te kelimeyi göster veya console. Tema tutarlı, Geist veya benzeri font. README: npm install, dev, build. npm run build && npm run lint temiz.
```

---

### Session 2 — Tamamlandı (arşiv)

```
Türkçe yanıt ver. CLAUDE.md oku.

Session 2: GET app/api/synonyms?q= — Datamuse rel_syn, gerekirse ml; max 6 benzersiz kelime; JSON { center, synonyms }. components/SynonymRadial.tsx — merkez + 6 slot dairesel. SearchBar entegrasyonu, loading/error. npm run build && npm run lint.
```

---

### Session 3 — Tamamlandı (arşiv)

```
Türkçe yanıt ver. CLAUDE.md oku.

Session 3: GET app/api/image?q= — Pexels, anahtar env’den. next.config images remotePatterns. SynonymRadial’da kelime altı next/image. .env.example + README. npm run build && npm run lint.
```

---

### Session 4 — Gemini: sunucu API (yeni terminal)

```
Türkçe yanıt ver. CLAUDE.md dosyasını baştan sona oku; özellikle "Gemini — zorunlu çıktı yapısı" bölümündeki örnek düzeni.

Session 4 görevleri:

1) `@google/generative-ai` paketini ekle (veya resmi REST; tercih SDK).

2) app/api/word-explain/route.ts (isim tutarlı olsun): GET, query `word` zorunlu (trim; boşsa 400). İsteğe bağlı `contextCenter` — arama merkez kelimesi (prompt’ta bağlam için kullan).

3) process.env.GEMINI_API_KEY yoksa 503 ve anlaşılır JSON hata.

4) Gemini’ye gönderilen sistem/kullanıcı talimatları: çıktı **yalnızca Türkçe**; CLAUDE.md’deki "like" örneğiyle **aynı yapı**: giriş paragrafı; numaralı maddeler (1. 2. …); her maddede anlam türü + Türkçe karşılıklar; altında • ile İngilizce örnek → Türkçe çeviri; gerekiyorsa ekstra kullanım; sonda kısa özet cümle. Başlıkta İngilizce kelime tırnak içinde.

5) Yanıt JSON: { "word": string, "explanation": string } — explanation üretilen düz metin (markdown değil, düz satırlar).

6) .env.example ve README’ye GEMINI_API_KEY satırı ekle (değer yazma).

7) npm run build && npm run lint temiz. Kısa özet.
```

**Session 4 — yarıda kaldıysan (yeni terminal)**

```
Türkçe yanıt ver. CLAUDE.md oku. Session 4 word-explain + Gemini entegrasyonunun kalanını bitir; GEMINI_API_KEY dokümantasyonu; build && lint.
```

---

### Session 5 — Prefetch + hover/focus kartı (yeni terminal)

```
Türkçe yanıt ver. CLAUDE.md dosyasını baştan sona oku.

Session 5 görevleri:

1) Synonym + görseller kullanıcıya gösterildikten sonra **beklemeden** (requestIdleCallback veya setTimeout(0) benzeri) her eş anlamlı kelime için paralel olarak GET /api/word-explain?word=...&contextCenter=... isteği başlat. Merkez kelimeyi contextCenter olarak geç.

2) İstemci tarafında kelime → { loading | text | error } cache (Map). Tekrar istek atma.

3) SynonymRadial (veya küçük alt bileşen): kelime metni ve görsel alanı **mouse enter/leave** ve **focus-within/blur** ile aynı açıklama kutusunu tetiklesin. Kutu, dairenin altında veya yan boş alanda sabit/akıllı konumlu; taşmayı önle; mobil uyumlu; kısa gecikme (debounce) opsiyonel.

4) Hover/focus’ta: hazırsa explanation metnini göster (satır kırılımları koru, whitespace-pre-wrap veya benzeri); yükleniyorsa kısa Türkçe “Yükleniyor…”; hatada kısa mesaj.

5) npm run build && npm run lint. Özet.
```

**Session 5 — yarıda kaldıysan (yeni terminal)**

```
Türkçe yanıt ver. CLAUDE.md oku. Session 5 prefetch + açıklama paneli + SynonymRadial/SearchBar bağlantısını tamamla; build && lint.
```

---

### Session 6 — Cila, a11y, metadata, Vercel dokümantasyonu (yeni terminal)

```
Türkçe yanıt ver. CLAUDE.md dosyasını baştan sona oku.

Session 6 görevleri:

1) Açıklama kutusu ve arama için erişilebilirlik: odak halkası, uygun aria, klavye ile kullanılabilirlik; prefers-reduced-motion’a saygı (animasyon varsa).

2) UX: mobilde daire + panel düzeni; loading/error metinleri sade Türkçe veya mevcut dil ile tutarlı.

3) app/layout.tsx ve/veya page: title, description, basit Open Graph.

4) README: GitHub → Vercel import; production build; **tüm** env listesi: PEXELS_API_KEY, GEMINI_API_KEY; .env.local örneği (değersiz).

5) npm run build && npm run lint. Deploy checklist özeti.
```

**Session 6 — yarıda kaldıysan (yeni terminal)**

```
Türkçe yanıt ver. CLAUDE.md oku. Session 6 a11y, metadata, README/Vercel kısmını tamamla; build && lint.
```

---

### Session 7 — İsteğe bağlı (yeni terminal)

```
Türkçe yanıt ver. CLAUDE.md oku.

Session 7 (seçerek uygula): Gemini/Pexels için sunucu tarafı kısa TTL önbellek; basit rate limit veya kullanıcıya limit mesajı; PWA manifest (minimal); arayüz metinlerini Türkçeleştirme; analytics placeholder. README’de not. npm run build && npm run lint.
```

---

## Vercel

[vercel.com/docs](https://vercel.com/docs) — Projeyi bağla; **Environment Variables** içine `PEXELS_API_KEY` ve `GEMINI_API_KEY` ekle.

---

## Dil

Kullanıcı Türkçe konuşuyorsa açıklamalar Türkçe; kod yorumları ve commit mesajları repoda tutarlı bir dilde (tercihen İngilizce veya Türkçe) kalsın.
