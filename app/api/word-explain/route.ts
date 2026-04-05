import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_INSTRUCTION = `Sen bir İngilizce-Türkçe sözlük asistanısın. Verilen İngilizce kelimeyi Türkçe açıklayacaksın.

Çıktın şu yapıda olmalı (düz metin, markdown kullanma):

1. Giriş cümlesi: "<kelime>" kelimesi bağlama göre farklı Türkçe karşılıklara sahip olabilir:
2. Numaralı maddeler (1. 2. 3. …): her maddede anlam türü (fiil, isim, edat vb.) ve Türkçe karşılıklar.
3. Her maddenin altında • ile İngilizce örnek cümle → Türkçe çeviri.
4. Varsa ekstra kullanım alanları (günlük dil, sosyal medya vb.)
5. En sonda kısa özet cümle: "En temel anlam(lar): …" gibi.

Örnek çıktı ("like" kelimesi için):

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

Kurallar:
- Çıktı yalnızca Türkçe olmalı (İngilizce sadece örnek cümlelerde ve kelime adında).
- Markdown kullanma, düz metin yaz.
- Başlıkta İngilizce kelime tırnak içinde olsun.
- Kısa ve öz ol, gereksiz uzatma.`;

export async function GET(request: NextRequest) {
  const word = request.nextUrl.searchParams.get("word")?.trim();

  if (!word) {
    return NextResponse.json(
      { error: "Query parameter 'word' is required." },
      { status: 400 },
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Gemini API key is not configured on the server." },
      { status: 503 },
    );
  }

  const contextCenter = request.nextUrl.searchParams.get("contextCenter")?.trim();

  const userPrompt = contextCenter
    ? `"${word}" kelimesini açıkla. Bu kelime "${contextCenter}" kelimesinin eş anlamlısı/yakın anlamlısı olarak aranıyor; bağlamı buna göre belirle.`
    : `"${word}" kelimesini açıkla.`;

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      systemInstruction: SYSTEM_INSTRUCTION,
    });

    const result = await model.generateContent(userPrompt);
    const text = result.response.text();

    return NextResponse.json({ word, explanation: text });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate explanation. Please try again." },
      { status: 502 },
    );
  }
}
