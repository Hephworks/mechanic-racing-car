import React, { useState, useEffect } from 'react';
import { Play, X, Trophy, ExternalLink, Loader2, AlertCircle } from 'lucide-react';

interface TestimonialData {
    id: string;
    name: string;
    role: string;
    vimeoId: string;
    customThumbnail?: string;
}

const supporters: TestimonialData[] = [
    {
        id: 's1',
        name: 'Marcelo Rocha',
        role: 'Engenheiro',
        vimeoId: '1148630526'
    },
    {
        id: 's2',
        name: 'Cacá Bueno',
        role: 'Piloto da Stock car',
        vimeoId: '1148628975'
    },
    {
        id: 's3',
        name: 'Kleber Eletric',
        role: 'Piloto da Copa Truck',
        vimeoId: '1148625476'
    },
    {
        id: 's4',
        name: 'Bruna Tomaselli',
        role: 'Piloto da Stock Light',
        vimeoId: '1148628831'
    }
];

const students: TestimonialData[] = [
    { id: 'a1', name: 'Rodrigo', role: 'Aluno Formado', vimeoId: '1148631003' },
    { id: 'a2', name: 'Murilo', role: 'Aluno Formado', vimeoId: '1148631003' },
    { id: 'a3', name: 'Jarbas', role: 'Aluno Formado', vimeoId: '1148630877' },
    { id: 'a4', name: 'Carlos', role: 'Aluno Formado', vimeoId: '1148630905' },
    { id: 'a6', name: 'Vinicius', role: 'Aluno Formado', vimeoId: '1148630925' },
    { id: 'a7', name: 'Vitor', role: 'Aluno Formado', vimeoId: '1148630969' },
    { id: 'a8', name: 'Arthur', role: 'Aluno Formado', vimeoId: '1148630944' }
];

export const Testimonials: React.FC = () => {
    const [activeVideo, setActiveVideo] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (activeVideo) setIsLoading(true);
    }, [activeVideo]);

    const getThumbnailUrl = (id: string) => {
        return `https://vumbnail.com/${id}.jpg`;
    };

    const getVimeoUrl = (id: string) => {
        return `https://player.vimeo.com/video/${id}?autoplay=1&badge=0&autopause=0&player_id=0&app_id=58479`;
    };

    return (
        <section id="depoimentos" className="py-24 bg-black relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-red-600/10 blur-[150px] rounded-full"></div>

            <div className="container mx-auto px-6 relative z-10">
                {/* --- SECTION 1: SUPPORTERS --- */}
                <div className="mb-32">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                        <div className="max-w-2xl">
                            <span className="text-blue-500 font-display italic tracking-[0.2em] uppercase text-sm flex items-center gap-3 mb-4">
                                <Trophy size={18} className="text-blue-500" /> Referências Mundiais
                            </span>
                            <h2 className="text-4xl md:text-6xl font-display uppercase italic text-white leading-tight">
                                Quem entende de <span className="text-blue-600">Velocidade</span> recomenda a nossa formação.
                            </h2>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {supporters.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => setActiveVideo(item.vimeoId)}
                                className="group relative aspect-video bg-neutral-900 rounded-3xl overflow-hidden border border-white/10 cursor-pointer hover:border-blue-500/50 transition-all duration-500 shadow-2xl"
                            >
                                <img
                                    src={item.customThumbnail || getThumbnailUrl(item.vimeoId)}
                                    alt={item.name}
                                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-24 h-24 bg-blue-600/90 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-[0_0_50px_rgba(37,99,235,0.4)]">
                                        <div className="w-20 h-20 border-2 border-white/20 rounded-full flex items-center justify-center">
                                            <Play className="text-white fill-white ml-2" size={36} />
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute bottom-8 left-10">
                                    <h4 className="text-3xl font-display text-white italic uppercase tracking-wider group-hover:text-blue-400 transition-colors">{item.name}</h4>
                                    <p className="text-gray-400 font-bold text-xs uppercase tracking-[0.3em] mt-1">{item.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- SECTION 2: STUDENTS --- */}
                <div>
                    <div className="text-center mb-16">
                        <span className="text-red-600 font-display italic tracking-[0.2em] uppercase text-sm mb-4 block">Depoimentos reais</span>
                        <h2 className="text-4xl md:text-5xl font-display uppercase italic text-white">
                            Do Zero ao <span className="text-red-600">Grid de Partida</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-20">
                        {students.map((video) => (
                            <div
                                key={video.id}
                                onClick={() => setActiveVideo(video.vimeoId)}
                                className="group relative aspect-[250/300] bg-neutral-900 rounded-xl overflow-hidden border border-white/10 cursor-pointer hover:border-red-600/50 transition-all duration-500 shadow-xl"
                            >
                                <img
                                    src={getThumbnailUrl(video.vimeoId)}
                                    alt={video.name}
                                    className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-12 h-12 bg-red-600/80 rounded-full flex items-center justify-center transform group-hover:scale-125 transition-transform duration-300 shadow-[0_0_20px_rgba(220,38,38,0.3)] backdrop-blur-sm">
                                        <Play className="text-white fill-white ml-0.5" size={20} />
                                    </div>
                                </div>
                                <div className="absolute bottom-4 left-4 right-4">
                                    <p className="text-white font-display text-[10px] md:text-xs uppercase italic tracking-wider leading-tight mb-1">{video.name}</p>
                                    <div className="flex items-center gap-1.5">
                                        <div className="h-[1px] w-2 bg-red-600"></div>
                                        <p className="text-gray-500 text-[8px] uppercase tracking-tighter font-bold">{video.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- VIMEO MODAL --- */}
            {activeVideo && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-black/98 backdrop-blur-2xl animate-in fade-in duration-300">
                    <div className="absolute inset-0 cursor-zoom-out" onClick={() => setActiveVideo(null)}></div>

                    <button
                        onClick={() => setActiveVideo(null)}
                        className="absolute top-6 right-6 md:top-10 md:right-10 text-white/40 hover:text-white transition-all p-3 hover:bg-white/10 rounded-full z-[210] group"
                    >
                        <X size={48} className="group-hover:rotate-90 transition-transform duration-300" />
                    </button>

                    <div className="w-full max-w-5xl flex flex-col gap-6 relative z-[205]">
                        <div className="relative bg-black rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)] border border-white/10 aspect-video group">

                            {isLoading && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black z-20">
                                    <Loader2 className="text-red-600 animate-spin mb-4" size={48} />
                                    <p className="text-white font-display italic uppercase tracking-widest animate-pulse">Sincronizando Boxes...</p>
                                </div>
                            )}

                            <iframe
                                key={activeVideo}
                                src={getVimeoUrl(activeVideo)}
                                onLoad={() => setIsLoading(false)}
                                className="w-full h-full relative z-10"
                                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                                allowFullScreen
                                frameBorder="0"
                                referrerPolicy="strict-origin-when-cross-origin"
                            ></iframe>
                        </div>

                        <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-4">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
                                <p className="text-gray-400 text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold">
                                    Vídeo via <span className="text-white">Mechanic Cloud</span>
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <a
                                    href={`https://vimeo.com/${activeVideo}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white text-xs font-display uppercase italic tracking-widest transition-all"
                                >
                                    <ExternalLink size={16} />
                                    <span>Ver no Portal Original</span>
                                </a>
                            </div>
                        </div>

                        <div className="text-center px-10">
                            <p className="text-[10px] text-gray-600 uppercase tracking-tighter">
                                Transmissão protegida para Mechanic Racing Car Training.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};