import React from 'react';
import EmptyState from '../Components/EmptyState';
import { useCricApi } from '../../api/cricApi';
import { formatMatchDate, getTeams } from '../../utils/matchUtils';

function TeamRow({ team }) {
    return (
        <div className='flex items-center justify-between mt-3'>
            <div className='flex items-center'>
                <img className='w-5 h-5 object-fill' src={team.img} alt='' />
                <span className='text-gray-600 text-sm font-normal ml-2 w-[90px] truncate'>{team.shortname}</span>
            </div>
            <div className='flex text-sm text-gray-700'>
                <span className='w-12 text-right'>{team.score ? team.score.r : '-'}</span>
                <span className='w-12 text-right'>{team.score ? team.score.o : '-'}</span>
                <span className='w-14 text-right'>{team.score ? team.score.w : '-'}</span>
            </div>
        </div>
    );
}

function AllMatchsList() {
    const { data: matches, loading, error } = useCricApi('matches', { offset: 0 });

    if (!matches || matches.length === 0) {
        return <EmptyState loading={loading} error={error} />;
    }

    return (
        <div className='max-w-full h-full gap-4 flex flex-wrap justify-center items-start m-auto'>
            {matches.map((match) => (
                <div key={match.id} className='w-[320px] min-h-[200px] mt-5 shadow-md rounded p-3 flex flex-col'>
                    <div className='flex justify-between'>
                        <p className='text-blue-500 font-normal text-sm uppercase'>{match.matchType}</p>
                        <p className='text-blue-500 font-normal text-sm'>{formatMatchDate(match.dateTimeGMT)}</p>
                    </div>
                    <p className='mt-1 text-xs text-gray-500 truncate' title={match.name}>{match.name}</p>

                    <div className='mt-3 flex justify-between text-xs text-gray-500'>
                        <span>Teams</span>
                        <div className='flex'>
                            <span className='w-12 text-right'>Runs</span>
                            <span className='w-12 text-right'>Overs</span>
                            <span className='w-14 text-right'>Wickets</span>
                        </div>
                    </div>
                    {getTeams(match).map((team) => (
                        <TeamRow key={team.name} team={team} />
                    ))}

                    <p className='mt-auto pt-4 text-center font-normal text-sm text-red-600'>{match.status}</p>
                </div>
            ))}
        </div>
    );
}

export default AllMatchsList;
