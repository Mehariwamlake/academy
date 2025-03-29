import React from "react";
import { db } from "@/drizzle/db";
import { wherePublicProducts } from "@/features/products/permissions/products";
import { ProductCard } from "@/features/products/components/ProductCard";
import { ProductTable } from "@/drizzle/schema";
import { asc } from "drizzle-orm";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export default async function Products() {
  const products = await getPublicProducts()


  return (
    <div
      className="flex flex-col items-center justify-center py-20"
      id="products"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
        Courses
      </h1>
      
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent>
          {products.map(product => (
            <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
              <ProductCard priceInDollars={0}  {...product} />
            </CarouselItem>

          ))}

          </CarouselContent>
        </Carousel>

    
    </div>
  );
};

async function getPublicProducts() {


  return db.query.ProductTable.findMany({
    columns: {
      id: true,
      name: true,
      description: true,

      imageUrl: true,
    },
    where: wherePublicProducts,
    orderBy: asc(ProductTable.name),
  })
}