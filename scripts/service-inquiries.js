// Service-specific enquiries preserve anything the visitor has already written.
const inquiryServices = {
  filming: { value: 'CG/특수촬영/드론촬영', label: 'CG/특수촬영/드론촬영', hint: '촬영 장소와 현장 여건, 필요한 장면, 보유 소스, 일정과 예산 범위를 알려주세요.' },
  business: { value: '기업 홍보영상·제품 광고', label: '기업 홍보영상·제품 광고', hint: '어디에서 누구에게 보여줄 영상인지 알려주세요. 예) 다음 달 전시회에서 반복 재생할 30초 제품 영상이 필요합니다. 제품 사진이 있습니다.' },
  vfx: { value: 'AI VFX·CG 합성', label: 'VFX·CG 합성', hint: '원본 영상이 있다면 바꿀 구간과 그대로 둘 부분을 알려주세요. 예) 12~17초에 제품 색은 유지하고 배경만 흰색으로 바꿔 주세요. 희망 납기와 예산 범위도 함께 적어주세요.' }
};
function chooseInquiry(key, reference = '') {
  const service = inquiryServices[key];
  const form = document.getElementById('contactForm');
  if (!Object.hasOwn(inquiryServices, key) || !form) return;
  const select = form.querySelector('[name="문의서비스"]');
  select.value = service.value;
  select.closest('label').classList.add('field-filled');
  select.dispatchEvent(new Event('change', { bubbles: true }));
  document.getElementById('inquiryReference').value = reference;
  const context = document.getElementById('inquiryContext');
  context.textContent = service.label + ' 상담' + (reference ? ' · 참고 작품: ' + reference : '') + ' — 아래에 프로젝트 내용을 남겨주세요.';
  context.hidden = false;
}
document.addEventListener('click', (event) => {
  const link = event.target.closest('[data-inquiry-service]');
  if (link) chooseInquiry(link.dataset.inquiryService, link.dataset.caseTitle || '');
});
const inquirySelect = document.querySelector('#contactForm [name="문의서비스"]');
const detailHelp = document.getElementById('detailHelp');
const defaultHelp = detailHelp.textContent;
if (inquirySelect) inquirySelect.addEventListener('change', () => {
  document.getElementById('inquiryReference').value = '';
  document.getElementById('inquiryContext').hidden = true;
  const service = Object.values(inquiryServices).find((entry) => entry.value === inquirySelect.value);
  detailHelp.textContent = service?.hint ?? defaultHelp;
});
const inquiryParams = new URLSearchParams(location.search);
const initialService = inquiryParams.get('service');
chooseInquiry(initialService);
let pendingWork = inquiryParams.get('work');
// A slow feed must never override a new selection or a completed enquiry.
if (inquirySelect) {
  inquirySelect.addEventListener('change', () => { pendingWork = null; });
  inquirySelect.form.addEventListener('reset', () => {
    pendingWork = null;
    setTimeout(() => inquirySelect.dispatchEvent(new Event('change')), 0);
  });
}
// Only render projects present in the same public availability feed as the main list.
function renderServiceCases(items) {
  if (pendingWork && (initialService === 'business' || initialService === 'vfx')) {
    const work = items.find((entry) => entry && extractYoutubeId(entry.url || '') === pendingWork);
    pendingWork = null;
    if (work && typeof work.title === 'string') chooseInquiry(initialService, work.title.trim().slice(0, 200));
  }
  const viewingGuides = {
    kbeWfBTMA7Y: '기업·기술 소개 | 처음 만나는 고객에게 어떤 기술을 먼저 보여줄지 생각하며 살펴보세요.',
    I_mGd75e0I0: '공간·브랜드 광고 | 건물의 첫인상과 공간의 분위기를 어떤 순서로 보여줄지 참고하세요.',
    MuoZ8Gb_tQk: '합성 장면 기획 | 원하는 빛과 색감이 보이는 재생 시점을 알려주시면 원본 영상에 맞춰 작업 범위를 제안합니다.'
  };
  const groups = { business: ['kbeWfBTMA7Y', 'I_mGd75e0I0'], vfx: ['MuoZ8Gb_tQk'] };
  Object.entries(groups).forEach(([group, ids]) => {
    const host = document.querySelector('[data-case-group="' + group + '"]');
    if (!host) return;
    host.replaceChildren();
    ids.forEach((id) => {
      const item = items.find((entry) => entry && extractYoutubeId(entry.url || '') === id);
      if (!item) return;
      const card = document.createElement('article');
      card.className = 'service-case';
      const play = document.createElement('a');
      play.className = 'portfolio-thumb-link';
      play.href = 'https://youtu.be/' + id;
      play.dataset.videoId = id;
      play.setAttribute('aria-label', item.title + ' 영상 재생');
      const img = document.createElement('img');
      img.src = 'https://img.youtube.com/vi/' + id + '/hqdefault.jpg';
      img.alt = item.title;
      img.loading = 'lazy';
      img.width = 480; img.height = 360;
      play.append(img);
      const title = document.createElement('p');
      const heading = document.createElement('strong');
      heading.textContent = (group === 'vfx' ? '장면 표현 참고 · ' : '') + item.title;
      const inquiry = document.createElement('a');
      inquiry.href = '#contact'; inquiry.className = 'btn';
      inquiry.dataset.inquiryService = group;
      inquiry.dataset.caseTitle = item.title;
      inquiry.textContent = group === 'vfx' ? '이 분위기로 합성 문의하기' : '이 사례를 참고해 문의하기';
      inquiry.setAttribute('aria-label', inquiry.textContent + ' · ' + item.title);
      title.append(heading);
      if (viewingGuides[id]) title.append(document.createElement('br'), viewingGuides[id]);
      card.append(play, title, inquiry);
      host.append(card);
    });
    if (!host.childElementCount) {
      const note = document.createElement('p');
      note.textContent = '현재 공개된 관련 영상이 없습니다. 원하는 제작 방향을 상담해 주세요.';
      host.append(note);
    }
  });
}
