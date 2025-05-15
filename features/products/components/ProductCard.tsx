import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { formatPrice } from "@/lib/formats"

import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"
import { cn } from "@/lib/utils"

export function ProductCard({
  id,
  imageUrl,
  name,
  priceInDollars,
  description,
}: {
  id: string
  imageUrl: string
  name: string
  priceInDollars: number
  description: string
}) {
  return (
    <Link href={`/products/${id}`} className="group">
      <Card className={cn(
        "overflow-hidden flex flex-col w-full max-w-sm rounded-2xl shadow-md transition-all duration-300 ease-in-out hover:shadow-xl hover:scale-[1.015] bg-card"
      )}>
        <div className="relative aspect-video w-full">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover transition-all duration-300 group-hover:scale-105"
          />
        </div>
        <CardHeader className="space-y-1 pb-2">
          <CardDescription>
            <Suspense fallback={formatPrice(priceInDollars)}>
              <Price price={priceInDollars} />
            </Suspense>
          </CardDescription>
          <CardTitle className="text-xl font-semibold">{name}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground line-clamp-3">
          {description}
        </CardContent>
        <CardFooter className="mt-auto pt-4">
          <Button className="w-full text-sm font-medium" asChild>
            <Link href={`/products/${id}`}>View Course</Link>
          </Button>
        </CardFooter>
      </Card>
    </Link>
  )
}

async function Price({ price }: { price: number }) {
  if (price === 0) {
    return <span className="font-semibold text-green-600">Free</span>
  }

  return (
    <div className="flex gap-2 items-baseline">
      <span className="line-through text-xs opacity-50">
        {formatPrice(price * 2)}
      </span>
      <span className="text-primary font-medium">{formatPrice(price)}</span>
    </div>
  )
}
