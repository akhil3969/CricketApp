import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../Assets/cricket_logo.png'

const appLinks = [
    { name: 'Home', to: '/' },
    { name: 'Live Scores', to: '/dashboard' },
    { name: 'Login', to: '/login' },
    { name: 'Sign up', to: '/registration' },
]

const dataSources = [
    { name: 'CricAPI (scores, series, players)', href: 'https://cricketdata.org/' },
    { name: 'NewsAPI (headlines)', href: 'https://newsapi.org/' },
]

function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">Footer</h2>
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 lg:px-8">
                <div className="grid gap-10 md:grid-cols-3">
                    <div>
                        <div className="flex items-center gap-3">
                            <img className="h-10 w-auto" src={logo} alt="" />
                            <span className="text-lg font-semibold text-gray-900">Live Cricket</span>
                        </div>
                        <p className="mt-4 text-sm leading-6 text-gray-600">
                            Live scores, series, player profiles and cricket news, in one place.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold leading-6 text-gray-900">Explore</h3>
                        <ul className="mt-4 space-y-3">
                            {appLinks.map((item) => (
                                <li key={item.name}>
                                    <Link to={item.to} className="text-sm leading-6 text-gray-600 hover:text-gray-900">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold leading-6 text-gray-900">Data sources</h3>
                        <ul className="mt-4 space-y-3">
                            {dataSources.map((item) => (
                                <li key={item.name}>
                                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm leading-6 text-gray-600 hover:text-gray-900">
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <p className="mt-12 border-t border-gray-900/10 pt-8 text-xs leading-5 text-gray-500">
                    &copy; {new Date().getFullYear()} Live Cricket. Built with React, Tailwind CSS and Firebase.
                </p>
            </div>
        </footer>
    )
}

export default Footer
