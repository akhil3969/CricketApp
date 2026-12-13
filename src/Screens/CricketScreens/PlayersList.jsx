import React, { useState } from 'react';
import EmptyState from '../Components/EmptyState';
import PlayerDetails from './PlayerDetails';
import SearchBox from './SearchBox';
import { useCricApi } from '../../api/cricApi';
import useDebouncedValue from '../../hooks/useDebouncedValue';

const DEFAULT_AVATAR =
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Avatar_icon_green.svg/768px-Avatar_icon_green.svg.png';

function PlayersList() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedPlayer, setSelectedPlayer] = useState(null);
    const search = useDebouncedValue(searchQuery.trim());
    const { data: players, loading, error } = useCricApi('players', { offset: 0, search });

    return (
        // The search box stays visible even when there are no results,
        // so the user can always change the search.
        <div className='max-w-[700px] mx-auto'>
            <SearchBox value={searchQuery} onChange={setSearchQuery} placeholder='Search players...' />

            {players && players.length > 0 ? (
                <ul className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
                    {players.map((person) => (
                        <li key={person.id} className='col-span-1 divide-y divide-gray-200 rounded-lg bg-white shadow mt-10'>
                            <div className='flex w-full items-center justify-between space-x-6 p-6'>
                                <div className='flex-1 truncate'>
                                    <h3 className='truncate text-sm font-medium text-gray-900'>{person.name}</h3>
                                    <p className='mt-1 truncate text-sm text-gray-500'>{person.country}</p>
                                </div>
                                <img className='h-10 w-10 flex-shrink-0 rounded-full bg-gray-300' src={DEFAULT_AVATAR} alt='' />
                            </div>
                            <button
                                type='button'
                                onClick={() => setSelectedPlayer(person)}
                                className='w-full -mt-px p-3 text-center text-sm text-gray-600 hover:text-[#cc70b7]'
                            >
                                View Profile
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <EmptyState loading={loading} error={error} message={search ? `No players found for "${search}".` : undefined} />
            )}

            {selectedPlayer && <PlayerDetails player={selectedPlayer} onClose={() => setSelectedPlayer(null)} />}
        </div>
    );
}

export default PlayersList;
