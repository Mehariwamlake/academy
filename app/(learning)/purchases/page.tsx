import { PageHeader } from "@/components/PageHeader"

import {
  
  UserPurchaseTableSkeleton,
} from "@/features/purchases/components/UserPurchaseTable"





import { Suspense } from "react"

export default function PurchasesPage() {
  return (
    <div className="container my-6">
      <PageHeader title="Purchase History" />
      <Suspense fallback={<UserPurchaseTableSkeleton />}>
        
      </Suspense>
    </div>
  )
}


