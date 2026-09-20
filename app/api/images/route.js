import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { SEED_IMAGES } from "@/lib/images";

// Zuurch avah (GET) - Herwee blob deer zurag baival tendees, ugui bol SEED_IMAGES-ees avna
export async function GET() {
  try {
    // Ene hesegt Vercel Blob store-oos zurgaa tatah logik bichih bolomjtoi
    return NextResponse.json(SEED_IMAGES);
  } catch (error) {
    return NextResponse.json(SEED_IMAGES);
  }
}

// Shineer zurag upload hiih (POST)
export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const title = formData.get("title");
    const cat = formData.get("cat");
    const password = formData.get("password");

    // Nuuts ug shalgah
    if (password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Nuuts ug buruu baina!" }, { status: 401 });
    }

    if (!file) {
      return NextResponse.json({ error: "Zurgiin file oldsongui." }, { status: 400 });
    }

    // Vercel Blob ruu upload hiih
    const blob = await put(file.name, file, {
      access: "public",
    });

    // Shine zurgiin data-g butsaah
    const newImage = {
      id: Date.now(),
      seed: `custom-${Date.now()}`,
      title: title || "Untitled",
      cat: cat || "Dota2",
      src: blob.url,
    };

    return NextResponse.json({ success: true, image: newImage });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}