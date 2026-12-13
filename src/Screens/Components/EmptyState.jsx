import React from 'react';
import emptyImg from '../Assets/Empty.svg';

/** Shown when a list is loading, failed, or has nothing to show. */
function EmptyState({ loading = false, error = '', message = 'No Data Available' }) {
    if (loading) {
        return (
            <div className='w-full flex flex-col justify-center items-center py-10'>
                <div className='h-10 w-10 rounded-full border-4 border-pink-200 border-t-[#cc70b7] animate-spin' />
                <p className='mt-3 text-gray-500 text-sm'>Loading…</p>
            </div>
        );
    }

    return (
        <div className='w-full h-full flex flex-col text-center justify-center items-center mt-[15px] px-4'>
            <img className='w-auto h-[160px] object-contain' src={emptyImg} alt='' />
            <p className={`font-normal text-base ${error ? 'text-red-600' : 'text-gray-700'}`}>
                {error || message}
            </p>
        </div>
    );
}

export default EmptyState;
