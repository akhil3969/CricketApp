import React from 'react'
import { Link } from 'react-router-dom'

// Short guides for newer fans. Live headlines are on the dashboard's News tab.
const guides = [
    {
        id: 'formats',
        category: 'Basics',
        title: 'Test, ODI and T20: the three formats',
        description:
            'Test matches last up to five days with two innings per side. One Day Internationals give each team 50 overs, and T20 games just 20 overs each, which makes them the fastest format.',
    },
    {
        id: 'powerplay',
        category: 'Rules',
        title: 'What is a powerplay?',
        description:
            'In limited-overs cricket the first overs of an innings are a powerplay: only two fielders may stand outside the 30-yard circle, so batters can attack more freely.',
    },
    {
        id: 'dls',
        category: 'Rules',
        title: 'How rain-affected matches are decided',
        description:
            'When weather cuts overs from a limited-overs match, the Duckworth-Lewis-Stern (DLS) method sets a fair revised target based on the overs and wickets each side has left.',
    },
]

function LatestNewsUpdates() {
    return (
        <div className="bg-gradient-to-br from-blue-50 to-purple-100 py-10 sm:py-16">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:mx-0">
                    <h2 className="text-base font-bold tracking-tight text-gray-900 md:text-4xl">Cricket Explained</h2>
                    <p className="mt-2 text-lg leading-8 text-gray-600">
                        New to the game? Start here. For today's headlines, open the{' '}
                        <Link to="/dashboard" className="font-semibold text-[#b21a53] hover:underline">live dashboard</Link>.
                    </p>
                </div>
                <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {guides.map((guide) => (
                        <article key={guide.id} className="flex max-w-xl flex-col items-start">
                            <span className="rounded-full bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-600">
                                {guide.category}
                            </span>
                            <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900">{guide.title}</h3>
                            <p className="mt-5 text-sm leading-6 text-gray-600">{guide.description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default LatestNewsUpdates
