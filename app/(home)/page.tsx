import { db } from "@/drizzle/db";
import { ProductTable } from "@/drizzle/schema";
import FaqList from "@/features/home/components/faq";
import ClientComponent from "@/features/home/components/HeroSection";
import JoinOver from "@/features/home/components/Join-over";
import LearingPlatform from "@/features/home/components/learing-platform";
import Skill_gain from "@/features/home/components/skill_gain";
import SlidesPerView from "@/features/home/components/slide_events";
import { ProductCard } from "@/features/products/components/ProductCard";
import { wherePublicProducts } from "@/features/products/permissions/products";
import { asc } from "drizzle-orm";

 
 
 
 export default async function Home() {
   // Fetch categories and courses concurrently
   const products = await getPublicProducts()
 
   return (
     <>
       <div className="flex flex-col bg-[#F2F0EF] dark:bg-gray-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
         <div className="pt-20">
           <ClientComponent/>
          
           
         </div>
 
         <SlidesPerView />
         <Skill_gain />
 
         
         <LearingPlatform />
         <div className="container my-6">
           <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4">
             {products.map(product => (
               <ProductCard  priceInDollars={0} key={product.id} {...product} />
             ))}
           </div>
         </div>
 
         <FaqList />
         <JoinOver />
       </div>
     </>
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
   })
 }