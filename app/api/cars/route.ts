import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const name = formData.get("name") as string;
    const price = formData.get("price") as string;
    const imageFile = formData.get("image") as File | null;

    if (!name || !price) {
      return NextResponse.json(
        { success: false, message: "Name and price are required" },
        { status: 400 }
      );
    }

    let imagePath = "";

    if (imageFile) {
      const bytes = await imageFile.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const fileName = `${Date.now()}-${imageFile.name}`;

      const filePath = path.join(
        process.cwd(),
        "public/uploads",
        fileName
      );

      await writeFile(filePath, buffer);

      imagePath = `/uploads/${fileName}`;
    }

    const car = await prisma.car.create({
      data: {
        name,
        price: Number(price),
        image: imagePath,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Car added successfully 🚗",
      data: car,
    });

  } catch (error) {
    console.error("UPLOAD ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to add car",
      },
      { status: 500 }
    );
  }
}