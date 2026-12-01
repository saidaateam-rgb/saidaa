'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import research from '@/lib/researchItems.json';

const tabs = [
    { id: '전체', label: 'tabs.all' },
    { id: '그린리모델링', label: 'tabs.gr' },
    { id: '기획 및 연구', label: 'tabs.research' },
    { id: '감리', label: 'tabs.supervision', disabled: true },
];

const ZeroSaidaa = () => {
    const { t } = useTranslation();
    const [active, setActive] = useState('전체');
    const listed = research.filter((item) => !item.hidden);
    const visible = active === '전체'
        ? listed
        : listed.filter((item) => item.category === active);

    return (
        <div className="container mx-auto pt-4 pb-8">
            <div className="mb-12 flex justify-end gap-6 overflow-x-auto text-sm tracking-wide">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        disabled={tab.disabled}
                        onClick={() => {
                            if (!tab.disabled) setActive(tab.id);
                        }}
                        className={cn(
                            'whitespace-nowrap',
                            tab.disabled
                                ? 'cursor-default text-muted-foreground'
                                : 'transition-colors hover:text-foreground',
                            !tab.disabled && active === tab.id
                                ? 'font-bold text-foreground underline decoration-2 underline-offset-4'
                                : !tab.disabled && 'text-muted-foreground'
                        )}
                        aria-disabled={tab.disabled || undefined}
                    >
                        {t(`site.zero.${tab.label}`)}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
                {visible.map((item) => {
                    const title = t(`site.zero.titles.${item.id}`, { defaultValue: item.title });
                    return (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <div className="mb-3 bg-white">
                            <img
                                src={`${item.image}?v=center`}
                                alt={title}
                                className="h-auto w-full"
                            />
                        </div>
                        <h3 className="text-left text-[11px] font-bold leading-tight tracking-tight md:text-sm">
                            {title}
                        </h3>
                    </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default ZeroSaidaa;
