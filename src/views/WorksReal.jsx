'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from '@/lib/routerCompat';
import { cn } from '@/lib/utils';
import works from '@/lib/openWorks.json';

const filters = ['전체', '공모', '건축', '실내건축'];

const WorksReal = () => {
    const [filter, setFilter] = useState('전체');
    const visible = (filter === '전체' ? works : works.filter((work) => work.category === filter))
        .slice()
        .sort((a, b) => Number(Boolean(b.hoverImage)) - Number(Boolean(a.hoverImage)));

    return (
        <div className="container mx-auto pt-4 pb-8">
            <div className="mb-12 flex justify-end gap-6 text-sm tracking-wide">
                {filters.map((name) => (
                    <button
                        key={name}
                        type="button"
                        onClick={() => setFilter(name)}
                        className={cn(
                            'whitespace-nowrap transition-colors hover:text-foreground',
                            filter === name
                                ? 'font-bold text-foreground underline decoration-2 underline-offset-4'
                                : 'text-muted-foreground'
                        )}
                    >
                        {name}
                    </button>
                ))}
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                {visible.map((project) => {
                    const card = (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className={cn('group', project.href && 'cursor-pointer')}
                        >
                            <div className={cn(
                                'relative aspect-[4/3] overflow-hidden bg-[#000]',
                                project.hoverImage && 'transition-colors duration-500 group-hover:bg-white'
                            )}>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className={cn(
                                        'h-full w-full object-contain',
                                        project.hoverImage && 'transition-opacity duration-500 group-hover:opacity-0'
                                    )}
                                />
                                {project.hoverImage && (
                                    <img
                                        src={`${project.hoverImage}?v=diagram3`}
                                        alt=""
                                        className="pointer-events-none absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                                    />
                                )}
                            </div>
                            <h3 className="mt-1 text-left font-bold text-[11px] leading-tight tracking-tight md:text-sm">
                                {project.title}
                            </h3>
                        </motion.div>
                    );

                    if (!project.href) {
                        return <div key={project.id}>{card}</div>;
                    }

                    return (
                        <Link to={project.href} key={project.id} className="block">
                            {card}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default WorksReal;
