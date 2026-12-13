import React from 'react';
import mi from '../Assets/teams/mi.jpg';
import csk from '../Assets/teams/csk.png';
import rcb from '../Assets/teams/rcb.jpeg';
import gt from '../Assets/teams/gt.svg';

function OurTeam() {

    const people = [
        {
            name: 'Mumbai Indians',
            imageUrl: mi,
        },
        {
            name: 'Chennai Super Kings',
            imageUrl: csk,
        },

        {
            name: 'Royal Challengers Bangalore',
            imageUrl: rcb,
        },
        {
            name: 'Gujarat Titans',
            imageUrl: gt,
        },

    ]

    return (
        <>
            <div className="bg-[#F5F5F5] py-32">
                <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
                    <div className="mx-auto max-w-2xl">
                        <h2 className="text-2xl font-bold tracking-tight text-gray-900 md:text-4xl">Popular Teams</h2>
                        <p className="mt-4 text-lg leading-8 text-gray-600">
                            Follow the biggest franchises of the Indian Premier League.
                        </p>
                    </div>
                    <ul
                       
                        className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4"
                    >
                        {people.map((person) => (
                            <li key={person.name}>
                                <img className="mx-auto h-56 w-56 rounded-full" src={person.imageUrl} alt="" />
                                <h3 className="mt-6 text-base font-semibold leading-7 tracking-tight text-gray-900">{person.name}</h3>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

        </>
    )
}

export default OurTeam