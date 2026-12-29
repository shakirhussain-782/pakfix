import { NextRequest, NextResponse } from "next/server";
import { getProviderById, INITIAL_BOOKINGS } from "@/data/providers";
import type { Booking } from "@/types";

// Placeholder in-memory store for initial UI development.
// Replace with Mongoose Booking model calls via `connectDB()`.
const bookingsStore: Booking[] = [...INITIAL_BOOKINGS];

export async function GET() {
  return NextResponse.json({
    count: bookingsStore.length,
    bookings: bookingsStore,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const provider = getProviderById(String(body?.providerId ?? ""));

    if (!provider) {
      return NextResponse.json(
        { error: "Provider not found." },
        { status: 404 }
      );
    }

    const booking: Booking = {
      id: `bk-${Date.now().toString().slice(-6)}`,
      providerId: provider.id,
      providerName: provider.name,
      businessName: provider.businessName,
      categoryName: provider.categoryName,
      serviceTitle: String(body?.serviceTitle ?? provider.categoryName),
      area: body?.area ?? provider.area,
      address: String(body?.address ?? `${provider.area}, Karachi`),
      scheduledDate: String(body?.scheduledDate ?? "2026-12-30"),
      scheduledSlot: String(body?.scheduledSlot ?? "11:00 AM - 1:00 PM"),
      customerName: String(body?.customerName ?? "Guest Customer"),
      customerPhone: String(body?.customerPhone ?? ""),
      notes: body?.notes ? String(body.notes) : undefined,
      estimatedTotal: Number(body?.estimatedTotal ?? provider.hourlyRate),
      status: "pending",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    bookingsStore.unshift(booking);

    return NextResponse.json(
      { message: "Booking created (placeholder).", booking },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
