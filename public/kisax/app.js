'use strict';

const categories = ['전체', '경영진', '공통 실무', '직무별 AX', '제조·자동화'];
const accents = {경영진: '#2c65d7', '공통 실무': '#008d91', '직무별 AX': '#6e60c5', '제조·자동화': '#2073ae'};
const courses = [
  ['경영진', '우리 회사의 첫 AX 투자 설계', 'AI 투자 우선순위를 정하고 기업의 첫 AX 과제를 설계합니다.', '대표·임원·사업부장', '2시간 특강 · KISAX Start 연계', ['생성형 AI·AI Agent 동향과 도입 실패 유형', '투자 효과·실행 가능성·속도로 과제 우선순위 정하기', 'AI 거버넌스·보안·윤리와 경영진 실습'], '경영진 관점의 AX 과제 우선순위 초안'],
  ['공통 실무', '생성형 AI 실습: 정보 검색부터 문서 초안까지', '검색, 질문 설계, 보고서 작성까지 업무 흐름을 실습합니다.', '전 직무 임직원', '기업 실습 · KISAX Basic 편성 가능', ['ChatGPT·Claude·Gemini 활용과 특징', '질문 설계, 출처 확인과 사실 검증', '회의·메일·보고서 초안 작성 및 검토'], '자주 쓰는 업무의 질문 템플릿과 보고서 초안'],
  ['공통 실무', 'AI로 읽는 실무 데이터와 핵심 지표', '업무 데이터를 정리하고 의사결정에 필요한 지표를 해석합니다.', '데이터를 다루는 임직원', '기업 맞춤 실습', ['표 데이터 정리와 품질 점검', '분석 질문 설계와 기초 시각화', 'AI 분석 결과 교차 검토와 보고'], '업무 지표 요약과 검토 체크리스트'],
  ['직무별 AX', '시장조사에서 경영 판단 자료까지', '시장 정보를 검토하고 전략 대안과 경영 보고서를 만듭니다.', '경영·전략·기획 담당자', '직무 워크숍', ['시장·경쟁 환경 조사와 출처 확인', '전략 대안과 가정 비교', '경영 보고서와 의사결정 자료 작성'], '시장 분석 요약과 경영 보고서 초안'],
  ['직무별 AX', '고객별 제안서와 영업 콘텐츠 만들기', '고객과 경쟁사를 조사해 콘텐츠와 제안서에 활용합니다.', '마케팅·영업·B2B 사업 담당자', '직무 워크숍', ['고객군과 경쟁사 정보 분석', '고객별 가치 제안과 영업 메시지 작성', '콘텐츠와 제안서 초안 작성 및 검토'], '고객군별 제안서와 콘텐츠 초안'],
  ['직무별 AX', 'AI로 비교하는 협력업체와 공급망 리스크', '협력업체 비교와 공급망 위험 검토에 AI를 활용합니다.', '구매·SCM·자재 담당자', '직무 워크숍', ['공급업체 비교 기준 설계', '구매 정보 요약과 근거 확인', '공급망 위험 신호 분석'], '협력업체 비교표와 위험 점검 항목'],
  ['직무별 AX', '직무 분석에서 사내 교육 설계까지', '직무·교육 자료와 조직 지식을 정리하는 흐름을 설계합니다.', '인사·교육·조직개발 담당자', '직무 워크숍', ['직무 정보 구조화와 교육 수요 분석', '교육 자료·직무 안내 초안 작성', '개인정보와 민감한 정보 점검'], '직무별 학습 계획 또는 온보딩 자료 초안'],
  ['직무별 AX', '특허·논문으로 만드는 기술 검토표', '특허·논문과 기술문서를 탐색하고 핵심 근거를 비교합니다.', 'R&D·기술기획 담당자', '직무 워크숍', ['기술 조사 질문과 검색 기준 설정', '특허·논문의 핵심 내용 비교', '원출처 검증과 기술 검토 요약'], '기술 동향 비교표와 근거 목록'],
  ['직무별 AX', '회의록과 정기 보고 자동화 실습', '보고, 회의록, 데이터 정리 업무의 반복 단계를 줄입니다.', '경영지원·총무·운영 담당자', '직무 워크숍', ['반복 업무의 입력·출력 정리', '회의록과 후속 할 일 생성', '정형 문서 검토와 담당자 확인 단계 설계'], '회의록 또는 정기 보고용 업무 템플릿'],
  ['제조·자동화', '불량 데이터로 찾는 제조 AI 실증 과제', '품질 데이터와 표준 문서에서 실증할 만한 현장 과제를 찾습니다.', '생산·품질·공정 담당자', '현장 과제 중심 워크숍', ['불량 데이터 정리와 원인 가설 도출', '작업표준·품질 문서 검색 흐름', '예지보전 과제의 데이터 요건 점검'], '제조 AX 실증 과제 1건과 성과 지표 초안'],
  ['제조·자동화', '사내 문서를 찾고 답하는 AI Agent 설계', '반복 업무를 분석하고 문서 검색과 응답 검토 흐름을 설계합니다.', '현업 실무자·디지털 전환 담당자', '업무 시나리오 실습', ['업무별 Agent 역할·권한 정의', '문서 검색과 근거 표시 설계', '사람의 검토 단계와 평가 항목 설계'], 'Agent 업무 흐름과 검증 시나리오'],
];

const filters = document.querySelector('#filters');
const search = document.querySelector('#search');
const grid = document.querySelector('#course-grid');
const count = document.querySelector('#course-count');
const dialog = document.querySelector('#course-dialog');
const interest = document.querySelector('#interest');
const challenge = document.querySelector('#challenge');
const briefStatus = document.querySelector('#brief-status');
let category = categories[0];
let selectedCourse = '';

function element(tag, className, content) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  item.textContent = content;
  return item;
}

function openCourse(course) {
  const [group, title, description, audience, format, topics, outcome] = course;
  selectedCourse = title;
  document.querySelector('#detail-category').textContent = group;
  document.querySelector('#detail-title').textContent = title;
  document.querySelector('#detail-description').textContent = description;
  document.querySelector('#detail-audience').textContent = audience;
  document.querySelector('#detail-format').textContent = format;
  document.querySelector('#detail-topics').replaceChildren(...topics.map(topic => element('li', '', topic)));
  document.querySelector('#detail-outcome').textContent = outcome;
  dialog.showModal();
  dialog.scrollTop = 0;
}

function renderCourses() {
  const terms = search.value.trim().toLocaleLowerCase('ko').split(/\s+/).filter(Boolean);
  const visible = courses.filter(course => {
    const courseText = course.flat().join(' ').toLocaleLowerCase('ko');
    return (category === '전체' || course[0] === category) && terms.every(term => courseText.includes(term));
  });
  for (const button of filters.children) button.setAttribute('aria-pressed', String(button.textContent === category));
  count.textContent = `교육 과정 ${visible.length}개`;
  const cards = visible.map(course => {
    const [group, title, description, , format] = course;
    const card = element('article', 'course-card', '');
    card.style.setProperty('--accent', accents[group]);
    const bottom = element('div', 'course-bottom', '');
    const details = element('button', 'text-button', '과정 상세');
    details.type = 'button';
    details.setAttribute('aria-label', `${title} 과정 상세`);
    details.addEventListener('click', () => openCourse(course));
    bottom.append(element('span', '', format), details);
    card.append(element('span', 'tag', group), element('h3', '', title), element('p', '', description), bottom);
    return card;
  });
  grid.replaceChildren(...(cards.length ? cards : [element('p', 'empty', '검색 조건에 맞는 과정이 없습니다. 다른 분류를 선택하거나 검색어를 바꿔 보세요.')]));
}

for (const label of categories) {
  const button = element('button', '', label);
  button.type = 'button';
  button.addEventListener('click', () => { category = label; renderCourses(); });
  filters.append(button);
}
search.addEventListener('input', renderCourses);
renderCourses();

document.querySelector('[data-show-category]').addEventListener('click', event => {
  category = event.currentTarget.dataset.showCategory;
  search.value = '';
  renderCourses();
  location.hash = '#courses';
  filters.lastElementChild.focus({preventScroll:true});
});

document.querySelector('#detail-contact').addEventListener('click', () => {
  if (!Array.from(interest.options).some(option => option.value === selectedCourse)) interest.add(new Option(selectedCourse));
  interest.value = selectedCourse;
  dialog.close();
  location.hash = '#contact';
  interest.focus({preventScroll:true});
});

document.querySelector('#brief').addEventListener('submit', event => {
  event.preventDefault();
  const content = `한국중소기업 AX 연구원(KISAX) | 상담 준비서\r\n\r\n관심 프로그램 ${interest.value}\r\n\r\n해결하고 싶은 업무\r\n${challenge.value.trim() || '미작성'}\r\n`;
  const url = URL.createObjectURL(new Blob(['\uFEFF', content], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'KISAX-상담-준비서.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  briefStatus.textContent = '다운로드를 시작했습니다. 작성 내용은 서버로 전송되지 않았습니다.';
});

const menu = document.querySelector('.mobile-menu');
const navigation = document.querySelector('#navigation');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.dataset.open = String(open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.querySelector('.masthead').addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
