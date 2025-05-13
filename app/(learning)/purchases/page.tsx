import { PageHeader } from "@/components/PageHeader"
import { Button } from "@/components/ui/button"
import { db } from "@/drizzle/db"
import { PurchaseTable } from "@/drizzle/schema"
import { getCurrentUser } from "@/features/auth/nextjs/currentUser"
import {
  UserPurchaseTable,
  UserPurchaseTableSkeleton,
} from "@/features/purchases/components/UserPurchaseTable"

import { desc, eq } from "drizzle-orm"

import Link from "next/link"
import { Suspense } from "react"

export default function PurchasesPage() {
  return (
    <div className="container my-6">
      <PageHeader title="Purchase History" />
      <Suspense fallback={<UserPurchaseTableSkeleton />}>
        <SuspenseBoundary />
      </Suspense>
    </div>
  )
}

async function SuspenseBoundary() {
  const user = await getCurrentUser();
  
  if (!user) {
    console.log("No user found");
    return (
      <div>
        You need to be logged in to view your purchases.
      </div>
    );
  }

  const userId = user.id; // At this point, `user.id` is guaranteed to be a string.
  const purchases = await getPurchases(userId);


  if (purchases.length === 0) {
    return (
      <div className="flex flex-col gap-2 items-start">
        You have made no purchases yet
        <Button asChild size="lg">
          <Link href="/home">Browse Courses</Link>
        </Button>
      </div>
    )
  }

  return <UserPurchaseTable purchases={purchases} />
}

async function getPurchases(userId: string) {
 

  return db.query.PurchaseTable.findMany({
    columns: {
      id: true,
      pricePaidInCents: true,
      refundedAt: true,
      productDetails: true,
      createdAt: true,
    },
    where: eq(PurchaseTable.userId, userId),
    orderBy: desc(PurchaseTable.createdAt),
  })
}
