import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { headers } from "next/headers";



const SECRET_KEY = process.env.CHAPA_SECRET_KEY;
if (!SECRET_KEY) {
  throw new Error("Missing SECRET_KEY environment variable");
}

export const POST = async (req: NextRequest) => {


  try {
    
    console.log("Headers:", req.headers);

    // Retrieve the event data from the request body
    const signature = headers().get("x-chapa-signature");
    console.log("Signature:", signature);

    const event_text = await req.text();
    const event = JSON.parse(event_text);
   

    console.log("Event:", event);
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
