import React from 'react'

const HomeProductCard = () => {
  return (
    <figure className='bg-lime-200 rounded-lg shadow-md p-4'>
        <img src = "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dmVnZXRhYmxlfGVufDB8fDB8fHww"
            alt = "" />
        <h3 className='text-2xl text-gray-950'>
            Fresh Vegetables
        </h3> 

        <p className='text-md text-mauve-900'>
            Handpicked, farm-fresh vegetables packed with nutrients and natural goodness. 
            Enjoy crisp, healthy, and high-quality produce delivered straight to your doorstep. 🥕🥦🍅
        </p>  

        <button className='bg-lime-200 text-black px-4 py-2 border-2 rounded-2xl'>
            Explore more
        </button> 

    </figure>
  )
}

export default HomeProductCard
