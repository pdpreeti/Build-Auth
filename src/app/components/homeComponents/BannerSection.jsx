"use client"
import React from 'react'
import { useState } from "react";

export default function BannerSection() {

    let openEnquireModal = () => {
        console.log("enquire now button clicked ")
    }

    return (

        <section
            
         className='bg-center bg-cover h-screen w-[100%]'
         style = {
             {
                backgroundImage: 
                        'url("https://images.unsplash.com/vector-1739465030640-dc71c104683c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEzMXxNWFlQUGZQZGtjd3x8ZW58MHx8fHx8")'
             }
         }

        >

            <div className='max-w-[1000px] mx-auto h-full flex flex-col items-center '>
                <h1 className="text-6xl font-bold text-center text-black inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-md">
                    Welcome to QuickCart
                </h1>
                <p className='text-black text-center text-3xl inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-md'>
                    This is your one-stop destination for fresh groceries and daily essentials.
                    Shop quality products at affordable prices and enjoy a seamless online shopping experience.
                    Get fast, reliable doorstep delivery and save time with every order.
                </p>
                <button onClick={openEnquireModal} className=' text-black inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-md'>
                    Explore More
                </button>
            </div>

        </section>

    )
}


