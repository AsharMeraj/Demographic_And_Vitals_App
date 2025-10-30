import { NextResponse } from "next/server";

export async function GET() {
  try {
    const githubUrl =
      "https://api.github.com/repos/AsharMeraj/csv-sync-test/contents/demographic_data2.csv";

    // Fetch with authentication header
    const res = await fetch(githubUrl, {
      headers: {
        Authorization: `token ${process.env.GITHUB_TOKEN}`, // <- your private token
      },
      cache: "no-store", // avoid caching
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `GitHub API error: ${res.statusText}` },
        { status: res.status }
      );
    }

    const data = await res.json();

    if (!data.content) {
      return NextResponse.json(
        { error: "CSV content not found" },
        { status: 404 }
      );
    }

    // Decode Base64 content
    const csvText = Buffer.from(data.content, "base64").toString("utf-8");

    // Return CSV publicly (safe — token not exposed)
    return new NextResponse(csvText, {
      status: 200,
      headers: {
        "Content-Type": "text/csv",
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Error fetching CSV:", err);
    return NextResponse.json({ error: "Failed to fetch CSV" }, { status: 500 });
  }
}
