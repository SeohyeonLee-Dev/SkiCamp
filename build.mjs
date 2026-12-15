// 빌드: src/ 를 번들해서 저장소 맨 위에 index.html 과 assets/ 를 만든다.
// GitHub Pages(main 브랜치, / (root))가 이 파일들을 그대로 서비스하므로, 빌드 후 커밋·푸시만 하면 배포된다.
//   사용: npm run build   (한 번 빌드)   |   npm run watch   (저장할 때마다 자동 빌드)
import { build, context } from "esbuild";
import { rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const assets = path.join(root, "assets");
const watch = process.argv.includes("--watch");

// 지인용 안내 페이지라 검색 노출은 막는다 (noindex).
const html = `<!DOCTYPE html>
<html lang="ko" data-standalone>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>YONGPYONG SKI CAMP · 일정 · 비용 계산기</title>
  <link rel="stylesheet" href="assets/app.css">
</head>
<body>
  <div id="app"></div>
  <script src="assets/app.js"></script>
</body>
</html>
`;

const options = {
  entryPoints: { app: path.join(root, "src/main.ts") },
  outdir: assets,
  bundle: true,
  minify: !watch,
  sourcemap: watch,
  format: "iife", // 일반 <script>로 불러오므로 file:// 로 열어도 동작한다
  target: "es2022",
  loader: { ".woff2": "file" },
  assetNames: "fonts/[name]-[hash]",
  logLevel: "info",
};

const writeHtml = () => writeFile(path.join(root, "index.html"), html, "utf8");

if (watch) {
  const ctx = await context(options);
  await ctx.watch();
  await writeHtml();
  console.log("watching... (끝내려면 Ctrl+C)");
} else {
  await rm(assets, { recursive: true, force: true }); // 이전 빌드 찌꺼기(안 쓰게 된 폰트 등)를 비운다. 이 폴더만 지운다
  await build(options);
  await writeHtml();
}
