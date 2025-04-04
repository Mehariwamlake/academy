import { db } from "@/drizzle/db";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { PurchasePendingTable } from "@/drizzle/schema";
import { ProductTable, UserTable } from "@/drizzle/schema";
import { addUserCourseAccess } from "@/features/courses/db/userCourseAccess";
import { insertPurchase } from "@/features/purchases/db/purchases";
import { redirect } from "next/navigation";

export async function GET(request: NextRequest) {
  const productId = request.nextUrl.searchParams.get("productId");
  if (productId == null) return redirect("/products/purchase-failure");

  let redirectUrl;
  try {
    console.log("Processing purchase for productId:", productId); // Debugging
    await processPurchase(productId);
    redirectUrl = `/products/${productId}/purchase/success`;
  } catch (error) {
    console.error("Error processing purchase:", error); // Log error
    redirectUrl = "/products/purchase-failure";
  }

  return NextResponse.redirect(new URL(redirectUrl, request.url));
}

export async function POST(request: NextRequest) {
  try {
    const { purchaseId, userId, productId } = await request.json();
    if (!purchaseId || !userId || !productId) {
      console.error("Missing purchaseId, userId, or productId in request body"); // Log missing parameters
      return new Response("Missing purchase ID or user ID or product ID", { status: 400 });
    }

    console.log("Verifying purchase:", purchaseId, "for user:", userId, "and product:", productId); // Debugging
    await processPurchase(productId, userId);
    await verifyPurchase(purchaseId);
  } catch (error) {
    console.error("Error in POST handler:", error); // Log error
    return new Response(null, { status: 500 });
  }
  return new Response(null, { status: 200 });
}

async function processPurchase(productId: string, userId?: string) {
  console.log("Processing purchase for productId:", productId, "and userId:", userId); // Debugging

  if (!userId) {
    console.error("Missing user ID in processPurchase"); // Log missing user ID
    throw new Error("Missing user ID");
  }

  const [product, user] = await Promise.all([
    getProduct(productId),
    getUser(userId),
  ]);

  if (product == null) {
    console.error("Product not found for productId:", productId); // Log product not found
    throw new Error("Product not found");
  }
  if (user == null) {
    console.error("User not found for userId:", userId); // Log user not found
    throw new Error("User not found");
  }

  const courseIds = product.courseProducts.map((cp) => cp.courseId);

  try {
    console.log("Granting user course access and inserting purchase"); // Debugging
    await addUserCourseAccess({ userId, courseIds });
    await insertPurchase({
      pricePaidInCents: product.price,
      productDetails: product,
      userId: user.id,
      productId,
      chapaSessionId: generateChapaSessionId(),
    });
  } catch (error) {
    console.error("Error inserting purchase or adding course access:", error); // Log insertion errors
    throw new Error("Failed to store purchase details");
  }

  return productId;
}

async function verifyPurchase(purchaseId: string) {
  console.log("Verifying purchase with purchaseId:", purchaseId); // Debugging

  try {
    const updateResult = await db.update(PurchasePendingTable)
      .set({ status: "verified", updatedAt: new Date() })
      .where(eq(PurchasePendingTable.id, purchaseId));
    console.log(updateResult)
    
  } catch (error) {
    console.error("Error verifying purchase:", error); // Log error
    throw new Error("Failed to verify purchase");
  }
}

function getProduct(id: string) {
  console.log("Fetching product with id:", id); // Debugging
  return db.query.ProductTable.findFirst({
    columns: {
      id: true,
      price: true,
      name: true,
      description: true,
      imageUrl: true,
    },
    where: eq(ProductTable.id, id),
    with: {
      courseProducts: { columns: { courseId: true } },
    },
  });
}

function getUser(id: string) {
  console.log("Fetching user with id:", id); // Debugging
  return db.query.UserTable.findFirst({
    columns: { id: true },
    where: eq(UserTable.id, id),
  });
}

function generateChapaSessionId() {
  return `chapa_${Math.random().toString(36).substring(2, 15)}`;
}
