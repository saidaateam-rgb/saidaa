'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';

const fields = ['Städtebau', 'Architektur', 'Innenarchitektur', 'Da(Dort : der Ort) !'];

const Saidaa = () => {
    const { t } = useTranslation();
    const principles = t('site.saidaa.principles', { returnObjects: true });
    const points = t('site.saidaa.points', { returnObjects: true });

    return (
        <div className="container mx-auto pt-4 pb-24">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">{t('site.saidaa.eyebrow')}</p>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground md:text-lg">
                {t('site.saidaa.leadA')}<br />{t('site.saidaa.leadB')}
            </p>

            <div className="mt-16 grid grid-cols-1 border-t border-border md:grid-cols-3">
                {principles.map((item) => (
                    <div key={item.index} className="border-b border-border py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                        <p className="text-[10px] font-bold tracking-[0.2em] text-green-600">{item.index}</p>
                        <p className="mt-3 text-xl font-bold tracking-tight">{item.title}</p>
                    </div>
                ))}
            </div>
            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {t('site.saidaa.reinterpret')}
            </p>

            <ol className="mt-16 border-t border-border">
                {points.map((point, index) => (
                    <li key={point} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-border py-6 md:grid-cols-[4rem_1fr] md:gap-8">
                        <span className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground">
                            {String(index + 1).padStart(2, '0')}
                        </span>
                        <p className="text-sm leading-relaxed">{point}</p>
                    </li>
                ))}
            </ol>

            <div className="mt-20 grid grid-cols-1 items-end gap-10 border-t border-border pt-12 md:grid-cols-2">
                <p className="text-2xl font-bold leading-snug tracking-tight md:text-3xl">
                    {t('site.saidaa.slogan')}
                </p>
                <ul className="space-y-1 text-lg font-bold text-green-600 md:text-right">
                    {fields.map((field) => (
                        <li key={field}>{field}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Saidaa;
