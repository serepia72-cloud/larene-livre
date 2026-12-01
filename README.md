# 라린리브레 브랜드 페이지

25년 편집디자이너 → AI 빌더, 라린리브레(Larene Livre)의 브랜드 페이지입니다.

- 정적 페이지: `index.html` (빌드 과정 없음)
- 배포: Vercel
- AI 강의 대기 신청서 저장: Supabase `lecture_applications` 테이블
  - 공개(publishable) 키로 **저장만** 가능하고, 목록 조회는 막혀 있습니다(RLS).
  - 신청 목록 확인: Supabase 대시보드 → Table Editor → lecture_applications

빠르게가 아니라, 오래 남게. 🌿
