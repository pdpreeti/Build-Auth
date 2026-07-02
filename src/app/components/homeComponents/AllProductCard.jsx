import Link from 'next/link'
import React from 'react'

const AllProductCard = ({ data }) => {
    let {title,description,price,thumbnail} = data
    return (
        <>
            {
                data ?

                    <figure className=' rounded-lg bg-cyan-100 p-4'>
                        <img src= {thumbnail} 
                             alt= ""   
                        />
                        <h3 className='text-2xl text-gray-950'>
                            {title}
                        </h3>

                        <h3 className='text-2xl text-gray-950'>
                            {price}$
                        </h3>

                        <p className='text-md text-mauve-900'>
                            {description} 
                        </p>

                        <button className='bg-cyan-100 text-black px-4 py-2 border-2 rounded-2xl'>
                            <Link href={`/all-products/${data.id}`}> Explore more </Link>
                        </button>

                    </figure>
                :
                    <figure>

                    </figure>
            }

        </>
    )
}

export default AllProductCard
