import React, { useEffect } from 'react';
import EmptyState from '../Components/EmptyState';
import { useCricApi } from '../../api/cricApi';

const DEFAULT_AVATAR =
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Avatar_icon_green.svg/768px-Avatar_icon_green.svg.png';

function formatDate(value) {
    if (!value) return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? value
        : date.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
}

function DetailRow({ label, value }) {
    return (
        <div className='px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0'>
            <dt className='text-sm font-medium leading-6 text-gray-900'>{label}</dt>
            <dd className='mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0'>{value || '-'}</dd>
        </div>
    );
}

/** Pop-up with a player's bio, loaded from CricAPI's players_info endpoint. */
function PlayerDetails({ player, onClose }) {
    const { data: bio, loading, error } = useCricApi('players_info', { id: player.id });

    // Close the pop-up with the Escape key.
    useEffect(() => {
        const onKeyDown = (e) => e.key === 'Escape' && onClose();
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [onClose]);

    return (
        <div
            className='z-50 fixed top-0 left-0 h-screen w-screen flex items-center justify-center p-5 bg-gray-800 bg-opacity-60'
            onClick={onClose}
        >
            <div
                role='dialog'
                aria-modal='true'
                aria-label='Player bio data'
                className='w-full max-w-[420px] max-h-[90vh] bg-white rounded-lg overflow-hidden flex flex-col'
                onClick={(e) => e.stopPropagation()}
            >
                <header className='flex items-center justify-between py-4 px-6 border-b border-gray-200'>
                    <p className='font-semibold text-gray-900 text-lg'>Player Bio Data</p>
                    <button type='button' onClick={onClose} aria-label='Close'>
                        <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='w-6 h-6'>
                            <path strokeLinecap='round' strokeLinejoin='round' d='M6 18 18 6M6 6l12 12' />
                        </svg>
                    </button>
                </header>

                <div className='px-6 py-5 overflow-y-auto'>
                    {bio && !Array.isArray(bio) ? (
                        <>
                            <div className='flex items-center gap-4'>
                                <img className='w-20 h-20 object-cover rounded-full bg-gray-50' alt='' src={bio.playerImg || DEFAULT_AVATAR} />
                                <div>
                                    <p className='text-lg font-semibold text-gray-900'>{bio.name}</p>
                                    <p className='text-sm text-gray-500'>{bio.country}</p>
                                </div>
                            </div>
                            <dl className='mt-6 border-t border-gray-100 divide-y divide-gray-100'>
                                <DetailRow label='Role' value={bio.role} />
                                <DetailRow label='Date of birth' value={formatDate(bio.dateOfBirth)} />
                                <DetailRow label='Place of birth' value={bio.placeOfBirth} />
                                <DetailRow label='Batting style' value={bio.battingStyle} />
                                <DetailRow label='Bowling style' value={bio.bowlingStyle} />
                            </dl>
                        </>
                    ) : (
                        <EmptyState loading={loading} error={error} message='No details available for this player.' />
                    )}
                </div>
            </div>
        </div>
    );
}

export default PlayerDetails;
