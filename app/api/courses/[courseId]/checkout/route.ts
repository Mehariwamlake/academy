import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import { db } from "@/lib/db";
import { currentUser } from "@clerk/nextjs/server";



export const POST = async (req: NextRequest, { params }: { params: { courseId: string } }) => {
  try {
    const publicKey = process.env.CHAPA_PUBLIC_KEY;
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const user = await currentUser();
    

    if (!user || !user.id || !user.emailAddresses?.[0]?.emailAddress) {
      return new NextResponse("Unauthorized", { status: 401 });
    }
    

    // Get the course from the database
    const course = await db.course.findFirst({
      where: { id: params.courseId, isPublished: true },
    });

    if (!course) {
      return new NextResponse("Course Not Found", { status: 404 });
    }

    // Check if the user has already purchased the course
    const purchase = await db.purchase.findUnique({
      where: {
        customerId_courseId: { customerId: user.id, courseId: course.id },
      },
    });

    if (purchase) {
      return new NextResponse("Course Already Purchased", { status: 400 });
    }

    // Ensure necessary environment variables are set
    if (!publicKey || !baseUrl) {
      throw new Error("Missing public key or base URL");
    }

    // Generate a unique transaction reference
    const tx_ref = `tx-${uuidv4()}_${course.id}`;
    const callback_url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/webhook/verify?`;
 

    // Prepare the payload for Chapa API
    const payload = {
      public_key: publicKey,
      tx_ref,
      amount: Math.round(course.price ?? 0).toString(),
      currency: "ETB",
      email: user.emailAddresses[0].emailAddress,
      first_name: user.firstName,
      last_name: user.lastName,
      customization: {
        title: 'java',
        description:  user.id,
      },
      
      callback_url: callback_url,
      return_url: `${process.env.NEXT_PUBLIC_BASE_URL}/courses/${course.id}/overview?success=true`,
      
      
    };

    // Initialize the transaction via Chapa API
    const response = await axios.post(
      "https://api.chapa.co/v1/transaction/initialize",
      payload,
      {
        headers: {
          Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`,
          "Content-Type": "application/json",
          
        },
      }
    );

    // Check if the response status is success
    if (response.data?.status === "success") {
      const checkout_url = response.data?.data?.checkout_url;
     

      // Return the checkout URL to the frontend
      return NextResponse.json({
        checkout_url: checkout_url,
      });
    } else {
      console.error("[CHAPA_API_ERROR_RESPONSE]", response.data);
      return new NextResponse("Payment initialization failed", { status: 400 });
    }
  } catch (err) {
    if (axios.isAxiosError(err)) {
      console.error("[CHAPA_API_ERROR]", err.response?.status, err.response?.data || err.message);
    } else {
      console.error("[CHAPA_API_ERROR]", err);
    }
    return new NextResponse("Internal Server Error", { status: 500 });
  }
};
