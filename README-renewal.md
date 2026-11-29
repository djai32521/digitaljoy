# 디지털조이 홈페이지 운영

운영 주소: https://djoy.shop/ · https://www.djoy.shop/

## 구성

- `src/App.tsx`: 기업 소개, 개발 서비스, 제품 상세, SaaS, 제작 사례, 상담
- `src/renewal.css`: PC·태블릿·모바일 디자인
- `public/company-profile.html`: 회사소개서, 브라우저에서 인쇄/PDF 저장
- `public/robots.txt`, `public/sitemap.xml`: 검색엔진 기본 파일
- `scripts/deploy-nginx.ps1`: 빌드, 백업, Nginx 배포, HTTPS 검사

## 빌드 및 배포

Node.js와 프로젝트 의존성이 설치된 환경에서 PowerShell로 실행합니다.

```powershell
npm ci
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\deploy-nginx.ps1
```

의존성 설치가 완료된 환경에서는 배포 스크립트만 실행합니다. 배포 대상은 `D:\nginx-1.31.7\html`, 백업은 `D:\nginx-1.31.7\backups\html-날짜시간`입니다. 인증서·ACME 경로는 웹 배포 폴더와 분리되어 있습니다.

## 상담

상담 이메일: `sdj3252@naver.com`. 양식 제출 시 방문자의 메일 앱을 열어 입력 내용을 작성합니다. 방문자가 메일 앱에서 직접 전송해야 하며, 홈페이지 서버에는 상담 내용을 저장하지 않습니다. 메일 앱이 없는 방문자는 화면의 이메일 주소로 직접 발송하거나 전화할 수 있습니다.

## 제품 상세

제품 상세 보기는 `?solution=bookgpt`, `?solution=dmms`, `?solution=aiauction`, `?solution=ssports` 주소로 공유할 수 있습니다. 상품 기능과 앱 설치 링크는 기존 소스를 바탕으로 정리했습니다. SaaS 제공 범위는 상담으로 안내합니다.

## 수정 시 유의

실제 고객 실적, 인증서 이미지, 성과 수치, 제품 운영 상태 등은 확인된 자료를 바탕으로 추가하세요. 기존 컴포넌트들은 원본 내용 참고용으로 보존되어 있으며, 현재 화면은 App.tsx에서 구성합니다.
