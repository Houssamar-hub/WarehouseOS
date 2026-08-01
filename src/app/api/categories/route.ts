import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Category from "@/models/Category";
import { categorySchema } from "@/lib/categoryValidator";

export async function GET() {
  try {
    await connectDB();

    const categories = await Category.find({
      isArchived: false,
    }).sort({ createdAt: -1 });

    return NextResponse.json(categories);
  } catch {
    return NextResponse.json(
      { message: "Erreur serveur" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();

    const validation = categorySchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        validation.error.flatten(),
        { status: 400 }
      );
    }

    const category = await Category.create(validation.data);

    return NextResponse.json(category, {
      status: 201,
    });
  } catch {
    return NextResponse.json(
      { message: "Erreur serveur" },
      { status: 500 }
    );
  }
}