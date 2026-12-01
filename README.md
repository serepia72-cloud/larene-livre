# 라린리브레 브랜드 페이지

글을 쓰기 전에, 브랜드의 방향부터.
25년차 편집디자이너가 직접 쓰는 1인 브랜드 블로그대행 **라린리브레(Larene Livre)** 의 홈페이지(한 페이지)입니다.

- 주소: https://larene-livre.vercel.app
- 업종별 안내(탭): https://larene-livre.vercel.app/#clinic · https://larene-livre.vercel.app/#academy
  (예전 주소 /clinic, /academy 는 위 탭으로 자동 연결)

## 파일
- `index.html`: 홈페이지 (한 페이지)
- `style.css`: 디자인 (블로그 메인 컬러)
- `form.js`: 업종 탭 + 블로그 무료 진단 신청 저장 (Supabase)
- `logo.png`: 라린리브레 로고 / `favicon.svg`, `og.png`

## 진단 신청 확인
Supabase 대시보드 → Table Editor → `blog_diagnosis_requests`
`utm_source` 칸: `page:clinic`(한의원·병원 버튼), `page:academy`(학원 버튼), `page:home`(그 외)

빠르게가 아니라, 오래 남게.
