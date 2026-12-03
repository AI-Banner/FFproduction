# 홈페이지 수정 작업 규칙

이 폴더는 FF Production 홈페이지의 2026-08-31 개편안이다. 자연어 요청을 실제 코드 변경으로 구현한다.

## 핵심 포지셔닝

- 주요 업무: AI 영상, AI VFX, 콘텐츠 기획, AX 솔루션, AI 강의
- 브랜드명: 에프에프 프로덕션 / FF Production
- 슬로건: MAKE VALUE VISIBLE
- 기반 지역: 울산광역시 중구
- 협업 범위: 대한민국 전역

## 작업 원칙

1. 기존 영상, 포트폴리오, 연락처와 개인정보 동의 흐름을 임의로 제거하지 않는다.
2. 모바일과 데스크톱을 함께 확인한다.
3. 사용자에게 보이는 설명과 JSON-LD, `llms.txt`, 사이트맵의 정보를 일치시킨다.
4. 새 페이지나 핵심 섹션을 추가하면 canonical, 메타 설명과 사이트맵을 함께 갱신한다.
5. 비밀값과 인증 정보는 저장소에 추가하지 않는다.
6. 작업 후 아래 검증 명령을 실행한다.

## 프로젝트 명령

- 개발 서버: `python -m http.server 8765 --bind 127.0.0.1`
- 정적 검증: `python scripts/validate_site.py`
- 테스트: 별도 테스트 프레임워크 없음
- 프로덕션 빌드: 정적 사이트이므로 빌드 단계 없음

## 글꼴 최적화 유지

- 한국어 카피를 수정한 경우 `python scripts/build_site_fonts.py`로 표시용 글꼴 서브셋을 갱신한다(fontTools 필요). 원본 라이선스 `assets/Pretendard-LICENSE.txt`와 수정 글꼴명 FF Site Sans를 유지한다.
