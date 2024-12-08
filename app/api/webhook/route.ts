import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import crypto from "crypto";


const chapawebhook = process.env.CHAPA_WEBHOOK_SECRET;
if (!chapawebhook) {
  throw new Error("Missing CHAPA_WEBHOOK_SECRET environment variable");
}
const SECRET_KEY = process.env.CHAPA_SECRET_KEY;
if (!SECRET_KEY) {
  throw new Error("Missing SECRET_KEY environment variable");
}

export const POST = async (req: NextRequest) => {


  try {
    
    const event = await req.json();
    console.log("Event:", event);

    // Access headers using string indexing (works for NextRequest)
    const signature =
      req.headers.get('chapa-signature') || req.headers.get('x-chapa-signature');
    console.log("Signature:", signature);

    if (!signature) {
      console.error("Missing signature header");
      return new NextResponse("Missing signature header", { status: 400 });
    }

    // Verify the signature using HMAC SHA256 and the secret key
    const hash = crypto
      .createHmac("sha256", chapawebhook)
      .update(JSON.stringify(event)) // Ensure the body content matches Chapa's expectations
      .digest("hex");
    console.log("Computed hash:", hash);
    // If the signature doesn't match, reject the request
    if (hash !== signature) {
      console.error("Invalid signature");
      return new NextResponse("Invalid signature", { status: 400 });
    }

    console.log("Received valid webhook:", event);

    const tx_ref = event.data.tx_ref;
    const [tx, courseId] = tx_ref.split("_");
    console.log("Transaction Reference:", tx);

    console.log("Course ID:", courseId);
    if (event.status === "success") {
      const purchase = await db.purchase.create({
        data: {
          customerId: event.data.customization.description, // Make sure `event.data.customization.description` is correct
          courseId: courseId , // Make sure `event.data.customization.title` is correct
          reference: event.data.reference,
          
        },
      });
      console.log("Purchase successfully stored:", purchase);
      await db.course.update({
        where: { id: courseId },
        data: { isPublished: true },
      });
      
      console.log(`Course ${courseId} marked as purchased`);
      return NextResponse.redirect(`/courses/${courseId}`, 302);
    }

    // Acknowledge the webhook event by sending a 200 OK response
    return new NextResponse("Event received and processed", { status: 200 });
  } catch (err) {
    console.error("[WEBHOOK_ERROR]", err);
    return new NextResponse("Error processing webhook", { status: 500 });
  }
};
