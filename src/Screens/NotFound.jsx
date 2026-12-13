import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <div className='flex flex-col items-center justify-center text-center px-6 py-32'>
            <p className='text-6xl font-bold text-[#b21a53]'>404</p>
            <h1 className='mt-4 text-2xl font-semibold text-gray-900'>Page not found</h1>
            <p className='mt-2 text-gray-600'>That page doesn't exist. It may have been moved.</p>
            <Link to='/' className='mt-8 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500'>
                Back to home
            </Link>
        </div>
    );
}

export default NotFound;
