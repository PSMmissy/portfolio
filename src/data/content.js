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
    evid: 'NCP 클라우드 인프라 구축 · Docker Compose 기반 컨테이너 배포 설계',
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
    duration: '개발본부 · 설비관리시스템(FEMS) & 예지보전 솔루션(Kraken)',
    bullets: [
      'FEMS 백엔드 아키텍처 설계·개발 — Java 17, Spring Boot 3, eGovFrame 4.0.2, Spring Data JPA',
      'FEMS REST API 25개 프로그램 설계(공통 응답 포맷·에러코드 체계 포함), PostgreSQL 스키마 설계(UUID PK·감사컬럼·soft delete)',
      'NCP 클라우드 인프라 구축 및 Docker Compose 기반 배포 환경 구성',
      'Kraken 솔루션 UI/UX(ReactJS, AG Grid) 및 서버(Java, Spring Framework, JPA) 개발 — 배포·프레임워크·인프라 총괄',
      'Kraken 솔루션 고도화 — 테이블 구조 변경에 따른 프론트·백엔드 마이그레이션 및 리팩토링',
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
      'SmartFactory(POP·WEB) 구축(오뚜기라면) — C#/ReactJS+Java, MSSQL 기반 생산관리 시스템',
      'WMS 모바일 입·출·재고 시스템 구축 및 고도화(효성TNS) — React-Native/Delphi/C#, MSSQL',
      '설비관리시스템 고도화·모바일 알림(대한싸이로), QC 검사성적서 자동화(Seegene) — Java/JS, C#, MSSQL',
      '설비관리시스템 고도화(한전원자력연료) 프로젝트 리드(P/L) 및 유지보수 — Java/JS, Oracle, Bootstrap',
    ],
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
  { title: 'Infra & Tools', chips: ['Docker', 'Linux', 'Git / GitHub', 'Jenkins', 'TCP/IP', 'NCP'] },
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
    tag: '2025.04 ~ 진행중',
    desc: '설비관리시스템 고도화 웹 프로젝트. 배포·프레임워크·인프라를 총괄하며 UI/UX와 서버를 함께 구축했습니다.',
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
  meta: { period: '2025.04.01 ~ 진행중', headcount: '1명' },
  context: '설비관리시스템 고도화 웹 솔루션',
  intro: '설비관리시스템을 고도화하기 위한 신규 웹 프로젝트로, 배포 및 프레임워크 개발, 인프라 구축 등 전반적인 작업을 맡아 진행했습니다. UI/UX와 서버 시스템을 함께 구축했으며 현재도 고도화가 진행 중인 데모 사이트입니다.',
  chips: ['ReactJS', 'AG Grid', 'JAVA', 'Spring Framework', 'JPA', 'RESTful API', 'MSSQL', 'Windows/Linux'],
  site: { url: 'https://kraken.sbuild.site', label: 'kraken.sbuild.site' },
  demoAccount: 'nine / 9988',
  shots: [
    { key: 'kraken-equipment-dashboard', caption: '설비 모니터링 대시보드' },
    { key: 'kraken-ai-assistant', caption: 'AI 어시스턴트 (센서 데이터 질의)' },
  ],
  phases: [
    { label: 'UI/UX', range: '2025.04 ~ 2025.06' },
    { label: '서버 시스템', range: '2025.04 ~ 2025.06' },
    { label: '유지보수', range: '2025.06 ~ 2025.08' },
    { label: '고도화 (Front/Back)', range: '2025.09 ~ 진행중' },
  ],
}

export const education = [
  { date: '2016–2022', label: '원광대학교 학사 졸업 · 평점 3.66/4.5', org: '전북 익산' },
  { date: '2021.08', label: 'JLPT 3급 취득', org: '일본국제교육지원협회' },
  { date: '2023.01', label: '코그넥스 비전프로(Vision Pro) 사용 교육', org: '㈜코그넥스코리아' },
  { date: '2023.06–07', label: '미라콤아이엔씨 Nexplant 사용 교육', org: '㈜미라콤아이엔씨' },
  { date: '2026.05–06', label: 'Building LLM Applications With Prompt Engineering', org: 'NVIDIA' },
]

export const stats = [
  { num: '4Y 7M', label: '총 실무 경력' },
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
