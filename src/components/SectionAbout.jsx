export default function SectionAbout() {
  return (
    <>
      <div className="sec-head reveal">
        <p className="eyebrow">
          02 · <em>ABOUT</em>
        </p>
        <h2>
          제조 현장의 데이터를
          <br />
          신뢰할 수 있는 시스템으로
        </h2>
      </div>
      <div className="about-grid">
        <div className="about-body reveal">
          <p>
            원광대학교 졸업 후 2021년 하이텍앤솔㈜에서 철도·제조 현장의 다양한 시스템(SI)을 개발하며
            실무 역량을 다졌습니다. Android/Java, C#, JSP 등 여러 언어와 환경에서{' '}
            <strong>프로젝트 리더(P/L)</strong>로 설계부터 배포까지 전체 사이클을 이끌었습니다.
          </p>
          <p>
            2025년 스마터빌드㈜로 이직한 이후에는 자체 솔루션 개발에 집중하고 있습니다. 설비관리시스템(FEMS)의
            백엔드를 <strong>Java·Spring Boot·eGovFrame</strong> 기반으로 처음부터 설계했고, ReactJS
            프론트엔드와 Java 서버를 모두 다루는 <strong>Kraken 솔루션</strong>을 단독으로
            구축·고도화했습니다.
          </p>
          <p>
            최근에는 설비 이상 신호를 실시간으로 감지하고 LLM을 연동해 자연어 리포트로 요약하는 예지보전
            시스템 <strong>KINS</strong>를 직접 기획·구현했습니다. 문제가 생기면 로그와 원본 데이터를
            끝까지 추적해 근본 원인을 확인하는 습관을 실무에서 꾸준히 지켜오고 있습니다.
          </p>
        </div>
        <div className="quote-panel reveal">
          <div className="qmark">&ldquo;</div>
          <p>감사컬럼, soft delete, 원본 데이터 검증 — AI가 생성한 결과도 원본과 함께 검증 가능하도록 설계합니다.</p>
          <div className="src mono">— 데이터를 대하는 원칙</div>
        </div>
      </div>
    </>
  )
}
