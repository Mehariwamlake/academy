"use client"

import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/formats';
import axios from 'axios';
import { useState } from 'react'

interface CourseEnrollButtonProps {
  productId: string;
  price: number;
}

const ProductEnrollButton = ({productId, price}: CourseEnrollButtonProps) => {
  
  const [isLoading, setIsloading] = useState(false)
  
  const onClick = async () => {
    
      setIsloading(true);
      
      const response = await axios.post(`/api/product/${productId}/checkout`);
      const data = response.data;
      
      console.log(data);
      window.location.assign(response.data.checkout_url)
    
     
  }

  return (
    <Button className='fixed bottom-0 w-full z-50 right-0 py-6 md:py-4 rounded-none md:rounded-full md:relative md:w-auto' disabled={isLoading} onClick={onClick}>
      Enroll For: {formatPrice(price)}
    </Button>
  )
}

export default ProductEnrollButton