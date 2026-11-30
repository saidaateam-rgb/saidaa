'use client';

import React from 'react';

const principles = [
    { index: '하나', title: '장소적 건축' },
    { index: '둘', title: '도시적 건축' },
    { index: '셋', title: '인간과 환경의 건축' },
];

const points = [
    '독일 DGNB Auditor로서 기후적 관점을 바탕으로 건축물의 지속가능성을 평가하고 설계, 에너지 효율성, 환경적 영향, 경제적 효율성, 사회적 가치, 기술적 품질, 프로세스의 체계성을 분석하고 판단.',
    '창의적이고 실용적인 해결책으로 디자인 최종 결과물의 지속가능성을 고민.',
    '제로에너지건축물, 그린리모델링 등 에너지 컨설팅을 결합하여 보다 기후변화대응 계획을 추구.',
    '건축물의 생애주기를 고려하여 효율적 유지 관리시스템과 경제성 확보, 리스크 대응방식 제시.',
    '탄소중립의 기여 및 지역소멸대책과 도시회복에 대한 도시적, 건축적 대안 방법 연구.',
    '독일 Dena 등록된 전문가로 패시브에서 플러스에너지까지 고효율 에너지건축물의 계획 및 설계.',
];

const fields = ['Städtebau', 'Architektur', 'Innenarchitektur', 'Da(Dort : der Ort) !'];

const Saidaa = () => {
    return (
        <div className="container mx-auto pt-4 pb-24">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">소개</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">SAIDAA</h1>
            <p className="mt-8 max-w-3xl text-base leading-relaxed text-foreground md:text-lg">
                SAIDAA는 건축계획 및 설계 전문회사로 도시, 단지계획 및 건축설계, 인테리어, 에너지 건축물 등 전반적인 디자인 업무에 지속가능성의 대안과 방향을 제시한다.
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
                건축학적 개념을 새롭게 해석하여 시대적, 사회적 가치를 담아 공간을 재구성한다.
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
                    “지속가능성, 에너지 + 디자인”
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
