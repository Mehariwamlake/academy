
import { LoadingSpinner } from "@/components/LoadingSpinner"





import {  Suspense } from "react"


export default async function PurchasePage({}: {
  params: Promise<{ purchaseId: string }>
}) {
  

  return (
    <div className="container my-6">
      <Suspense fallback={<LoadingSpinner className="size-36 mx-auto" />}>
        
      </Suspense>
    </div>
  )
}






