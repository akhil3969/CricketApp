import React, { useState } from 'react';
import EmptyState from '../Components/EmptyState';
import SearchBox from './SearchBox';
import { useCricApi } from '../../api/cricApi';
import useDebouncedValue from '../../hooks/useDebouncedValue';

function CountRow({ label, value }) {
    return (
        <div className='flex justify-between border-b-2 border-blue-100 pb-1'>
            <h3 className='mt-5 text-gray-600 font-normal text-sm uppercase'>{label}</h3>
            <span className='mt-5 ml-4 text-xs text-gray-800'>{value}</span>
        </div>
    );
}

function SeriesList() {
    const [searchQuery, setSearchQuery] = useState('');
    const search = useDebouncedValue(searchQuery.trim());
    const { data: allSeries, loading, error } = useCricApi('series', { offset: 0, search });

    return (
        <div className='max-w-[700px] mx-auto'>
            <SearchBox value={searchQuery} onChange={setSearchQuery} placeholder='Search series...' />

            {allSeries && allSeries.length > 0 ? (
                allSeries.map((series) => (
                    <div key={series.id} className='bg max-w-full flex flex-wrap gap-6 justify-between p-4 px-5 mt-5 shadow rounded'>
                        <div>
                            <h2 className='mb-5 text-base font-bold text-gray-700 border-b-2 border-purple-400 inline-block pb-1'>Dates</h2>
                            <div className='flex flex-col'>
                                <p className='mt-5 text-gray-600 font-normal text-sm'>Start <span className='ml-4 text-xs text-gray-800'>{series.startDate}</span></p>
                                <p className='mt-3 text-gray-600 font-normal text-sm'>End <span className='ml-4 text-xs text-gray-800'>{series.endDate}</span></p>
                            </div>
                        </div>
                        <div>
                            <h2 className='mb-5 text-base font-bold text-gray-700 border-b-2 border-purple-400 inline-block pb-1'>Series</h2>
                            <p className='w-[250px] mt-5 text-gray-600 font-normal text-sm truncate-2'>{series.name}</p>
                        </div>
                        <div>
                            <h2 className='mb-3 text-base font-bold text-gray-700 border-b-2 border-purple-400 inline-block pb-1'>Matches</h2>
                            <div className='flex flex-col'>
                                <CountRow label='ODI' value={series.odi} />
                                <CountRow label='T20' value={series.t20} />
                                <CountRow label='Test' value={series.test} />
                                <CountRow label='Squads' value={series.squads} />
                                <div className='flex justify-end items-end'>
                                    <h3 className='mt-5 text-gray-600 font-normal text-sm uppercase'>Total</h3>
                                    <span className='mt-5 text-gray-600 font-normal text-sm uppercase ml-5'>{series.matches}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <EmptyState loading={loading} error={error} message={search ? `No series found for "${search}".` : undefined} />
            )}
        </div>
    );
}

export default SeriesList;
