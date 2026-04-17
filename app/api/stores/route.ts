import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import db from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    const body = await req.json();
    const { name } = body;

    console.log("=== API /api/stores ===");
    console.log("userId:", userId);
    console.log("body:", body);
    console.log("name:", name);

    if (!userId) {
      console.log("ERROR: userId tidak ada");
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!name) {
      console.log("ERROR: name kosong");
      return new NextResponse("Nama Toko Perlu Diinput", { status: 400 });
    }

    const store = await db.store.create({
      data: {
        name,
        userId,
      },
    });

    console.log("store created:", store);

    return NextResponse.json(store);
  } catch (error) {
    console.error("[STORES_POST_ERROR]", error);
    return new NextResponse("Internal error", { status: 500 });
  }
}