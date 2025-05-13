import { LoadingSpinner } from "@/components/LoadingSpinner"
import { PageHeader } from "@/components/PageHeader"
import { db } from "@/drizzle/db"
import { ProductTable } from "@/drizzle/schema"
import { getCurrentUser } from "@/features/auth/nextjs/currentUser"

import { userOwnsProduct } from "@/features/products/db/products"
import { wherePublicProducts } from "@/features/products/permissions/products"
import { PurchaseForm } from "@/features/purchases/components/purchaseForm"

import { and, eq } from "drizzle-orm"
import Link from "next/link"

import { notFound, redirect } from "next/navigation"
import { Suspense } from "react"

export default function PurchasePage({
  params,
  searchParams,
}: {
  params: Promise<{ productId: string }>
  searchParams: Promise<{ authMode: string }>
}) {
  return (
    <Suspense fallback={<LoadingSpinner className="my-6 size-36 mx-auto" />}>
      <SuspendedComponent params={params} searchParams={searchParams} />
    </Suspense>
  )
}

async function SuspendedComponent({
  params,
}: {
  params: Promise<{ productId: string }>
  searchParams: Promise<{ authMode: string }>
}) {
  const { productId } = await params
  const  user  = await getCurrentUser()
  const product = await getPublicProduct(productId)

  if (product == null) return notFound()

  if (user != null) {
    if (await userOwnsProduct({ userId: user.id, productId })) {
      redirect("/courses")
    }
   
    return (
      <div className="container my-6">
        <PurchaseForm price={product.price} userId={user.id} productId={product.id}/>
      </div>
    )
  }

 
 

  return (
    <div className="container my-6 flex flex-col items-center">
      <PageHeader title="You need an account to make a purchase" />
      <Link href="/sign-in">sign In</Link>
      
    </div>
  )
}

async function getPublicProduct(id: string) {


  return db.query.ProductTable.findFirst({
    columns: {
      name: true,
      id: true,
      imageUrl: true,
      description: true,
      price: true,
    },
    where: and(eq(ProductTable.id, id), wherePublicProducts),
  })
}
