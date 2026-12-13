import React, { useCallback, useEffect, useRef, useState } from 'react';
import TabScreen from './TabScreen';
import EmptyState from '../Components/EmptyState';
import vsLogo from '../Assets/vs_logo.png';
import { useCricApi } from '../../api/cricApi';
import { formatMatchDate, getTeams } from '../../utils/matchUtils';

function TeamScore({ team }) {
    return (
        <>
            <div className='flex items-center'>
                <img className='w-5 h-5 object-cover' src={team.img} alt='' />
                <h2 className='text-[13px] font-semibold text-gray-600 ml-3 truncate'>{team.shortname}</h2>
            </div>
            <div className='flex flex-col'>
                {team.score ? (
                    <>
                        <p className='text-[14px] text-gray-800 font-normal mt-2'>R: <span className='ml-3'>{team.score.r}</span></p>
                        <p className='text-[14px] text-gray-800 font-normal mt-2'>W: <span className='ml-3'>{team.score.w}</span></p>
                        <p className='text-[14px] text-gray-800 font-normal mt-2'>O: <span className='ml-3'>{team.score.o}</span></p>
                    </>
                ) : (
                    <span className='mt-4 text-gray-500 text-[12px] text-center font-normal'>Yet to bat</span>
                )}
            </div>
        </>
    );
}

function LiveMatchCard({ match }) {
    const [teamA, teamB] = getTeams(match);
    const isLive = match.matchStarted && !match.matchEnded;

    return (
        <li
            className='rounded-lg shadow p-3 flex flex-col flex-shrink-0 snap-start'
            style={{ backgroundImage: 'linear-gradient(to top, #dad4ec 0%, #dad4ec 1%, #f3e7e9 100%)' }}
        >
            <div className='flex justify-between items-center'>
                {isLive ? (
                    <span className='flex items-center gap-1'>
                        <span className='relative flex h-3 w-3'>
                            <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75' />
                            <span className='relative inline-flex rounded-full h-3 w-3 bg-green-500' />
                        </span>
                        <p className='text-[12px] text-green-600 tracking-wide'>LIVE</p>
                    </span>
                ) : (
                    <p className='text-[12px] text-gray-500 tracking-wide'>{match.matchEnded ? 'ENDED' : 'UPCOMING'}</p>
                )}
                <img className='h-7 w-auto object-cover' src={vsLogo} alt='versus' />
                <p className='text-[12px] text-gray-800 font-semibold tracking-wide uppercase'>{match.matchType}</p>
            </div>

            <div className='w-[260px] border border-gray-300 rounded-lg p-2 mt-3'>
                <div className='flex justify-between'>
                    <div className='w-1/2 pr-2 border-r border-gray-300'>{teamA && <TeamScore team={teamA} />}</div>
                    <div className='w-1/2 pl-2'>{teamB && <TeamScore team={teamB} />}</div>
                </div>
            </div>

            <div className='w-[240px] flex flex-col justify-center items-center text-center mx-auto mt-2'>
                <p className='text-sm text-gray-500'>{formatMatchDate(match.dateTimeGMT)}</p>
                <p className='text-sm text-gray-700'>{match.status}</p>
            </div>
        </li>
    );
}

function AllLiveMathces() {
    const { data: matches, loading, error } = useCricApi('currentMatches', { offset: 0 });
    const carousel = useRef(null);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);

    const updateArrows = useCallback(() => {
        const el = carousel.current;
        if (!el) return;
        setCanScrollPrev(el.scrollLeft > 0);
        setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    }, []);

    // Re-check the arrows once matches have loaded and whenever the window resizes.
    useEffect(() => {
        updateArrows();
        window.addEventListener('resize', updateArrows);
        return () => window.removeEventListener('resize', updateArrows);
    }, [matches, updateArrows]);

    const scrollBy = (direction) => {
        const el = carousel.current;
        if (el) el.scrollBy({ left: direction * el.clientWidth, behavior: 'smooth' });
    };

    const hasMatches = matches && matches.length > 0;

    return (
        <>
            <div className='w-full pt-4 pb-2 relative'>
                <h1 className='px-10 mb-3 text-xl font-bold text-gray-800'>Current Matches</h1>

                {hasMatches ? (
                    <div className='relative'>
                        <div className='flex justify-between absolute w-full h-full pointer-events-none'>
                            <button
                                onClick={() => scrollBy(-1)}
                                disabled={!canScrollPrev}
                                className='pointer-events-auto text-gray-900 opacity-75 hover:opacity-100 disabled:opacity-25 disabled:cursor-not-allowed z-10 transition-all ease-in-out duration-300'
                            >
                                <svg xmlns='http://www.w3.org/2000/svg' className='h-12 w-10' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
                                    <path strokeLinecap='round' strokeLinejoin='round' d='M15 19l-7-7 7-7' />
                                </svg>
                                <span className='sr-only'>Previous</span>
                            </button>
                            <button
                                onClick={() => scrollBy(1)}
                                disabled={!canScrollNext}
                                className='pointer-events-auto text-gray-900 opacity-75 hover:opacity-100 disabled:opacity-25 disabled:cursor-not-allowed z-10 transition-all ease-in-out duration-300'
                            >
                                <svg xmlns='http://www.w3.org/2000/svg' className='h-12 w-10' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
                                    <path strokeLinecap='round' strokeLinejoin='round' d='M9 5l7 7-7 7' />
                                </svg>
                                <span className='sr-only'>Next</span>
                            </button>
                        </div>
                        <ul
                            ref={carousel}
                            onScroll={updateArrows}
                            className='px-10 relative flex gap-3 overflow-hidden scroll-smooth snap-x snap-mandatory touch-pan-x z-0'
                        >
                            {matches.map((match) => (
                                <LiveMatchCard key={match.id} match={match} />
                            ))}
                        </ul>
                    </div>
                ) : (
                    <EmptyState loading={loading} error={error} message='No current matches right now.' />
                )}
            </div>

            <TabScreen />
        </>
    );
}

export default AllLiveMathces;
