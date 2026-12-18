// Central content store — edit here to update copy without touching components.

export const fitRows = [
  {
    req: '상용 웹서비스 개발 및 운영 경험',
    tag: '3~6년',
    evid: 'FEMS·Kraken 웹 서비스 개발/운영 — React 프론트엔드 + Java/Spring 백엔드 풀스택 개발',
  },
  {
    req: 'Database 관련 기본 지식',
    evid: 'PostgreSQL·MSSQL·Oracle·MySQL 등 다수 프로젝트 DB 스키마 설계(UUID PK·감사컬럼·soft delete 등)',
  },
  {
    req: '협업 및 커뮤니케이션 능력',
    tag: 'GitHub · Slack',
    evid: 'Git/GitHub, SVN 기반 형상관리 및 코드리뷰 기반 협업 경험',
  },
  {
    req: 'Node.js, React 생태계 및 MSA 기반 개발 경험',
    evid: 'React 18·Node.js 기반 프론트엔드 개발 + 독립 서비스 간 REST API 연동 설계 경험',
  },
  {
    req: 'Docker·Kubernetes·클라우드(AWS/GCP/NCP) 서버 구축 경험',
    evid: 'NCP 클라우드 인프라 구축 · Docker 기반 배포 · Gitea + Jenkins CI/CD 파이프라인 설계·구축',
  },
  {
    req: '대용량 데이터 또는 트래픽 서비스 운영 경험',
    evid: 'IoT 센서 실시간 데이터 수집·처리 및 시계열 DB(InfluxDB)·관계형 DB 이원화 설계 경험',
  },
  {
    req: '생성형 AI(LLM) 활용 개발 경험',
    tag: 'PLUS',
    evid: '제조AI 예지보전(KINS) AI 대시보드 요약·어시스턴스 — LLM 연동으로 이상 감지·리포트 자동화',
  },
]

export const experience = [
  {
    time: ['2025.02', '— 현재'],
    org: '스마터빌드㈜',
    role: '선임연구원',
    duration: '개발본부 · 차세대 설비관리 플랫폼(KRAKEN CMMS) · FEMS · 예지보전(KINS)',
    bullets: [
      'KRAKEN CMMS 신규 개발 PL — 아키텍처·기술 스택·인프라 총괄, React+TypeScript·전자정부프레임워크 핵심 기능 개발, 2026.11 버전 1 완성',
      'Gitea + Jenkins CI/CD 파이프라인 설계·구축 — Docker 배포, Nginx 리버스 프록시·SSL, 누적 빌드 약 820회',
      'FEMS 백엔드 아키텍처 설계·개발 — Java 17, Spring Boot 3, eGovFrame 4.0.2, Spring Data JPA',
      'FEMS REST API 25개 프로그램 설계(공통 응답 포맷·에러코드 체계 포함), PostgreSQL 스키마 설계(UUID PK·감사컬럼·soft delete)',
      'NCP 클라우드 인프라 구축, PostgreSQL + InfluxDB(시계열) DB 서버 구축',
      '제조AI 예지보전 시스템(KINS) 기획 및 구현 — 실시간 센서 이상 탐지, LLM 연동 자연어 리포트 자동 생성',
      '설비관리시스템(대한싸이로) 유지보수, Git/GitHub 기반 형상관리 및 코드 리뷰 프로세스 운영',
    ],
  },
  {
    time: ['2021.12', '— 2025.01'],
    org: '하이텍앤솔㈜',
    role: '선임',
    duration: 'ICT 사업본부 SmartIT · 철도·제조업 대상 산업용 SW SI',
    bullets: [
      'GPS 성능 측정기 어플리케이션 개발(철도기술연구원) — Android/Java, SQLite3',
      '단일열차 주행예측 어플리케이션 개발(철도기술연구원) — C#, DB Access',
      '스마트팩토리 신규 라인 WEB·POP 구축(오뚜기라면) POP 개발 PL — 설비 111대 이기종·분리망 연동, C#·OPC UA, Spring',
      'WMS 모바일 입·출·재고 시스템 구축 및 고도화(효성TNS) — React-Native/Delphi/C#, MSSQL',
      '설비관리시스템(CMMS) 구축(대한싸이로) PL — 설비 약 1,000대, HMI형 실시간 대시보드, 전자정부프레임워크·MSSQL',
      'QC 검사성적서 자동화(씨젠) — 백엔드·REST API, 양식 재설계로 완수, Spring·MySQL·Oz Report',
      '설비관리시스템 고도화(한전원자력연료) PL — MSSQL → Oracle 이관, 산출물 26종 작성, 감리 통과·준공',
    ],
  },
]

// 대표 경력 프로젝트 — 문제 → 해결 → 결과 중심 정리
export const careerProjects = [
  {
    num: '01',
    title: '스마트팩토리 신규 라인 WEB·POP 구축',
    client: '오뚜기라면 평택공장 · 신규 20·21라인',
    period: '2022.07 ~ 2022.11 · 5개월',
    role: 'POP 개발 PL',
    summary:
      '설비 111대·태그 약 500개를 이기종 통신(PLC·시리얼·TCP/IP)과 분리된 망(FA·OA) 사이에서 하나의 실시간 체계로 연동했습니다.',
    metrics: ['설비 111대', '태그 약 500개', '신규 라인 2개', '실시간 수집 10초'],
    tech: ['C#', 'OPC UA', 'Spring Framework', '히스토리안 DB'],
    problem: [
      '설비마다 통신 방식이 PLC·시리얼·TCP/IP로 제각각이라 인터페이스 관리가 어려움',
      '폐쇄망 안에서도 일부 설비가 FA망이 아닌 OA망에 있어 직접 통신 불가',
    ],
    solution: [
      '인터페이스 방식을 코드화해 방식이 달라도 같은 구조로 등록·관리하는 표준 체계 구축',
      '네트워크 관리 권한을 받아 FA망 → OA망 특정 설비 통신만 허용, 폐쇄망 보안을 유지하며 연동',
      'PLC 데이터를 OPC UA로 실시간 연동하고 히스토리안 데이터를 가공해 POP 전용 DB에 적재',
    ],
    result: [
      '라인·설비 이상을 한 화면에서 실시간 관측',
      '저수준 현장 UI를 사용자 친화적 UI로 바꿔 현장 사용성 개선',
      'MES 개념을 처음 도입해 생산관리 고도화의 첫 단계 마련 · 납품 후 계속 운영 중',
    ],
  },
  {
    num: '02',
    title: '설비관리시스템(CMMS) 구축',
    client: '대한싸이로(대한제분 계열) · 곡물 저장·가공',
    period: '2022.11 ~ 2023.03 · 5개월',
    role: 'PL',
    summary:
      '설비 보전 업무 전체를 전산화하고 HMI형 실시간 대시보드를 더해, 고장 나면 고치는 관리를 미리 보고 관리하는 체계로 바꿨습니다.',
    metrics: ['관리 설비 약 1,000대', 'HMI형 실시간 대시보드', '분기 보고 1주일 → 실시간 조회'],
    tech: ['전자정부프레임워크 4.0', 'MSSQL', 'Maven', 'Tomcat', 'AJAX'],
    problem: [
      '보전팀이 현장 점검 결과를 엑셀·워드 보고서로 수기 작성',
      '정해진 주기에만 점검해 주기 사이에 나빠지는 설비는 대응이 늦어 손실 발생',
    ],
    solution: [
      '작업요청 → 승인 → 배정 → 계획 → 결과등록 → 확인 → 확정까지 보전 프로세스 전산화',
      '설비별 점검 주기(일·주·월·연)에 맞춘 예방정비 일정 자동 계획',
      '사일로 배치도를 HMI처럼 구현한 실시간 설비 상태 대시보드에 데이터 연동 (알람·이상 설비 색상 표시, 5분 자동 갱신)',
    ],
    result: [
      '분기마다 1주일 넘게 걸리던 보전 보고서 작성이 사라지고 실적을 실시간 조회',
      '사후 보전 → 예방·상태 기반 보전으로 전환, 고장 빈도와 긴급 대응 손실 감소',
      '납품 후 계속 운영 중',
    ],
  },
  {
    num: '03',
    title: 'QC 검사성적서 자동화',
    client: '씨젠 · 분자진단 시약 제조',
    period: '2023.06 ~ 2024.02 · 8개월',
    role: '백엔드 · REST API',
    summary:
      '설비 원시 데이터(CSV)를 업로드하면 검사 수식으로 자동 계산해 성적서까지 출력합니다. 초기 설계 오류로 일정이 늘었지만 양식을 재설계해 끝까지 완수했습니다.',
    metrics: ['CSV 업로드 → 성적서 자동 출력', '양식 재설계로 종류 축소'],
    tech: ['Spring Framework', 'MySQL', 'Gradle', 'REST API', 'Oz Report'],
    problem: [
      '대분류 4개 → 소분류로 설계했으나 같은 대분류 안에서도 성적서 양식이 달라 개발 도중 설계가 맞지 않게 됨',
      '설계 담당자가 빠져 분석할 사람이 없는 공백 발생',
    ],
    solution: [
      '재분석을 자원해 맡고, 새 담당자 합류 후 인계·분담',
      '대분류 고정을 풀고 양식이 같은 것끼리 다시 묶어 재분류',
      '공통 부분은 하나로 축약하고 불필요한 양식은 제거',
    ],
    result: [
      '수기로 작성하던 품질검사 성적서를 CSV 업로드 한 번으로 자동 계산·출력',
      '일정 2개월 연장(6 → 8개월)을 겪었지만 끝까지 완수',
      '이후 요구사항을 육하원칙으로 정리하고 분석 단계 위험을 먼저 공유하는 습관 정착',
    ],
  },
  {
    num: '04',
    title: '설비관리시스템 고도화 (공공 SW 사업)',
    client: '한전원자력연료 · 에너지 공기업',
    period: '2024.05 ~ 2024.11 · 7개월',
    role: 'PL',
    summary:
      '운영 중인 설비관리시스템의 DB를 MSSQL에서 Oracle로 이관하고 예방점검 체계를 신설했으며, 감리를 통과해 준공했습니다.',
    metrics: ['테이블 144개 · 3.3GB 이관', '산출물 26종', '감리 통과 · 준공'],
    tech: ['전자정부프레임워크', 'MSSQL → Oracle', 'Maven', 'Tomcat', 'AJAX'],
    problem: [
      '공공 SW 사업이라 감리를 통과해야 준공 가능, 정부 지침에 맞는 산출물 요구',
      '기존 MSSQL 운영 데이터를 손실 없이 Oracle로 옮겨야 함',
    ],
    solution: [
      '테이블 144개·첨부 파일 포함 약 3.3GB를 이관·검증하고, 연계 테이블을 더해 운영 DB 169개 테이블로 구성',
      '예방점검·계획예방점검 신설, 타 시스템(MTS)의 필거장비 관리 기능 통합',
      '설비중요도평가(5개 기준 × 4단계 심각도) 도입으로 위험 기반 설비관리 근거 마련',
      '정부 지침을 따로 공부해 사업 규모에 맞게 산출물을 테일러링, 착수~준공 26종 직접 작성',
    ],
    result: [
      '감리 통과 후 준공',
      '현재도 유지보수로 고객사와 소통하며 개선 대응',
    ],
  },
  {
    num: '05',
    title: '차세대 설비관리 플랫폼 KRAKEN',
    client: '스마터빌드 · 자체 CMMS 솔루션',
    period: '2025.02 ~ 2026.11 · 버전 1 완성',
    role: 'PL',
    summary:
      '기존 설비관리 솔루션을 React 기반으로 전면 재구축한 차세대 플랫폼입니다. 아키텍처부터 배포 파이프라인까지 총괄했습니다.',
    metrics: ['누적 빌드 약 820회', '빌드 → 배포 약 2분', '버전 1 완성'],
    tech: ['React', 'TypeScript', 'Vite', 'AG Grid Enterprise', '전자정부프레임워크', 'Jenkins', 'Gitea', 'Docker', 'NCP'],
    problem: [
      '앞선 프로젝트에서 겪은 문제 — 제각각인 설비 인터페이스, 상태와 조치의 분리, 설계 누수, 수동 배포의 불안정',
    ],
    solution: [
      '수집장비·태그·통신 프로토콜을 시스템 안에서 표준 관리',
      '알람에서 바로 AI 분석·보전작업 요청으로 이어지는 흐름',
      '화면·API 구조를 공통 표준으로 고정해 변경에 강한 구조',
      'Gitea + Jenkins CI/CD 파이프라인 직접 설계·구축',
    ],
    result: [
      '약 1년 10개월 만에 버전 1 완성, 이후 고도화 진행 중',
      '개발부터 배포까지 자동화된 운영 체계 마련 (거의 매일 배포)',
    ],
    link: 'case-kraken',
  },
]

export const proficiency = [
  { label: 'Java', level: 'Expert', pct: 92 },
  { label: 'Spring Framework', level: 'Advanced', pct: 82 },
  { label: 'React', level: 'Advanced', pct: 80 },
  { label: 'AG Grid', level: 'Advanced', pct: 70 },
  { label: 'SQL', level: 'Intermediate', pct: 65 },
  { label: 'C#', level: 'Intermediate', pct: 58 },
  { label: 'JavaScript', level: 'Intermediate', pct: 55 },
  { label: 'Bootstrap', level: 'Intermediate', pct: 50 },
  { label: 'React Native', level: 'Intermediate', pct: 45 },
  { label: 'TypeScript', level: 'Intermediate', pct: 45 },
  { label: 'jQuery', level: 'Intermediate', pct: 40 },
  { label: 'Vue.js', level: 'Beginner', pct: 30 },
  { label: 'Flutter', level: 'Beginner', pct: 25 },
]

export const skillGroups = [
  { title: 'Database', chips: ['MSSQL', 'Oracle', 'PostgreSQL', 'MySQL', 'MariaDB', 'MongoDB', 'SQLite3'] },
  { title: 'Frontend & Mobile', chips: ['ReactJS', 'React Native', 'TypeScript', 'Vue.js', 'jQuery', 'AG Grid', 'Bootstrap', 'Flutter', '반응형웹'] },
  { title: 'Infra & Tools', chips: ['Docker', 'Linux', 'Git / GitHub', 'Gitea', 'Jenkins', 'Nginx', 'TCP/IP', 'NCP'] },
  { title: 'AI & Tooling', chips: ['LLM 연동', 'Prompt Engineering', 'InfluxDB'] },
]

export const primaryStack = {
  name: 'Front / Back',
  desc: '풀스택 개발 전문',
  chips: [
    'Spring Framework', 'Spring Boot', 'JPA', 'MyBatis / iBatis', 'RestAPI', 'JSP', 'Node.js', 'PHP',
    'ReactJS', 'JavaScript', 'TypeScript', 'AG Grid',
  ],
}

export const projectsOverview = [
  {
    id: 'case-kins',
    num: '01',
    name: '제조AI 예지보전',
    nameLine2: '출품작',
    tag: '2026.06 ~ 2026.08 · KINS',
    desc: '제조AI 기반 예지보전 시스템 기획 및 설비관리시스템 병합. 실시간 이상 탐지와 LLM 리포트로 사후 대응형 유지보수를 대체합니다.',
  },
  {
    id: 'case-fems',
    num: '02',
    name: 'FEMS',
    nameLine2: '데모 사이트',
    tag: '2026.06.01 ~ 2026.06.24',
    desc: '센서 연결·수집·가공까지 배포 전 과정을 직접 실습한 데모 사이트. 5-Layer 아키텍처를 처음부터 설계했습니다.',
  },
  {
    id: 'case-kraken',
    num: '03',
    name: 'Kraken',
    nameLine2: '솔루션',
    tag: '2025.02 ~ 2026.11 v1 · 고도화 중',
    desc: '차세대 설비관리(CMMS) 플랫폼. PL로 아키텍처·인프라·CI/CD를 총괄하며 React 프론트엔드와 서버를 함께 구축했습니다.',
  },
]

export const kinsCase = {
  meta: { period: '2026.06.01 ~ 2026.08.12', headcount: '1명' },
  context: '2026 제조 AI 데이터 활용 경진대회 출품작 · Kraken Insight [KINS]',
  site: { url: 'https://kins.sbuild.site', label: 'kins.sbuild.site' },
  demoAccount: 'nine / 9988',
  problems: [
    { title: '사후 대응형 유지보수의 한계', body: '고장이 난 뒤에야 작업요청이 등록 — 실측 데이터로 자동 트리거되는 예지보전 체계 부재' },
    { title: '정적·획일적인 임계값 판단', body: '기준값이 설비 특성을 반영하지 못해 담당자 감(感)에 의존 — 오탐·누락 발생' },
    { title: '데이터는 있지만 해석은 사람의 몫', body: '관리자가 트렌드 그래프를 매번 직접 판독 — 판단 속도·정확도가 숙련도에 좌우' },
  ],
  solutionHeadline: ['보고 판단하던 설비관리에서,', 'AI가 감지하고 대응하는 설비관리로'],
  features: [
    { title: '실시간 이상 탐지 & 자동 요청', desc: '위험 요소를 실시간으로 탐지, AI가 스스로 판단해 보전작업을 자동 요청' },
    { title: 'AI 챗봇 리포트 분석', desc: '알람이 발생한 설비의 최근 데이터 추이를 AI가 분석해 리포트로 작성' },
    { title: 'AI 어시스턴스 리포트 · PDF 출력', desc: '설비 클릭 시 최근 패턴 분석 리포트를 생성하고 PDF로 출력 가능' },
    { title: '커스터마이징 다이나믹 대시보드', desc: 'Grafana 기반 대시보드 생성 및 센서 매핑을 통해 자유롭게 구성 가능' },
  ],
  shots: [
    { key: 'kins-ai-dashboard-summary', caption: 'AI 대시보드 요약 (실시간 위험 신호 자동 설명)' },
    { key: 'kins-ai-assistant-report', caption: 'AI 어시스턴스 — 설비 패턴 분석 리포트 · PDF 출력' },
  ],
}

export const femsCase = {
  meta: { period: '2026.06.01 ~ 2026.06.24', headcount: '1명' },
  context: 'Facility Energy / Equipment Monitoring',
  intro: 'FEMS의 비즈니스 로직을 이해하기 위한 데모용 사이트를 배포부터 시작해, 센서 연결과 센서 데이터 수집 및 가공 등 다양한 실습을 진행한 결과물입니다.',
  tags: ['배포', '센서 연결', '데이터 수집·가공'],
  site: { url: 'https://fems.sbuild.site', label: 'fems.sbuild.site' },
  demoAccount: 'admin / admin123',
  shots: [
    { key: 'fems-main-dashboard', caption: '메인 대시보드' },
    { key: 'fems-monthly-cost', caption: '월별 비용 분석' },
  ],
  pipeline: [
    { n: '01', title: '현장 설비', detail: ['PLC · 계측기', 'Modbus · OPC UA · MQTT'] },
    { n: '02', title: '어댑터 레이어', detail: ['Driver Manager', '드라이버 · 산술식엔진(exp4j)'] },
    { n: '03', title: '데이터 저장', detail: ['InfluxDB + PostgreSQL', '시계열 + 관계형'] },
    { n: '04', title: 'API 서버', detail: ['Spring Boot', 'REST · WebSocket · JWT'], hot: true },
    { n: '05', title: '웹 클라이언트', detail: ['React', '대시보드 · 모니터링'] },
  ],
  techGroups: [
    { title: 'Backend', chips: ['Java 17', 'Spring Boot 3', 'eGovFrame 4.0.2', 'Spring Security(JWT)', 'Spring Data JPA', 'Spring Batch'] },
    { title: 'Database', chips: ['PostgreSQL 16', 'InfluxDB 2.7', 'Redis 7'] },
    { title: 'Frontend / Infra', chips: ['React 18', 'Zustand', 'AG Grid', 'WebSocket(STOMP)', 'Docker Compose', 'Nginx'] },
  ],
  designPoints: [
    { title: 'REST + WebSocket 실시간 아키텍처', desc: '총 25개 프로그램(Program ID) 단위로 화면·API 매핑 설계, 공통 응답 포맷(ApiResponse<T>)·에러코드 체계 설계' },
    { title: 'PostgreSQL 스키마 설계', desc: 'UUID PK, FK 제약(CASCADE/RESTRICT), 감사컬럼(created_at/updated_at), soft delete(is_active) 적용' },
    { title: '시계열 DB 이원화 설계', desc: 'InfluxDB(원시 30일·1분 1년·15분 3년·일 영구) + PostgreSQL(설정/운영) 보존전략 분리' },
    { title: 'JWT 인증 · 산술식 엔진', desc: 'Spring Security 필터체인 + Redis 리프레시 토큰, PLC 레지스터값→물리량 변환 수식 엔진(exp4j) 설계' },
  ],
}

export const krakenCase = {
  meta: { period: '2025.02 ~ 2026.11 (v1)', role: 'PL' },
  context: '차세대 설비관리(CMMS) 플랫폼 · KRAKEN Suite',
  intro: '기존 설비관리 솔루션을 백엔드는 전자정부프레임워크 표준으로 유지하고, 화면은 React 기반으로 전면 재구축한 차세대 플랫폼입니다. PL로 PM과 함께 설계하고 아키텍처·기술 스택·인프라를 총괄했으며, 센서 실시간 수집·AI 분석·보전 작업 자동 연계를 한 플랫폼에 담았습니다. 2026년 11월 버전 1을 완성하고 현재 고도화 중입니다.',
  chips: ['React', 'TypeScript', 'Vite', 'AG Grid Enterprise', 'Java', '전자정부프레임워크', 'Gradle', 'Swagger', 'Docker', 'Nginx', 'Jenkins', 'Gitea', 'NCP'],
  site: { url: 'https://kraken.sbuild.site', label: 'kraken.sbuild.site' },
  demoAccount: 'nine / 9988',
  shots: [
    { key: 'kraken-equipment-dashboard', caption: '설비 모니터링 대시보드' },
    { key: 'kraken-ai-assistant', caption: 'AI 어시스턴트 (센서 데이터 질의)' },
  ],
  phases: [
    { label: '버전 1 개발 (설계 · 아키텍처 · 인프라 · 핵심 기능)', range: '2025.02 ~ 2026.11' },
    { label: '고도화 (주요 기능 추가 · 하위 개발자 협업)', range: '2026.11 ~ 진행중' },
  ],
  pipeline: [
    { n: '01', title: '브랜치 작업', detail: ['개발자별 브랜치', 'Gitea PR → master 병합'] },
    { n: '02', title: 'Clone · Build', detail: ['Jenkins 파이프라인', 'Build Jar'] },
    { n: '03', title: 'Docker Build', detail: ['백엔드·프론트 분리', '별도 파이프라인'] },
    { n: '04', title: 'Deploy', detail: ['Nginx 리버스 프록시', "Let's Encrypt SSL"], hot: true },
    { n: '05', title: '결과 알림', detail: ['약 1분 20초 ~ 2분', '누적 약 820회'] },
  ],
}

export const education = [
  { date: '2016–2022', label: '원광대학교 학사 졸업 · 평점 3.66/4.5', org: '전북 익산' },
  { date: '2021.08', label: 'JLPT 3급 취득', org: '일본국제교육지원협회' },
  { date: '2023.01', label: '코그넥스 비전프로(Vision Pro) 사용 교육', org: '㈜코그넥스코리아' },
  { date: '2023.06–07', label: '미라콤아이엔씨 Nexplant 사용 교육', org: '㈜미라콤아이엔씨' },
  { date: '2026.05–06', label: 'Building LLM Applications With Prompt Engineering', org: 'NVIDIA' },
  {
    date: '2026.12',
    label: '한국사능력검정시험 1급',
    org: '국사편찬위원회',
    cert: {
      image: 'cert-korean-history',
      alt: '한국사능력검정시험 1급 인증서 (생년월일 가림)',
      note: '생년월일은 가렸습니다.',
    },
  },
  {
    date: '2026.12',
    label: '정보처리기사 취득 (국가기술자격)',
    org: '과학기술정보통신부 · 한국산업인력공단',
    cert: {
      image: 'cert-info-processing-engineer',
      alt: '정보처리기사 국가기술자격증 (일부 정보 가림)',
      note: '생년월일 · 관리번호 · 진위확인 코드는 가렸습니다.',
    },
  },
]

// 첫 출근일 (하이텍앤솔 입사). 이후 공백 없이 재직 중이라 이 날부터 오늘까지를 경력으로 계산.
export const careerStart = '2021-12-01'

// Whole years/months elapsed from `start` to `now`, e.g. "5Y 0M".
// A month only counts once its day-of-month has been reached.
export function formatCareerLength(start = careerStart, now = new Date()) {
  const [y, m, d] = start.split('-').map(Number)
  let months = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m)
  if (now.getDate() < d) months -= 1
  months = Math.max(0, months)
  return `${Math.floor(months / 12)}Y ${months % 12}M`
}

export const stats = [
  { num: formatCareerLength(), label: '총 실무 경력' },
  { num: '25+', label: '설계한 REST API (FEMS)' },
  { num: '6', label: '참여한 SI 프로젝트' },
  { num: '1', label: '기획·구현한 AI 연동 시스템' },
]

export const contact = {
  email: 'vkeo3134@naver.com',
  github: { url: 'https://github.com/PSMmissy', label: 'github.com/PSMmissy' },
  location: '경기 수원 · 수도권 근무 가능',
  status: '재직 중 · 새로운 기회 탐색 중',
}
