import React from 'react';
import { NewsItem, NewsBlock } from '@/lib/types';

// Simple Icon Mapper (Add more as needed)
const IconMap: React.FC<{ name?: string; className?: string }> = ({ name, className }) => {
    switch (name) {
        case 'book':
            return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
        case 'users':
            return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
        case 'arrow':
            return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>;
        default:
            return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
    }
};

const Tag: React.FC<{ text: string }> = ({ text }) => (
    <span className="bg-green-50 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full border border-green-100 uppercase tracking-wide">
        #{text}
    </span>
);

export default function NewsRenderer({ news }: { news: NewsItem }) {
    const authorName = typeof news.author === 'string' ? news.author : news.author?.name || 'Unknown';
    const authorRole = typeof news.author !== 'string' ? news.author?.role : 'Contributor';

    return (
        <article className="max-w-4xl mx-auto min-h-screen md:min-h-0 overflow-hidden font-sans text-slate-800 dark:text-slate-100">

            {/* Hero Section */}
            <div className="relative p-8 md:p-12 pb-6 border-b border-green-50 dark:border-green-900 bg-linear-to-b from-white to-slate-50/50 dark:from-zinc-900 dark:to-zinc-800/50">
                <div className="flex flex-wrap gap-2 mb-6">
                    <span className="bg-slate-900 dark:bg-slate-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg shadow-slate-200 dark:shadow-slate-900">{news.category}</span>
                    <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs font-bold px-3 py-1.5 rounded-lg">{news.read_time}</span>
                    <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-bold px-3 py-1.5 rounded-lg">{news.published_at}</span>
                </div>

                <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 leading-tight tracking-tight">
                    {news.title}
                </h1>

                {news.heroText && (
                    <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed font-serif italic border-l-4 border-green-500 pl-6 py-2">
                        &quot;{news.heroText}&quot;
                    </p>
                )}

                {/* Author */}
                <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                    <div className="w-10 h-10 rounded-full bg-linear-to-tr from-green-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
                        {authorName.charAt(0)}
                    </div>
                    <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">{authorName}</div>
                        <div className="text-xs font-medium text-slate-400">{authorRole}</div>
                    </div>
                </div>
            </div>

            {/* Main Content Blocks */}
            <div className="p-8 md:p-12 space-y-12">
                {news.blocks ? (
                    news.blocks.map((block) => <BlockRenderer key={block.id} block={block} />)
                ) : (
                    // Fallback for legacy content
                    <div className="prose prose-lg prose-slate dark:prose-invert prose-green max-w-none">
                        <div dangerouslySetInnerHTML={{ __html: news.content || '' }} />
                    </div>
                )}
            </div>

            {/* Footer / Tags */}
            {(news.tags || news.footerText) && (
                <div className="bg-slate-50 dark:bg-zinc-800 p-8 md:p-12 border-t border-slate-100 dark:border-slate-700">
                    {news.footerText && (
                        <p className="text-center text-slate-600 dark:text-slate-300 font-medium text-lg italic mb-8 max-w-2xl mx-auto">
                            &quot;{news.footerText}&quot;
                        </p>
                    )}
                    {news.tags && news.tags.length > 0 && (
                        <div className="flex flex-wrap justify-center gap-2">
                            {news.tags.map(tag => <Tag key={tag} text={tag} />)}
                        </div>
                    )}
                </div>
            )}
        </article>
    );
}

// ---------------------------
// Block Renderers
// ---------------------------

const BlockRenderer: React.FC<{ block: NewsBlock }> = ({ block }) => {
    switch (block.type) {
        case 'text':
            return (
                <div className="prose prose-lg prose-slate dark:prose-invert max-w-none leading-loose text-slate-600 dark:text-slate-300">
                    <div dangerouslySetInnerHTML={{ __html: block.content || '' }} />
                </div>
            );

        case 'cards':
            return (
                <section className="rounded-2xl">
                    <HeaderWithIcon title={block.title || ''} icon="book" color="text-green-600 dark:text-green-400" />
                    <div className="grid gap-4 mt-6">
                        {block.items?.map(item => (
                            <div key={item.id} className="bg-green-50/50 dark:bg-green-900/20 p-5 rounded-xl shadow-sm border border-green-100/50 dark:border-green-800/50 hover:shadow-md transition-shadow">
                                <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{item.title}</h4>
                                <div className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: item.body }} />
                            </div>
                        ))}
                    </div>
                </section>
            );

        case 'feature-list':
            return (
                <section>
                    <HeaderWithIcon title={block.title || ''} icon="users" color="text-slate-800 dark:text-slate-100" />
                    <div className="grid md:grid-cols-1 gap-6 mt-8">
                        {block.items?.map((item, idx) => (
                            <div key={item.id} className="group">
                                <div className="w-12 h-1 bg-green-500 mb-4 rounded-full group-hover:w-20 transition-all"></div>
                                <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{item.title}</h4>
                                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{item.body}</p>
                            </div>
                        ))}
                    </div>
                </section>
            );

        case 'grid':
            return (
                <section className="bg-slate-900 dark:bg-slate-950 text-white rounded-2xl p-8 md:p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-green-500 rounded-full blur-[100px] opacity-20 -mr-16 -mt-16"></div>

                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-8">
                            <h3 className="text-2xl font-bold tracking-tight">{block.title}</h3>
                        </div>

                        <div className="grid md:grid-cols-1 gap-8">
                            {block.items?.map((item, idx) => (
                                <div key={item.id} className="border-l-2 border-slate-700 pl-6 hover:border-green-500 transition-colors">
                                    <h4 className="font-bold text-lg text-green-200 mb-2">{item.title}</h4>
                                    <p className="text-slate-400 text-sm leading-relaxed">{item.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            );

        default:
            return null;
    }
};

const HeaderWithIcon = ({ title, icon, color }: { title: string, icon: string, color: string }) => (
    <div className="flex items-center gap-3 mb-2">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{title}</h3>
    </div>
);
