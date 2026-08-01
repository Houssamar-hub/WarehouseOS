import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import { productSchema } from "@/lib/productValidator";

export async function GET() {
  try {
    await connectDB();

    const products = await Product.find({ isArchived: false })
      .populate("category")
      .sort({ createdAt: -1 });

    return NextResponse.json(products);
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

    const validation = productSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        validation.error.flatten(),
        { status: 400 }
      );
    }

    const skuExists = await Product.findOne({
      sku: validation.data.sku,
    });

    if (skuExists) {
      return NextResponse.json(
        { message: "SKU déjà utilisé" },
        { status: 409 }
      );
    }

    const product = await Product.create(validation.data);

    return NextResponse.json(product, {
      status: 201,
    });
  } catch {
    return NextResponse.json(
      { message: "Erreur serveur" },
      { status: 500 }
    );
  }
}