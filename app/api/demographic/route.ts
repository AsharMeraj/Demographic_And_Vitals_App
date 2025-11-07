import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Fetch all rows from the demographic_data table
    const res = await fetch('https://backend-api-for-mindray-data.vercel.app/demographic')
    const data = res.json()
    // Return the result as JSON
    return NextResponse.json(data, { status: 200 });

  } catch (err) {
    console.error("❌ Error fetching demographic data:", err);
    return NextResponse.json(
      { error: "Failed to fetch demographic data" },
      { status: 500 }
    );
  }
}
