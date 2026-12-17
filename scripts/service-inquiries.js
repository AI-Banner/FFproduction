// Service-specific enquiries preserve anything the visitor has already written.
const inquiryServices = {
  filming: { value: 'CG/특수촬영/드론촬영', label: 'CG/특수촬영/드론촬영', placeholder: '촬영 장소와 현장 여건, 필요한 장면, 보유 소스, 일정과 예산 범위를 알려주세요.' },
  business: { value: 'AI 영상', label: '기업 홍보영상', placeholder: '회사·제품 소개, 영상 활용처, 희망 길이, 납기와 예산 범위를 알려주세요.' },
  vfx: { value: 'AI VFX·CG 합성', label: 'VFX·CG 합성', placeholder: '원본 영상 유무, 합성할 장면과 효과, 작업 분량, 납기와 예산 범위를 알려주세요.' }
};
function chooseInquiry(key, reference = '') {
  const service = inquiryServices[key];
  const form = document.getElementById('contactForm');
  if (!service || !form) return;
  const select = form.querySelector('[name="문의서비스"]');
  select.value = service.value;
  select.closest('label').classList.add('field-filled');
  select.dispatchEvent(new Event('change', { bubbles: true }));
  form.querySelector('[name="상세내용"]').placeholder = service.placeholder;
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
if (inquirySelect) inquirySelect.addEventListener('change', () => {
  document.getElementById('inquiryReference').value = '';
  document.getElementById('inquiryContext').hidden = true;
  const service = Object.values(inquiryServices).find((entry) => entry.value === inquirySelect.value);
  document.querySelector('#contactForm [name="상세내용"]').placeholder = service
    ? service.placeholder
    : '프로젝트 목표, 대상, 활용 방식, 희망 일정과 예산 범위를 알려주세요.';
});
chooseInquiry(new URLSearchParams(location.search).get('service'));
// Only render projects present in the same public availability feed as the main list.
function renderServiceCases(items) {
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
      title.textContent = (group === 'vfx' ? '장면 표현 참고 · ' : '') + item.title;
      const inquiry = document.createElement('a');
      inquiry.href = '#contact'; inquiry.className = 'btn';
      inquiry.dataset.inquiryService = group;
      inquiry.dataset.caseTitle = item.title;
      inquiry.textContent = group === 'vfx' ? '이 분위기로 합성 문의하기' : '이 사례를 참고해 문의하기';
      card.append(play, title, inquiry); host.append(card);
    });
    if (!host.childElementCount) {
      const note = document.createElement('p');
      note.textContent = '현재 공개된 관련 영상이 없습니다. 원하는 제작 방향을 상담해 주세요.';
      host.append(note);
    }
  });
}
