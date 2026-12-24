import { type NextRequest, NextResponse } from "next/server";

import { mockProducts } from "@/features/products/mocks/productData";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get("category");
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const limit = Math.max(1, parseInt(searchParams.get("limit") ?? "10", 10));

  let items = [...mockProducts];

  if (category) {
    items = items.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  const total = items.length;
  const totalPages = Math.ceil(total / limit);
  const startIndex = (page - 1) * limit;
  const data = items.slice(startIndex, startIndex + limit);

  return NextResponse.json({
    data,
    meta: {
      total,
      page,
      limit,
      totalPages,
    },
  });
}
