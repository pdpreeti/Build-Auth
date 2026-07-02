"use client"
import React, { useState } from 'react'
import AllProductCard from './AllProductCard';

const ProductList = ({ data }) => {
    let [product, setProduct] = useState(data);
    return (
        <div className="max-w-[1320px] mx-auto">
            <div className='grid grid-cols-4 gap-4'>

                {data?.map((obj, index) => (
                    <AllProductCard key={index} data={obj} />
                ))}

            </div>
        </div>
    )
}

export default ProductList
