import React from 'react'
import { getProducts } from '../api-services/productApi'
import ProductList from '../components/homeComponents/ProductList'

export default async function AllProducts() {
  let data = await getProducts() 

  return (
    <div>
      <h2 className='text-black text-center text-3xl'>All Products </h2>
      <ProductList data = {data} />
    </div>
  )
}


