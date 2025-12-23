import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, Home, ChevronLeft, ChevronRight, User, Minus, Square, X, Play } from 'lucide-react';
import image1 from './assets/image1.jpg'
import image2 from './assets/image2.jpg'
import image3 from './assets/image3.jpg'
import image4 from './assets/image4.jpg'
import image5 from './assets/image5.jpg'

const App = () => {
    const [currentLine, setCurrentLine] = useState(0);
    const lyricsRef = useRef(null);

    const lyrics = useMemo(() => [
        { time: 0, text: 'Oh, oh-oh-oh' },
        { time: 2, text: 'Oh, ooh' },
        { time: 10, text: 'Mamamatay akong nakangiti' },
        { time: 15, text: 'Kapag Ikaw ang nasa aking tabi' },
        { time: 19, text: 'Mabubuhay akong nagsisisi' },
        { time: 23, text: "Kapag 'sang araw hindi kita mapapangiti" },
        { time: 28, text: "Kalapastangan ang 'di Ka ibigin" },
        { time: 32, text: "Kalokohan ang 'di Ka isipin" },
        { time: 36, text: 'Kung ang mundo ay biglang gugunawin' },
        { time: 40, text: 'Ikaw ang una kong hahanapin' },
    ], []); 

    const playlists = [
        { image: image1, name: 'Liked Songs', count: '3,388 songs', active: true },
        { image: image2, name: 'Your Episodes', count: '7 Saved & downloaded episodes' },
        { image: image3, name: 'Design Podcasts', count: '9 playlists' },
        { image: image4, name: 'slowcore', count: 'Spotify' },
        { image: image5, name: 'wavy summer mixtape Vol. 1', count: 'Beck' },
    ];

    useEffect(() => {
        let timer;

        const playLyrics = (index) => {
            if(index >= lyrics.length) return;

            const nextTime = lyrics[index + 1]?.time ?? lyrics[index].time + 5; 
            const duration = (nextTime - lyrics[index].time) * 1000; 

            timer = setTimeout(() => {
            setCurrentLine(index + 1);
            playLyrics(index + 1);
            }, duration);
        };
        playLyrics(0);
        return () => clearTimeout(timer);
    }, [lyrics]);

    useEffect(() => {
        const container = lyricsRef.current;
        const activeLine = container?.children[currentLine];
        if(activeLine && container){
            container.scrollTo({
            top: activeLine.offsetTop - container.clientHeight / 2 + activeLine.clientHeight / 2,
            behavior: 'smooth',
            });
        }
    }, [currentLine]);


    return (
        <div className="flex h-screen bg-black text-white font-sans">
            <div className="w-80 bg-black flex flex-col">
                <div className="p-6">
                    <div className="flex items-center gap-4 mb-6">
                        <button className="text-gray-400 hover:text-white">
                            <ChevronLeft size={20} />
                        </button>
                        <button className="text-gray-400 hover:text-white">
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                <div className="flex-1 px-4">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-semibold flex items-center gap-2">
                            <button className="text-white">×</button>
                            <span className="bg-gray-700 px-3 py-1 rounded-full text-xs">Playlists</span>
                            <span className="text-gray-400 text-xs">By you</span>
                            <span className="text-gray-400 text-xs">Spotify</span>
                        </h2>
                        <button className="text-white">
                            <span className="text-2xl">+</span>
                        </button>
                    </div>

                    <div className="mb-4">
                        <Search size={16} className="text-gray-400 mb-4" />
                        <button className="text-xs text-gray-400 flex items-center gap-2">
                            Custom order <span className="text-lg">☰</span>
                        </button>
                    </div>

                    <div className="space-y-2">
                        {playlists.map((playlist, index) => (
                            <div key={index}
                                className={`flex items-center gap-3 p-2 rounded cursor-pointer ${
                                playlist.active ? 'bg-gray-900' : 'hover:bg-gray-900'
                                }`}>
                                <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-blue-500 rounded">
                                    <img 
                                        src={playlist.image}
                                        className='h-12 w-12 object-cover'
                                        alt="" 
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-sm font-medium truncate flex items-center gap-2">
                                        {playlist.name}
                                        {playlist.active && <span className="text-green-500">♫</span>}
                                    </div>
                                    <div className="text-xs text-gray-400 truncate">{playlist.count}</div>
                                </div>
                                {index === 2 && <ChevronRight size={16} className="text-gray-400" />}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex-1 bg-linear-to-b from-gray-900 to-black overflow-hidden flex flex-col">
                <div className="flex items-center justify-between p-4 bg-black bg-opacity-40">
                    <div className="flex items-center gap-4">
                        <button className="text-gray-400 hover:text-white">
                            <Home size={20} />
                        </button>
                        <div className="relative">
                            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="What do you want to play?"
                                className="bg-gray-800 text-white pl-10 pr-4 py-2 rounded-full text-sm w-96 focus:outline-none focus:ring-2 focus:ring-white"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                            <User size={16} className="text-black" />
                        </button>
                        <button className="text-gray-400 hover:text-white">
                            <Minus size={20} />
                        </button>
                        <button className="text-gray-400 hover:text-white">
                            <Square size={16} />
                        </button>
                        <button className="text-gray-400 hover:text-white">
                            <X size={20} />
                        </button>
                    </div>
                </div>

                <div className="flex-1 flex overflow-hidden p-8 gap-8">
                    <div className="flex-1 overflow-y-auto" ref={lyricsRef}>
                        <div className="space-y-6 max-w-2xl">
                            {lyrics.map((line, index) => (
                                <div key={index}
                                    className={`text-3xl transition-colors duration-300 ${
                                    index === currentLine ? 'text-white font-medium' : 'text-gray-500'
                                    }`}>
                                    {line.text || '\u00A0'}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="w-80 shrink-0">
                        <h3 className="text-sm font-semibold mb-4">Liked Songs</h3>
                        <div className="bg-linear-to-br from-red-600 to-orange-500 rounded-lg overflow-hidden mb-4">
                            <img
                                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23dc2626' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='48' fill='white'%3EBILLY TALENT%3C/text%3E%3Ctext x='50%25' y='65%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='36' fill='white'%3EAfraid of Heights%3C/text%3E%3C/svg%3E"
                                alt="Album Art"
                                className="w-full aspect-square object-cover"
                            />
                        </div>
                        <button className="flex items-center gap-2 text-sm mb-4">
                            <Play size={16} fill="white" />
                            <span>Switch to video</span>
                        </button>
                        <div className="mb-4">
                            <h4 className="font-bold text-lg mb-1">Afraid of Heights</h4>
                            <p className="text-sm text-gray-400">Billy Talent</p>
                        </div>
                        <div className="bg-gray-900 rounded-lg overflow-hidden">
                            <img
                                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 200'%3E%3Crect fill='%231a1a1a' width='400' height='200'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='24' fill='%23666'%3EBand Photo%3C/text%3E%3C/svg%3E"
                                alt="Band Photo"
                                className="w-full h-40 object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;
