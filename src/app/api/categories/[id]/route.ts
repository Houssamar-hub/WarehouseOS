import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Category from "@/models/Category";
import { categorySchema } from "@/lib/categoryValidator";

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

  const category = await Category.findById(id);

  if (!category) {
    return NextResponse.json(
      { message: "Catégorie introuvable" },
      { status: 404 }
    );
  }

  return NextResponse.json(category);
}

export async function PUT(
  req: NextRequest,
  { params }: Params
) {
  await connectDB();

  const { id } = await params;

  const body = await req.json();

  const validation = categorySchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json(
      validation.error.flatten(),
      { status: 400 }
    );
  }

  const category = await Category.findByIdAndUpdate(
    id,
    validation.data,
    {
      new: true,
    }
  );

  return NextResponse.json(category);
}

export async function DELETE(
  req: NextRequest,
  { params }: Params
) {
  await connectDB();

  const { id } = await params;

  const category = await Category.findByIdAndUpdate(
    id,
    {
      isArchived: true,
    },
    {
      new: true,
    }
  );

  return NextResponse.json(category);
}