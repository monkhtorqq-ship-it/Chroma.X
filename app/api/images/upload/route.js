import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { url, title, cat, password } = await request.json();

    // Нууц үг шалгах
    if (password !== "chroma2026xyz") {
      return NextResponse.json({ error: "Nuuts ug buruu baina!" }, { status: 401 });
    }

    if (!url || !title) {
      return NextResponse.json({ error: "Url bolon title dutuu baina." }, { status: 400 });
    }

    // Энд өөрийнхөө database эсвэл file рүү url, title, cat-аа хадгалах логикоо үргэлжлүүлж бичих боломжтой
    console.log("Saved image:", { url, title, cat });

    return NextResponse.json({ success: true, url });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}