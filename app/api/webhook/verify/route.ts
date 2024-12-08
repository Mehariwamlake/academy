
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const trx_ref = searchParams.get("trx_ref");


 

  try {
    const chapaResponse = await fetch(`https://api.chapa.co/v1/transaction/verify/${trx_ref}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`,
      },
    });
    if (!chapaResponse.ok) {
      const errorData = await chapaResponse.json();
      return NextResponse.json({ error: errorData }, { status: chapaResponse.status });
    }

    const responseData = await chapaResponse.json();

    
    console.log("Transaction verified:", responseData);
    // Send a POST request to /api/webhook with the transaction data
    const webhookResponse = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/webhook`, {
      method: "POST",
      headers: {
      
      },
      body: JSON.stringify(responseData),
    });
    console.log("Webhook response:", webhookResponse);
    if (!webhookResponse.ok) {
      const webhookErrorData = await webhookResponse.json();
      return NextResponse.json({ error: webhookErrorData }, { status: webhookResponse.status });
    }

    // Redirect to a success page after the webhook is processed
    return new NextResponse("Event processed", { status: 200 });
  } catch (error) {
    console.error("Error verifying transaction:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
