import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import StockMovement from "@/models/StockMovement";
import { stockSchema } from "@/lib/stockValidator";

export async function GET() {
  try {
    await connectDB();

    const movements = await StockMovement.find()
      .populate("productId")
      .sort({ createdAt: -1 });

    return NextResponse.json(movements);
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

    const validation = stockSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        validation.error.flatten(),
        { status: 400 }
      );
    }

    const { productId, type, quantity, note } = validation.data;

    const product = await Product.findById(productId);

    if (!product) {
      return NextResponse.json(
        { message: "Produit introuvable" },
        { status: 404 }
      );
    }

    if (type === "OUT" && quantity > product.quantity) {
      return NextResponse.json(
        { message: "Stock insuffisant" },
        { status: 400 }
      );
    }

    if (type === "IN") {
      product.quantity += quantity;
    } else {
      product.quantity -= quantity;
    }

    await product.save();

    const movement = await StockMovement.create({
      productId,
      type,
      quantity,
      note,
    });

    return NextResponse.json(movement, {
      status: 201,
    });
  } catch {
    return NextResponse.json(
      { message: "Erreur serveur" },
      { status: 500 }
    );
  }
}