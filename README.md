# 라린리브레 브랜드 페이지

글을 쓰기 전에, 브랜드의 방향부터.
25년차 편집디자이너가 직접 쓰는 1인 브랜드 블로그대행 **라린리브레(Larene Livre)** 의 소개 페이지입니다.

- 주소: https://larene-livre.vercel.app
- 정적 페이지: `index.html` (빌드 과정 없음), Vercel 배포
- 블로그 무료 진단 신청 저장: Supabase `blog_diagnosis_requests` 테이블
  - 공개(publishable) 키로는 **저장만** 가능하고, 목록 조회는 막혀 있습니다(RLS).
  - 신청 확인: Supabase 대시보드 → Table Editor → blog_diagnosis_requests

빠르게가 아니라, 오래 남게.
