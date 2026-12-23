import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";


export async function POST(req: NextRequest) {
    try {
        const openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });
        const formData = await req.formData();
        const audioFile = formData.get("file");

        if (!audioFile || !(audioFile instanceof File)) {
            return NextResponse.json(
                { error: "No audio file received." },
                { status: 400 }
            );
        }

        // gpt-transcribe is OpenAI's default model for recorded audio / accents
        const transcription = await openai.audio.transcriptions.create({
            file: audioFile,
            model: "gpt-transcribe",
            prompt:
                "Restaurant order for Chikinimonie. Customer may speak English, Nigerian Pidgin, Igbo, Yoruba, or Hausa. Menu terms: Jollof, Ofada, Egusi, Okra, Afang, Bitterleaf, Ogbono, Ewedu, Edikang Ikong, Nsala, Efo, Pounded Yam, Eba, Semovita, Isiewu, Snail, Turkey, Goat Meat, Suya, Cappuccino, Macchiato, Latte, Mocha, Americano. Local food names: osikapa, iresi, shinkafa (rice); ofe, obe, miya (soup); ofe onugbu, ofe egusi, ofe nsala, ofe okro, efo riro, iyan, sakwara, amala; anu, eran, nama (meat); okuko, adiye, kaza (chicken); anu ewu, eran ewure, naman akuya (goat meat); azu, eja, kifi (fish); ose, ata, barkono (pepper); mmiri, omi, ruwa (water); mmanya, oti (drink). Polite & quantity words: abeg, biko, jowo, dan Allah, otu, abuo, ato, okan, meji, meta, daya, biyu, uku.",
        });

        return NextResponse.json({
            text: transcription.text || "",
        });
    } catch (error) {
        console.error("Transcription Error:", error);
        return NextResponse.json(
            { error: "Could not transcribe audio. Please try again." },
            { status: 500 }
        );
    }
}