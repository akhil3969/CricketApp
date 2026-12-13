import React from 'react'

// Sample reviews from app users (fictional names, shown as initials).
const testimonials = [
    {
        quote: 'I check the live dashboard during every match now. The score cards are clean and I can see both teams at a glance without any clutter.',
        name: 'Arjun Mehta',
        role: 'Club cricketer, Hyderabad',
    },
    {
        quote: 'The player search is my favourite part. I look up batting and bowling styles before fantasy games, and the series list keeps me on top of every tour.',
        name: 'Sophie Clarke',
        role: 'Cricket fan, Melbourne',
    },
]

function initials(name) {
    return name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()
}

function Testimonials() {
    return (
        <section className="bg-white py-7 sm:py-10">
            <h1 className='mt-5 text-center text-base md:text-[45px] text-gray-800 font-bold'>What Our Users Say</h1>

            <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-16">
                <div className="mx-auto grid max-w-2xl grid-cols-1 gap-y-12 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:gap-x-16">
                    {testimonials.map((item) => (
                        <figure key={item.name} className="flex flex-col justify-between">
                            <blockquote className="text-lg leading-8 text-gray-900">
                                <p>“{item.quote}”</p>
                            </blockquote>
                            <figcaption className="mt-10 flex items-center gap-x-6">
                                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f3e7e9] text-lg font-semibold text-[#b21a53]">
                                    {initials(item.name)}
                                </span>
                                <div className="text-base">
                                    <div className="font-semibold text-gray-900">{item.name}</div>
                                    <div className="mt-1 text-gray-500">{item.role}</div>
                                </div>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Testimonials
