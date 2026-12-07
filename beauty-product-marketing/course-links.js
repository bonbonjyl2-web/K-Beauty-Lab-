/*
  뷰티상품 마케팅 과목 페이지의 링크 모음입니다.
  이 파일만 고치면 과목 페이지의 버튼이 바뀝니다.
  따옴표 '' 안에 주소를 붙여 넣으세요. 비워 두면 버튼에 "링크 준비 중"이 표시됩니다.
*/
window.COURSE_LINKS = {
  // 「뷰티상품 마케팅」 교재 (화장품 마케팅 교재 사이트 안의 별도 폴더)
  // 회차 버튼은 이 주소 뒤에 ko/session01/ 처럼 자동으로 붙여 연결됩니다.
  textbook: 'https://bonbonjyl2-web.github.io/Cosmetic-Marketing/beauty-product-marketing/',

  // 특정 회차를 다른 주소로 보내고 싶을 때만 채웁니다 (1회차부터 10회차까지 순서대로).
  sessions: ['', '', '', '', '', '', '', '', '', ''],

  // 팀별 입력 시트(DS1~DS8 탭)와 캡처 파일 공유 폴더
  teams: {
    A: { sheet: '', folder: '' },
    B: { sheet: '', folder: '' },
    C: { sheet: '', folder: '' },
    D: { sheet: '', folder: '' },
    E: { sheet: '', folder: '' }
  },

  // 1회차 사전 설문, 10회차 사후 설문
  preSurvey: '',
  postSurvey: '',

  // 한중 병기 활동지·양식 묶음 (PDF 또는 폴더)
  worksheets: ''
};
