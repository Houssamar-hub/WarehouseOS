import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import { productSchema } from "@/lib/productValidator";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  req: NextRequest,
  { params }: Params
) {
  await connectDB();

  const { id } = await params;

  const product = await Product.findById(id).populate(
    "category"
  );

  if (!product) {
    return NextResponse.json(
      { message: "Produit introuvable" },
      { status: 404 }
    );
  }

  return NextResponse.json(product);
}

export async function PUT(
  req: NextRequest,
  { params }: Params
) {
  await connectDB();

  const { id } = await params;

  const body = await req.json();

  const validation = productSchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json(
      validation.error.flatten(),
      { status: 400 }
    );
  }

  const product = await Product.findByIdAndUpdate(
    id,
    validation.data,
    {
      new: true,
    }
  );

  return NextResponse.json(product);
}

export async function DELETE(
  req: NextRequest,
  { params }: Params
) {
  await connectDB();

  const { id } = await params;

  const product = await Product.findByIdAndUpdate(
    id,
    {
      isArchived: true,
    },
    {
      new: true,
    }
  );

  return NextResponse.json(product);
}