'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const addressQuery = '서울특별시 중구 퇴계로45길 16';
const kakaoMap = `https://map.kakao.com/?q=${encodeURIComponent(addressQuery)}`;
const naverMap = `https://map.naver.com/p/search/${encodeURIComponent(addressQuery)}`;

const Contact = () => {
    return (
        <div className="container mx-auto pt-4 pb-24">
            <h1 className="mb-16 text-3xl font-bold tracking-tight">문의</h1>

            <div className="grid grid-cols-1 items-start gap-x-10 gap-y-14 border-t border-border pt-10 md:grid-cols-3">
                <section>
                    <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">사무실</h2>
                    <div className="mt-5 space-y-1 text-sm leading-relaxed">
                        <p className="font-bold">사이다 건축사사무소</p>
                        <p className="text-muted-foreground">서울시 중구 퇴계로 45길 16, 3~4층</p>
                        <p className="text-muted-foreground">(충무로5가, 석산빌딩)</p>
                    </div>
                    <div className="mt-6 space-y-1 text-sm leading-relaxed">
                        <p className="grid grid-cols-[1.25rem_1fr] gap-x-2"><span>T.</span><span>02-2274-3590</span></p>
                        <p className="grid grid-cols-[1.25rem_1fr] gap-x-2"><span>F.</span><span>02-2274-3591</span></p>
                        <a className="block hover:text-green-600" href="https://saidaa.kr">www.saidaa.kr</a>
                    </div>
                    <p className="mt-6 text-sm leading-relaxed text-muted-foreground">독일 KSP Architekten 한국지사</p>
                    <img src="/brand/dgnb.png" alt="DGNB" className="mt-8 h-14 w-auto" />
                </section>

                <section>
                    <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">메일</h2>
                    <div className="mt-5 space-y-2 text-sm leading-relaxed">
                        <a className="block hover:text-green-600" href="mailto:team@saidaa.kr">team@saidaa.kr</a>
                        <a className="block hover:text-green-600" href="mailto:info@saidaa.kr">info@saidaa.kr</a>
                    </div>

                    <h2 className="mt-10 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">인스타그램</h2>
                    <div className="mt-5 border-y border-border">
                        <InstagramLink
                            label="공식"
                            handle="saidaarchitects"
                            href="https://www.instagram.com/saidaarchitects?fqnt=MWtlMTdxZWp0amloeQ%3D%3D&utm_source=qr"
                        />
                        <InstagramLink
                            label="일상"
                            handle="saidaa.off"
                            href="https://www.instagram.com/saidaa.off?knvt=MXV1dDF1cGdsZ3d2dg%3D%3D&utm_source=qr"
                        />
                    </div>
                </section>

                <section>
                    <p className="text-lg font-bold leading-snug tracking-tight">“지속가능성, 에너지 + 디자인”</p>
                    <ul className="mt-5 space-y-1 text-sm font-bold leading-relaxed text-green-600">
                        <li>Städtebau</li>
                        <li>Architektur</li>
                        <li>Innenarchitektur</li>
                        <li>Da(Dort : der Ort) !</li>
                    </ul>
                </section>
            </div>

            <div className="mt-20 grid grid-cols-1 gap-8 border-t border-border pt-10 md:grid-cols-2">
                <MapPanel title="다음지도" image="/brand/map-kakao.jpg" href={kakaoMap} />
                <MapPanel title="네이버지도" image="/brand/map-naver.jpg" href={naverMap} />
            </div>
        </div>
    );
};

const InstagramLink = ({ label, handle, href }) => (
    <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="group flex items-center justify-between gap-4 border-b border-border py-3 last:border-b-0"
    >
        <span>
            <span className="block text-[10px] tracking-[0.18em] text-muted-foreground">{label}</span>
            <span className="mt-1 block text-sm transition-colors group-hover:text-green-600">@{handle}</span>
        </span>
        <ArrowUpRight
            size={16}
            className="text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-green-600"
        />
    </a>
);

const MapPanel = ({ title, image, href }) => (
    <div>
        <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em]">{title}</h2>
            <a className="text-[10px] tracking-wide text-muted-foreground hover:text-green-600" href={href} target="_blank" rel="noreferrer">
                크게 보기
            </a>
        </div>
        <a href={href} target="_blank" rel="noreferrer" className="block overflow-hidden border border-border">
            <img src={image} alt={title} className="aspect-[4/3] w-full object-cover object-center" />
        </a>
    </div>
);

export default Contact;
