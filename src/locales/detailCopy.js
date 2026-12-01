const phrases = {
    '지붕층': { en: 'Roof', de: 'Dach' },
    '지상1층': { en: 'Level 1', de: '1. OG' },
    '지상2층': { en: 'Level 2', de: '2. OG' },
    '지상3층': { en: 'Level 3', de: '3. OG' },
    '지상4층': { en: 'Level 4', de: '4. OG' },
    '지상5층': { en: 'Level 5', de: '5. OG' },
    '지하1층': { en: 'Basement', de: 'UG' },
    '강현어울림복합센터 건립공사': {
        en: 'Ganghyeon community center, new building',
        de: 'Gemeindezentrum Ganghyeon, Neubau',
    },
    '대지위치: 강원특별자치도 양양군 강현면 정암리 560번지': {
        en: 'Site: 560 Jeongam-ri, Ganghyeon-myeon, Yangyang-gun, Gangwon',
        de: 'Standort: Jeongam-ri 560, Ganghyeon-myeon, Yangyang-gun, Gangwon',
    },
    '강현면은 물치천을 중심으로 남과 북으로, 해변쪽의 상업지역과 배후의 기존 마을들로 구분되어 있었다. 기존의 주민 서비스 공간은 주로 해변의 상업지역에 위치해 있었으며 정작 정주민들이 서비스를 이용하기 어려운 문제점이 있었다. 이에 정주민들이 새로 생길 서비스 거점에 어떤 관계를 맺을 것인지가 주요 관점으로, 분할하고 넓게 퍼지면서 친화적으로 읽히도록 계획했다.': {
        en: 'Ganghyeon-myeon was split by Mulchi stream into north and south, and into the commercial strip by the beach and the older villages behind it. Resident services sat mostly in that beach strip, so the people who live there year-round could hardly use them. The plan asks how those residents meet a new service hub, and it breaks the building apart so it spreads and reads as something familiar.',
        de: 'Ganghyeon-myeon war am Mulchi-Bach in Nord und Süd geteilt, und in das Gewerbe am Strand und die älteren Dörfer dahinter. Die Dienste für die Bewohner lagen vor allem im Strandstreifen, sodass die Dauerbewohner sie kaum nutzen konnten. Der Entwurf fragt, wie sie einen neuen Dienstknoten annehmen, und teilt das Gebäude, damit es sich ausbreitet und vertraut gelesen wird.',
    },
    '도시와 연결되는 복합 커뮤니티 공간': {
        en: 'A mixed community space tied to the city',
        de: 'Ein gemischter Gemeinschaftsraum, an die Stadt gebunden',
    },
    '주변의 소규모 군집형 도시조직과 보행축을 고려해 건축물과 외부공간을 배치하고, 일상적인 기능과 커뮤니티 프로그램을 층으로 구성했다. 각 프로그램은 공용공간과 외부공간을 통해 유기적으로 연결되어 내부의 활동이 자연스럽게 주변으로 확장되며 지역의 중심적인 커뮤니티 거점을 형성한다.': {
        en: 'The building and its outdoor rooms follow the small clustered fabric and the walking routes around it. Everyday uses and community programs are stacked by floor. Each program joins the next through shared and outdoor space, so what happens inside extends into the neighborhood and the building becomes its community hub.',
        de: 'Gebäude und Außenräume folgen dem kleinteiligen Gefüge und den Fußwegen. Alltag und Gemeinschaftsprogramme liegen geschossweise. Jedes Programm schließt über gemeinsame und äußere Räume an das nächste an, sodass das Innenleben in die Nachbarschaft weitergeht und das Haus zum Gemeinschaftsknoten wird.',
    },
    '다양하고 풍부한 외부공간은 마을사람들에게는 쉼터를, 학생들에게는 모임의 장소를, 방문객에게는 쾌적함을 주며 하나의 독립적 건축물이 아닌 주변과 소통하며 같이 이루어지는 풍경으로서 연계하는 것을 목표로 계획했다.': {
        en: 'Generous outdoor rooms give villagers a place to rest, students a place to meet, and visitors ease. The aim is not a building standing alone, but a landscape made together with what surrounds it.',
        de: 'Großzügige Außenräume geben den Dorfbewohnern Rast, den Schülern einen Treffpunkt und den Besuchern Ruhe. Ziel ist kein solitäres Gebäude, sondern eine Landschaft, die mit ihrer Umgebung entsteht.',
    },
    '고성군 여성회관 그린리모델링 사업 건축설계 제안공모': {
        en: 'Goseong women’s center, green remodeling proposal',
        de: 'Frauenzentrum Goseong, Vorschlag Green Remodeling',
    },
    '대지위치: 강원특별자치도 고성군 간성읍 간성로 97': {
        en: 'Site: 97 Ganseong-ro, Ganseong-eup, Goseong-gun, Gangwon',
        de: 'Standort: Ganseong-ro 97, Ganseong-eup, Goseong-gun, Gangwon',
    },
    '기존 건축물의 외피·창호 성능을 개선하고 고효율 냉난방 및 열회수 환기시스템을 적용해 냉난방 에너지 손실을 저감한다. 옥상 PV 및 남서측 BIPV를 도입하고 기존 설비와 연계해 신재생에너지 생산량을 확보하며 공간조닝과 동선을 재구성해 공공공간의 활용성을 높인다.': {
        en: 'The envelope and windows are improved, and high-efficiency heating, cooling, and heat-recovery ventilation cut energy loss. Rooftop PV and southwest BIPV, tied to the existing plant, raise renewable output. Zoning and circulation are rebuilt so the public rooms work harder.',
        de: 'Hülle und Fenster werden verbessert, hocheffiziente Heizung, Kühlung und Wärmerückgewinnung senken den Energieverlust. PV auf dem Dach und BIPV im Südwesten, an die bestehende Technik gekoppelt, erhöhen den Ertrag. Zonierung und Wege werden neu gefasst, damit die öffentlichen Räume mehr leisten.',
    },
    '공간의 연속성과 개방성': { en: 'Continuity and openness', de: 'Kontinuität und Offenheit' },
    '반복되는 프레임과 곡선형 공간 요소를 활용해 공간의 연속성과 방향성을 형성하고, 층별로 다양한 휴식과 체류가 가능한 특성화 공간을 구성했다. 자연채광과 외부 조망을 적극적으로 유입하고, 개방적인 공용공간을 중심으로 이용자 간의 자연스러운 교류와 커뮤니티 활동이 이루어질 수 있도록 계획했다.': {
        en: 'Repeated frames and curved elements give the rooms direction and continuity. Each floor has its own place to rest and stay. Daylight and views are brought in, and an open shared room is where people meet.',
        de: 'Wiederholte Rahmen und geschwungene Elemente geben den Räumen Richtung und Kontinuität. Jedes Geschoss hat einen eigenen Ort zum Bleiben. Tageslicht und Ausblick werden hereingeholt, und ein offener Gemeinschaftsraum ist der Ort der Begegnung.',
    },
    '구립예지어린이집 건립 설계공모': {
        en: 'Yeji public daycare, design competition',
        de: 'Städtische Kita Yeji, Wettbewerb',
    },
    '대지위치: 서울특별시 관악구 신림동 646-447': {
        en: 'Site: 646-447 Sillim-dong, Gwanak-gu, Seoul',
        de: 'Standort: Sillim-dong 646-447, Gwanak-gu, Seoul',
    },
    '밀집된 주거지역에서 막다른 도로를 맞이한 쐐기 같은 장소에 북측으로 점점 폭이 줄어드는 형상을 가진 대지에서 주변의 제한된 컨텍스트를 어떻게 해석하고 관계를 맺을 것인지가 주요한 점이었다. 아이들의 스케일에서 바라보고 공간의 크기 및 단면적 흐름의 전개에 따라 공간이 입체적으로 정체성을 갖도록 시도했다.': {
        en: 'In a dense residential block the site is a wedge facing a dead-end street, narrowing toward the north. The question was how to read that tight context and join it. Seen at a child’s scale, the rooms take on a spatial identity as their size and section unfold.',
        de: 'Im dichten Wohnquartier ist das Grundstück ein Keil an einer Sackgasse, der nach Norden schmaler wird. Die Frage war, wie dieser enge Kontext gelesen und angebunden wird. Im Maßstab der Kinder gewinnen die Räume eine eigene Identität, während Größe und Schnitt sich entfalten.',
    },
    '일상 속에서 확장되는 놀이공간': {
        en: 'Play that extends into everyday life',
        de: 'Spiel, das in den Alltag hineinwächst',
    },
    '아이들의 자유로운 사고와 놀이가 공간으로 확장될 수 있도록 다양한 활동과 휴식의 장면을 구성했다. 서로 다른 공간이 자연스럽게 연결되며 만남과 관계 형성을 유도하고, 놀이와 일상이 공존하는 유연한 환경을 통해 생각과 경험이 함께 성장하도록 계획했다.': {
        en: 'Rooms are set so children’s thinking and play can spill into space: scenes of activity and of rest. Different rooms join, meetings happen, and a flexible setting lets play and daily life grow thought and experience together.',
        de: 'Die Räume sind so gesetzt, dass Denken und Spiel der Kinder in den Raum übergehen: Szenen der Aktivität und der Ruhe. Unterschiedliche Räume schließen aneinander, Begegnung entsteht, und eine flexible Umgebung lässt Spiel und Alltag Denken und Erfahrung gemeinsam wachsen.',
    },
    '금천 국제외국어센터 건립공사': {
        en: 'Geumcheon international language center, new building',
        de: 'Internationales Fremdsprachenzentrum Geumcheon, Neubau',
    },
    '대지위치: 서울특별시 금천구 범안로 1242': {
        en: 'Site: 1242 Beoman-ro, Geumcheon-gu, Seoul',
        de: 'Standort: Beoman-ro 1242, Geumcheon-gu, Seoul',
    },
    '장방형의 대지에 주어진 스페이스 프로그램을 반영하기 위해선 새로운 매스의 유형을 찾기보다 외국어센터의 공간적 특성에 다양한 물리적 상황과 요구되는 조건을 수용하고 대화와 학습의 공간으로써 동선에 따라 공간의 성격이 변화하며 외부공간을 통해 주변과 어떠한 관계를 가질 것인지에 대해 해결하고자 했다.': {
        en: 'Rather than invent a new mass for the long site, the plan accepts the physical conditions inside the character of a language center. Rooms change character along the route of talk and study, and the outdoor space is how the building meets its surroundings.',
        de: 'Statt einer neuen Masse für das lange Grundstück nimmt der Entwurf die Bedingungen in den Charakter eines Sprachzentrums auf. Die Räume wechseln ihren Charakter entlang des Weges von Gespräch und Lernen, und der Außenraum ist die Art, wie das Haus seine Umgebung trifft.',
    },
    '동선을 따라 변화하는 공간': {
        en: 'Rooms that change along the route',
        de: 'Räume, die sich am Weg verändern',
    },
    '층별 프로그램에 따라 공간의 성격을 달리하고, 계단과 공용공간을 중심으로 각 층을 연결했다. 이용자는 이동하는 과정에서 다양한 학습과 교류의 공간을 마주하며, 건물 전체를 하나의 연속된 공간으로 경험하게 된다.': {
        en: 'Each floor takes its character from its program, and stairs and shared rooms tie the floors together. Moving through the building, a person meets rooms for study and exchange and experiences the whole as one continuous space.',
        de: 'Jedes Geschoss nimmt seinen Charakter vom Programm, Treppen und Gemeinschaftsräume binden die Geschosse. Wer durch das Haus geht, trifft Räume des Lernens und des Austauschs und erlebt das Ganze als einen zusammenhängenden Raum.',
    },
    '횡단면도': { en: 'Cross section', de: 'Querschnitt' },
    '포켓 커뮤니티': { en: 'Pocket community', de: 'Pocket-Gemeinschaft' },
    '- 지상 2층과 3층을 연계하는 수직공간 생성\n- 남향 채광이 좋아 커뮤니티가 활발히 일어나는 장소로 활용': {
        en: '- A vertical room joins levels 2 and 3\n- South light makes it a place where the community actually gathers',
        de: '- Ein vertikaler Raum verbindet das 2. und 3. Obergeschoss\n- Südlicht macht ihn zum Ort, an dem die Gemeinschaft sich trifft',
    },
    '이용자들을 위한 쉼터 공간 계획': {
        en: 'A place to pause for the people who use it',
        de: 'Ein Pausenort für die Nutzer',
    },
    '- 수강생들이 머물며 외국어로 이야기를 주고 받는 소통과 조우의 공간\n- 자유로운 가구배치에 의해 휴식이 가능한 커뮤니티 공간 계획': {
        en: '- A room where students stay and talk in another language\n- Furniture can move, so the community room can also be a place to rest',
        de: '- Ein Raum, in dem Kursteilnehmer bleiben und in einer anderen Sprache sprechen\n- Bewegliche Möbel machen den Gemeinschaftsraum auch zum Ort der Ruhe',
    },
    '봉산면 행정복지센터 건립 설계공모': {
        en: 'Bongsan administrative welfare center, design competition',
        de: 'Verwaltungs- und Wohlfahrtszentrum Bongsan, Wettbewerb',
    },
    '대지위치: 경상북도 김천시 봉산면 예지리 210-3 외 3필지': {
        en: 'Site: 210-3 Yeji-ri, Bongsan-myeon, Gimcheon, Gyeongbuk, and three other lots',
        de: 'Standort: Yeji-ri 210-3, Bongsan-myeon, Gimcheon, Gyeongbuk, und drei weitere Flurstücke',
    },
    '봉산면은 김천시에서 서쪽으로 차량 10분 정도 떨어져 있는 2,821명이 거주하는 작은 마을이다. 마을 8개(리) 각각의 오래된 역사와 커뮤니티가 지속되는 ‘봉산문화마을’. 본 대지는 주민들이 함께 모여 일상을 공유하고, 건강을 돌보며, 새로운 이야기를 만들어 가는 열린 공동체 장소의 역할을 한다.': {
        en: 'Bongsan-myeon is a small village of 2,821 people, about ten minutes west of Gimcheon by car. Eight ri keep their own history and community: Bongsan cultural village. This site is the open common place where residents share a day, look after their health, and start new stories.',
        de: 'Bongsan-myeon ist ein kleines Dorf mit 2.821 Menschen, etwa zehn Autominuten westlich von Gimcheon. Acht Ri bewahren ihre eigene Geschichte und Gemeinschaft: das Kulturdorf Bongsan. Dieses Grundstück ist der offene gemeinsame Ort, an dem die Bewohner den Tag teilen, auf ihre Gesundheit achten und neue Geschichten beginnen.',
    },
    '문화프로그램의 복합화': {
        en: 'Culture programs brought together',
        de: 'Kulturprogramme in einem Haus',
    },
    '마을 내 부족한 문화생활 시설을 보완하기 위해 카페, 작은도서관 등 다양한 프로그램을 하나의 공간에 복합화했다. 주요 프로그램을 1층에 배치해 주민 접근성을 높이고, 회랑을 중심으로 공간을 연결해 프로그램 간 자연스러운 연계와 다양한 활동을 유도했다.': {
        en: 'A cafe, a small library, and other programs fill the cultural rooms the village lacked, in one building. The main programs sit on the ground floor so residents can reach them, and a gallery ties the rooms so one activity leads to the next.',
        de: 'Café, kleine Bibliothek und weitere Programme füllen die kulturellen Räume, die dem Dorf fehlten, in einem Haus. Die Hauptprogramme liegen im Erdgeschoss, damit die Bewohner sie erreichen, und ein Gang bindet die Räume, sodass eine Tätigkeit zur nächsten führt.',
    },
    '상일2동 주민센터 공공청사 건립 설계용역': {
        en: 'Sangil 2-dong community center, public building design',
        de: 'Bürgerzentrum Sangil 2-dong, Entwurf eines öffentlichen Gebäudes',
    },
    '대지위치: 서울특별시 강동구 상일동 산 77-27 일원': {
        en: 'Site: San 77-27 Sangil-dong, Gangdong-gu, Seoul, and the surrounding land',
        de: 'Standort: San 77-27 Sangil-dong, Gangdong-gu, Seoul, und das umliegende Land',
    },
    '상일 2동은 강일IC와 상일나들목을 기준으로 동서로 나뉘어져 있으며, 대지는 지구단위계획을 통해 서울고덕강일 3지구로 새롭게 개발되어 하남 미사강변의 서측에 접하고 있다. 지리적 요건과 새롭게 시작되는 지역의 주민들이 상호 교류와 소통을 가질 수 있는 공간을 계획했다.': {
        en: 'Sangil 2-dong is split east and west by Gangil IC and the Sangil interchange. The site is newly developed as Seoul Godeok-Gangil district 3 and meets the west side of Hanam’s Misa riverfront. The plan is a place where people of a region just beginning can meet and talk.',
        de: 'Sangil 2-dong ist an Gangil IC und der Anschlussstelle Sangil in Ost und West geteilt. Das Grundstück wird als Seouler Bezirk Godeok-Gangil 3 neu entwickelt und trifft die Westseite des Flussufers Misa in Hanam. Der Entwurf ist ein Ort, an dem die Menschen einer gerade beginnenden Gegend sich treffen und sprechen.',
    },
    '지역을 잇는 커뮤니티 복합공간': {
        en: 'A mixed community space that ties the district',
        de: 'Ein gemischter Gemeinschaftsraum, der den Bezirk verbindet',
    },
    '행정, 문화, 교육, 주민자치 등의 다양한 프로그램을 한 건물에 담아 기능 간 연계와 공간의 효율성을 확보했다. 저층부의 민원공간부터 상부 문화시설까지 이용 특성에 따라 배치하며 층별 공용공간을 통해 자연스러운 교류와 소통이 이어진다.': {
        en: 'Administration, culture, education, and resident self-government share one building, so the uses support each other. Public counters sit low and cultural rooms higher, and shared space on each floor keeps the exchange going.',
        de: 'Verwaltung, Kultur, Bildung und Selbstverwaltung der Bewohner teilen ein Haus, sodass die Nutzungen einander tragen. Schalter liegen unten, Kulturräume oben, und der gemeinsame Raum jedes Geschosses hält den Austausch in Gang.',
    },
    '공간의 크기 및 단면적 흐름의 전개': {
        en: 'How size and section unfold',
        de: 'Wie Größe und Schnitt sich entfalten',
    },
    '- 동선의 흐름에 따라 공간의 스케일 변화를 인지할 수 있도록 단면적 개념 적용\n- 커뮤니티공간과 외부공간을 입체적으로 연계하여 다양한 공간을 경험할 수 있도록 구성': {
        en: '- The section lets a person feel the scale change along the route\n- Community rooms and outdoor rooms are tied in three dimensions, so the experience keeps changing',
        de: '- Der Schnitt macht den Wechsel des Maßstabs am Weg spürbar\n- Gemeinschafts- und Außenräume sind räumlich verbunden, sodass sich die Erfahrung weiter verändert',
    },
    '시흥소방서 장곡 119안전센터 신축 설계공모': {
        en: 'Siheung fire station, Janggok 119 safety center, competition',
        de: 'Feuerwache Siheung, Sicherheitszentrum Janggok 119, Wettbewerb',
    },
    '대지위치: 시흥시 장곡동 953': {
        en: 'Site: 953 Janggok-dong, Siheung',
        de: 'Standort: Janggok-dong 953, Siheung',
    },
    '119안전센터는 24시간 가동되는 도시의 핵심 안전 거점으로서, 화재, 구조, 예방, 민원 대응 등 다층적인 기능을 수행하는 복합 공공시설이다. 본 계획은 신속한 출동 체계, 효율적인 훈련 환경, 대원 복지 향상, 지역사회와의 연계를 동시에 충족하는 통합형 공간 시스템 구축을 목표로 한다.': {
        en: 'A 119 safety center runs all day as a city’s safety hub: fire, rescue, prevention, and public service. The plan builds one spatial system for fast dispatch, useful training, better welfare for the crew, and a link to the neighborhood.',
        de: 'Ein 119-Sicherheitszentrum läuft den ganzen Tag als Sicherheitsknoten der Stadt: Brand, Rettung, Vorbeugung und Bürgerservice. Der Entwurf baut ein räumliches System für schnellen Einsatz, brauchbares Training, bessere Fürsorge für die Mannschaft und eine Bindung an die Nachbarschaft.',
    },
    '안암 어울림센터 설계공모': {
        en: 'Anam community center, design competition',
        de: 'Gemeindezentrum Anam, Wettbewerb',
    },
    '대지위치: 서울특별시 성북구 안암동 5가 103-18': {
        en: 'Site: 103-18 Anam-dong 5-ga, Seongbuk-gu, Seoul',
        de: 'Standort: Anam-dong 5-ga 103-18, Seongbuk-gu, Seoul',
    },
    '세 갈래길 가장자리에 놓여진 협소한 대지에서 새롭게 계획되는 어울림센터는 지역의 중심공간이다. 모두가 함께 어울리며 지역 주민으로서 서로 교류하고 소통할 수 있는 장소를 마련하고 외부에서 쉽게 인지될 수 있는 정체성 있는 건축물을 계획해야 한다. 작은 공원으로 계획된 보이드 공간은 작은 쉼터의 역할을 할 수 있다.': {
        en: 'On a narrow site at the edge of a three-way junction, the new community center is the center of the district. It has to be a place where everyone can meet as neighbors, and a building that is easy to recognize from outside. A void planned as a small park can be a small place to rest.',
        de: 'Auf einem schmalen Grundstück am Rand einer dreifachen Kreuzung ist das neue Gemeindezentrum die Mitte des Bezirks. Es muss ein Ort sein, an dem alle sich als Nachbarn treffen, und ein Gebäude, das von außen leicht zu erkennen ist. Eine als kleiner Park geplante Leere kann ein kleiner Rastort sein.',
    },
    'URBAN CorneRound 〈어반 코너라운드〉': { en: 'URBAN CorneRound', de: 'URBAN CorneRound' },
    '– 안암동 도시재생 활성화 및 지역 커뮤니티의 새로운 공공 거점시설\n\n협소한 대지에 필요한 프로그램을 수직적으로 분산하고, 각 층의 외부공간을 연계하여 입체적인 커뮤니티 공간을 구성했다. 저층부의 열린 공원을 중심으로 상부의 프로그램을 연결하며 건축물 전체가 하나의 연속된 공공공간으로 작동하도록 계획했다.': {
        en: '– A new public hub for the regeneration of Anam-dong and its community\n\nThe program is stacked on a tight site, and outdoor rooms on each floor are tied into one spatial community. An open park at the base joins the programs above, so the whole building works as one continuous public space.',
        de: '– Ein neuer öffentlicher Knoten für die Erneuerung von Anam-dong und seine Gemeinschaft\n\nDas Programm ist auf dem engen Grundstück gestapelt, und die Außenräume jedes Geschosses werden zu einer räumlichen Gemeinschaft gebunden. Ein offener Park am Fuß schließt die Programme darüber an, sodass das ganze Haus als ein zusammenhängender öffentlicher Raum arbeitet.',
    },
    '청년스마트빌리지 조성사업 설계공모': {
        en: 'Youth smart village, design competition',
        de: 'Smart Village für Jugendliche, Wettbewerb',
    },
    '대지위치: 충청남도 예산군 예산읍 주교리 267-1번지': {
        en: 'Site: 267-1 Jugyo-ri, Yesan-eup, Yesan-gun, Chungnam',
        de: 'Standort: Jugyo-ri 267-1, Yesan-eup, Yesan-gun, Chungnam',
    },
    '충남 예산군의 지역적 가치를 높이고 다양한 세대를 유입해 안정적으로 정착하고 살아가는 기반을 마련한다. 사회 초년생 또는 청년층 예산군민의 니즈를 반영하고 전문성을 함양하는 동시에 쾌적한 보금자리를 제공하며, 청년복합문화플랫폼과 연계해 예산읍 주교리의 지역 활성화와 함께 성장하는 허브공간을 조성했다.': {
        en: 'The project raises what Yesan has to offer and gives several generations a base to arrive and stay. It answers what young residents need, builds skill, and offers a decent home. Tied to a youth culture platform, it is a hub that grows with the revival of Jugyo-ri in Yesan-eup.',
        de: 'Das Projekt hebt, was Yesan zu bieten hat, und gibt mehreren Generationen eine Basis zum Ankommen und Bleiben. Es antwortet auf das, was junge Bewohner brauchen, baut Können auf und bietet ein gutes Zuhause. Gebunden an eine Kulturplattform für Jugendliche ist es ein Knoten, der mit der Belebung von Jugyo-ri in Yesan-eup wächst.',
    },
};

export const translateDetail = (value, lng) => {
    if (!value || lng === 'ko') return value;
    return phrases[value]?.[lng] || value;
};
