import React, { useState, useEffect } from 'react'
import emptyImg from "../Assets/Empty.svg";


function News() {

    const [newsList, setNewsList] = useState([]);

    useEffect(() => {
        fetch(`https://newsapi.org/v2/top-headlines?country=in&category=sports&apiKey=7f5d937ac60449dcabfb74fb45d958b0`)
            .then(response => response.json())
            .then(data => {
                setNewsList(data.articles);
            })
            .catch(error => {
                console.error('Error fetching data:', error);
            });
    }, []);

    return (
        <div className='max-w-[700px] mx-auto'>

            {newsList.map((news, index) => (
                <div key={index} className='max-w-full p-4 px-5 mt-5 shadow rounded'>
                    <div className='w-full text-end'>
                        <h1 className='mb-5 text-sm font-normal text-gray-600 inline-block pb-1'>{new Date(news.publishedAt).toLocaleString()}</h1>
                    </div>
                    <div className='truncate-2 flex flex-wrap mt-3 md:mt-0'>
                        <img className='w-[260px] h-[180px] rounded-md bg-gray-50' src={news.urlToImage || "https://i.pinimg.com/736x/26/91/f2/2691f2fa1a0f078f5f274edf7fea6763.jpg"} alt='' />
                        <div className='w-[390px] flex flex-col'>
                            <h1 className='truncate-2 w-full mt-2 md:mt-0 ml-5 text-base font-xs text-gray-800 '>{news.title}</h1>
                            <p className='truncate-2 w-full ml-5 text-sm font-normal text-gray-500 mt-3'>
                                {news.description}
                            </p>
                        </div>
                    </div>
                    <div className='m-auto text-center'>
                        <a href={news.url} target="_blank" rel="noopener noreferrer" className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4  hover:border-transparent rounded">
                            Read more
                        </a>
                    </div>
                </div>
            ))}


        </div>


    )
}

export default News