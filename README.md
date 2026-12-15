# skicamp.github.io
내가 가고 싶어서 만든 스키 캠프 가격 계산기

**YONGPYONG SKI CAMP** · 1/29(금) ~ 1/31(일) 2박 3일 · 일정 안내와 1인당 비용 계산기

- 페이지: https://seohyeonlee-dev.github.io/skicamp.github.io/

## 폴더 구조

```text
.
├─ index.html        빌드 결과. GitHub Pages 가 이 파일을 보여 줍니다
├─ assets/           빌드 결과 (app.js, app.css, Pretendard 폰트)
├─ src/              소스: 직접 고치는 곳
│  ├─ data.ts        일정, 요금표, 숙박비, 연락처, 신청 링크
│  ├─ main.ts        화면 구성과 동작
│  ├─ calc.ts        비용 계산
│  ├─ storage.ts     선택값 저장 (새로고침해도 유지)
│  ├─ saveImage.ts   정산 내역 이미지 저장
│  └─ style.css      색, 글꼴, 레이아웃
├─ build.mjs         빌드 스크립트
├─ package.json      package-lock.json   tsconfig.json
└─ .nojekyll         GitHub Pages 가 Jekyll 처리를 건너뛰게 함
```

빌드 결과(`index.html`, `assets/`)도 저장소에 올립니다. GitHub Pages 가 `main` 브랜치의 맨 위 폴더를 그대로 서비스하기 때문입니다.

## 고치고 올리는 방법

1. 처음 한 번만: `npm install`
2. `src/` 안의 파일을 고칩니다. 일정, 요금, 숙박비, 신청 링크는 대부분 `src/data.ts` 입니다.
3. `npm run build` 를 실행하면 `index.html` 과 `assets/` 가 새로 만들어집니다.
4. 커밋하고 푸시합니다. 1~2분 뒤 페이지에 반영됩니다.

```bash
git add .
git commit -m "무엇을 바꿨는지"
git push
```

저장할 때마다 자동으로 다시 빌드하려면 `npm run watch` 를 쓰세요.

## 처음 한 번만: Pages 설정

저장소 Settings → Pages → Build and deployment → Source 를 `Deploy from a branch`, Branch 를 `main` / `/ (root)` 로 둡니다. (이미 이렇게 되어 있습니다.)
