import React from 'react'
import ProductCard from './HomeProductCard'

const LatestProduct = () => {
  return (
    <section className='bg-white py-10'>
        <h2 className='text-black text-center text-3xl'>Latest Products</h2>
        <div className='max-w-[1260px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10'>
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
    </section>
  )
}

export default LatestProduct
