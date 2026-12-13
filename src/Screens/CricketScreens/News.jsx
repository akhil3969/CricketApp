import React, { useEffect, useState } from 'react';
import EmptyState from '../Components/EmptyState';
import { NEWS_API_KEY } from '../../config';

const FALLBACK_IMG = 'https://i.pinimg.com/736x/26/91/f2/2691f2fa1a0f078f5f274edf7fea6763.jpg';

function News() {
    const [newsList, setNewsList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!NEWS_API_KEY) {
            setError('News API key is missing. Add REACT_APP_NEWS_API_KEY to your .env file.');
            setLoading(false);
            return undefined;
        }

        let ignore = false;
        const query = new URLSearchParams({ q: 'cricket', language: 'en', sortBy: 'publishedAt', pageSize: '20', apiKey: NEWS_API_KEY });

        fetch(`https://newsapi.org/v2/everything?${query}`)
            .then((response) => response.json())
            .then((data) => {
                if (ignore) return;
                if (data.status !== 'ok') throw new Error(data.message || 'Could not load news.');
                // NewsAPI marks removed articles with the title "[Removed]".
                setNewsList((data.articles || []).filter((a) => a.title && a.title !== '[Removed]'));
            })
            .catch((err) => {
                if (!ignore) setError(err.message);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, []);

    if (newsList.length === 0) {
        return <EmptyState loading={loading} error={error} message='No cricket news right now.' />;
    }

    return (
        <div className='max-w-[700px] mx-auto'>
            {newsList.map((news) => (
                <article key={news.url} className='max-w-full p-4 px-5 mt-5 shadow rounded'>
                    <div className='w-full flex justify-between text-sm text-gray-500 mb-4'>
                        <span>{news.source?.name}</span>
                        <time dateTime={news.publishedAt}>{new Date(news.publishedAt).toLocaleString()}</time>
                    </div>
                    <div className='flex flex-col md:flex-row gap-5'>
                        <img
                            className='w-full md:w-[260px] h-[180px] object-cover rounded-md bg-gray-50 flex-shrink-0'
                            src={news.urlToImage || FALLBACK_IMG}
                            alt=''
                            onError={(e) => { e.currentTarget.src = FALLBACK_IMG; }}
                        />
                        <div className='flex flex-col'>
                            <h2 className='truncate-2 text-base text-gray-800 font-semibold'>{news.title}</h2>
                            <p className='truncate-2 text-sm font-normal text-gray-500 mt-3'>{news.description}</p>
                        </div>
                    </div>
                    <div className='mt-4 text-center'>
                        <a
                            href={news.url}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='inline-block bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 rounded'
                        >
                            Read more
                        </a>
                    </div>
                </article>
            ))}
        </div>
    );
}

export default News;
