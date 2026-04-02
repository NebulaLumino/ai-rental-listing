import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { address, rentAmount, leaseTerm, availableDate, amenities, petPolicy } = await req.json();

    const prompt = `You are a professional property manager and real estate copywriter. Generate a comprehensive Rental Property Listing and Lease Description for the following property:

**Property Details:**
- Address: ${address}
- Rent Amount: ${rentAmount}
- Lease Term: ${leaseTerm}
- Available Date: ${availableDate}
- Amenities: ${amenities}
- Pet Policy: ${petPolicy}

Please provide:

## RENTAL LISTING (Craigslist / Zillow Style)
Write an engaging, accurate rental listing with:
- Catchy headline (max 10 words)
- Property description (2-3 paragraphs covering what makes this rental special)
- Specific details on unit features, building amenities, and neighborhood
- Highlight what's nearby (transit, restaurants, parks)

## LEASE DESCRIPTION
Write a clear, professional summary of key lease terms that would appear in a listing or pre-qualification document. Include:
- Lease duration terms
- Security deposit requirements
- Application requirements
- Move-in costs breakdown
- Utility arrangements
- Maintenance responsibilities

## TENANT QUALIFICATION TIPS
Provide 8-10 practical tips for landlords on screening and qualifying tenants, including:
- Income requirements (typically 2.5-3x rent)
- Credit check considerations
- Background check best practices
- Red flags to watch for
- Fair housing compliance reminders
- Tips for attracting quality tenants

## RENTAL COMPARATIVE MARKET ANALYSIS
Provide a brief paragraph advising on how this rental compares to market rate, including pricing strategy tips for the landlord.

Be professional and legally compliant. Do not include discriminatory language or practices.`;

    const apiKey = process.env.OPENAI_API_KEY;
    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("DeepSeek API error:", response.status, errorData);
      return NextResponse.json({ error: "AI generation failed" }, { status: 500 });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "No response generated.";

    return NextResponse.json({ result: content });
  } catch (error) {
    console.error("Route error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
