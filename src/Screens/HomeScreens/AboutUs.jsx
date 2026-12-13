import React from 'react'
import { Link } from 'react-router-dom'
import aboutImg from "../Assets/about-img.png"

export default function AboutUs() {
    return (
        <>
            <section className="text-gray-700 body-font border-t border-gray-200">
                <div className="container px-5 py-24 mx-auto flex flex-wrap">
                    <div className="lg:w-1/2 w-full mb-10 lg:mb-0 rounded-lg overflow-hidden">
                        <img alt="feature" className="object-cover object-center h-full w-full" src={aboutImg} />
                    </div>
                    <div className="flex flex-col flex-wrap lg:py-6 -mb-10 lg:w-1/2 lg:pl-12 lg:text-left text-center">
                        <h3 className='text-base md:text-[40px] text-gray-900 font-bold'>About US</h3>
                        <p className='text-gray-600 font-normal text-sm leading-loose mt-4'>
                            Live Cricket is a web app for cricket fans who want every score in one place.
                            It shows live and recent matches from around the world, with runs, wickets and overs
                            for both teams, updated from CricAPI.
                        </p>
                        <p className='text-gray-600 font-normal text-sm leading-loose mt-4'>
                            Beyond the scoreboard you can browse every current series and how many ODI, T20 and Test
                            matches it has, search for any player to see their role, batting and bowling style,
                            and catch up on the latest cricket headlines.
                        </p>
                        <p className='text-gray-600 font-normal text-sm leading-loose mt-4'>
                            Create a free account to open the live dashboard.
                        </p>
                        <Link to="/dashboard" className="w-[180px] text-center mt-10 bg-transparent hover:bg-[#C14770] text-blue-700 font-semibold hover:text-white py-2 px-4 border border-[#C14770] hover:border-transparent rounded capitalize">
                            Open live scores
                        </Link>
                    </div>
                </div>
            </section>

        </>
    )
}
