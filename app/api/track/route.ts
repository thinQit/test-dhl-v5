import { NextRequest, NextResponse } from "next/server";
import { trackSchema } from "@/lib/validators";

type TrackingEvent = {
  timestamp: string;
  location: string;
  description: string;
};

type TrackingResult = {
  trackingNumber: string;
  status: string;
  estimatedDelivery: string;
  events: TrackingEvent[];
};

type TrackApiResponse = {
  results: TrackingResult[];
};

const statusPool = [
  "Shipment information received",
  "Picked up",
  "In transit",
  "Arrived at delivery facility",
  "Out for delivery",
  "Delivered",
] as const;

function buildMockEvents(trackingNumber: string): TrackingEvent[] {
  const now = new Date();
  const eventTemplates: Omit<TrackingEvent, "timestamp">[] = [
    { location: "Cincinnati Hub, OH", description: "Departed facility" },
    { location: "Newark, NJ", description: "Arrived at delivery facility" },
    { location: "Newark, NJ", description: "With delivery courier" },
  ];

  return eventTemplates.map((event, index) => {
    const ts = new Date(now.getTime() - (2 - index) * 6 * 60 * 60 * 1000);
    return {
      timestamp: ts.toISOString(),
      location: event.location,
      description:
        index === 0 && trackingNumber.length % 2 === 0
          ? "Processed at export facility"
          : event.description,
    };
  });
}

function buildMockResult(trackingNumber: string): TrackingResult {
  const normalized = trackingNumber.trim();
  const status =
    statusPool[Math.min(normalized.length % statusPool.length, statusPool.length - 1)];
  const estimatedDelivery =
    status === "Delivered" ? "Delivered" : "Today by 6:00 PM";

  return {
    trackingNumber: normalized,
    status,
    estimatedDelivery,
    events: buildMockEvents(normalized),
  };
}

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const parsed = trackSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { message: parsed.error.issues[0]?.message ?? "Invalid request payload." },
        { status: 400 }
      );
    }

    const uniqueNumbers = Array.from(new Set(parsed.data.trackingNumbers.map((n) => n.trim())));
    const results = uniqueNumbers.map(buildMockResult);

    return NextResponse.json<TrackApiResponse>({ results }, { status: 200 });
  } catch (error) {
    console.error("POST /api/track error:", error);
    return NextResponse.json(
      { message: "Unable to fetch tracking details at this time." },
      { status: 500 }
    );
  }
}
