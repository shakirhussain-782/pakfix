import { NextRequest, NextResponse } from "next/server";
import { matchesKarachiArea } from "@/data/areas";
import { PROVIDERS } from "@/data/providers";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category")?.trim().toLowerCase() ?? "";
  const area = searchParams.get("area")?.trim().toLowerCase() ?? "";
  const query = searchParams.get("q")?.trim().toLowerCase() ?? "";

  const providers = PROVIDERS.filter((provider) => {
    if (category && provider.categorySlug.toLowerCase() !== category) {
      return false;
    }
    if (
      area &&
      !matchesKarachiArea(provider.area, provider.areasCovered, area)
    ) {
      return false;
    }
    if (query) {
      const haystack = [
        provider.name,
        provider.businessName,
        provider.categoryName,
        ...provider.skills,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });

  return NextResponse.json({
    count: providers.length,
    providers,
  });
}
