'use server';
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
} from "@/components/ui/carousel";

export default async function Products() {
  const products = await getPublicProducts();

  return (
    <div className="flex flex-col items-center justify-center py-10 w-full" id="products">
      <Carousel
        opts={{
          align: "start",
        }}
        className="w-full px-4 sm:px-6 lg:px-8"
      >
        {/* Hide Prev button on small screens */}
        <CarouselPrevious className="hidden sm:flex" />
        
        <CarouselContent>
          {products.map((product) => (
            <CarouselItem
              key={product.id}
              className="basis-full sm:basis-1/2 lg:basis-1/3 px-2"
            >
              <ProductCard priceInDollars={100} {...product} />
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Hide Next button on small screens */}
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
    </div>
  );
}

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
  });
}
