// 화면의 한 영역(예: 정산 박스)을 보이는 그대로 PNG 로 저장한다.
import html2canvas from "html2canvas";

export interface CaptureOptions {
  /** 이미지에서만 보여 줄 요소(평소엔 화면에서 숨겨져 있다). CSS 선택자 */
  show?: string[];
  /** 이미지에서만 뺄 요소. CSS 선택자 */
  hide?: string[];
}

function toBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("이미지를 만들지 못했어요"))), "image/png");
  });
}

export async function saveAsImage(node: HTMLElement, filename: string, opts: CaptureOptions = {}): Promise<void> {
  // 글꼴이 다 불러와진 뒤에 그려야 글자가 대체 글꼴로 나오지 않는다
  await document.fonts.ready;

  const canvas = await html2canvas(node, {
    scale: Math.max(2, Math.ceil(window.devicePixelRatio || 1)), // 선명하게: 최소 2배
    backgroundColor: "#ffffff",
    logging: false,
    // 화면에는 영향을 주지 않고, 캡처용으로 복제된 문서에서만 바꾼다
    onclone: (doc) => {
      for (const sel of opts.show ?? []) {
        doc.querySelectorAll<HTMLElement>(sel).forEach((e) => (e.style.display = "block"));
      }
      for (const sel of opts.hide ?? []) {
        doc.querySelectorAll<HTMLElement>(sel).forEach((e) => (e.style.display = "none"));
      }
    },
  });
  const blob = await toBlob(canvas);

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
