export type ShareCardFormat = 'post' | 'story';

interface ShareCardOptions {
  kindLabel: string;
  reference: string;
  title: string;
  lines: string[];
  arabicLine?: string;
  interpretation: string;
  accentColor?: string;
  theme?: 'obsidian' | 'emerald';
  format?: ShareCardFormat;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawCornerFiligree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dx: number,
  dy: number,
  size: number,
  color: string,
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + dy * size);
  ctx.lineTo(x, y);
  ctx.lineTo(x + dx * size, y);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(x + dx * 12, y + dy * 12, 3, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export async function downloadShareCard(options: ShareCardOptions): Promise<boolean> {
  try {
    if ('fonts' in document) {
      await document.fonts.ready;
    }

    const format = options.format ?? 'post';
    const isStory = format === 'story';
    const width = 1080;
    const height = isStory ? 1920 : 1350;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    const isEmerald = options.theme === 'emerald' || options.accentColor === '#164E3B';

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    if (isEmerald) {
      bgGrad.addColorStop(0, '#F5FAF7');
      bgGrad.addColorStop(0.55, '#F2F7F4');
      bgGrad.addColorStop(1, '#E6F0EA');
    } else {
      bgGrad.addColorStop(0, '#0D1528');
      bgGrad.addColorStop(0.5, '#080D1A');
      bgGrad.addColorStop(1, '#101B32');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle radial halo behind header ornament
    const halo = ctx.createRadialGradient(width / 2, isStory ? 340 : 250, 10, width / 2, isStory ? 340 : 250, 420);
    if (isEmerald) {
      halo.addColorStop(0, 'rgba(22, 78, 59, 0.08)');
      halo.addColorStop(1, 'rgba(22, 78, 59, 0)');
    } else {
      halo.addColorStop(0, 'rgba(214, 179, 106, 0.16)');
      halo.addColorStop(1, 'rgba(214, 179, 106, 0)');
    }
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, height);

    // Frame palette
    const frameOuter = isEmerald ? 'rgba(22, 78, 59, 0.35)' : 'rgba(214, 179, 106, 0.55)';
    const frameInner = isEmerald ? 'rgba(138, 101, 34, 0.4)' : 'rgba(240, 220, 167, 0.28)';
    const primaryInk = isEmerald ? '#1C1917' : '#F5EFE4';
    const secondaryInk = isEmerald ? '#4B5563' : '#CBD5E1';
    const accentInk = isEmerald ? '#164E3B' : '#F0DCA7';
    const mutedGold = isEmerald ? '#8A6522' : '#D6B36A';

    // Outer & inner hairline frames
    const padOuter = 54;
    const padInner = 74;
    ctx.strokeStyle = frameOuter;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(padOuter, padOuter, width - padOuter * 2, height - padOuter * 2);

    ctx.strokeStyle = frameInner;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(padInner, padInner, width - padInner * 2, height - padInner * 2);

    drawCornerFiligree(ctx, padOuter + 8, padOuter + 8, 1, 1, 34, mutedGold);
    drawCornerFiligree(ctx, width - padOuter - 8, padOuter + 8, -1, 1, 34, mutedGold);
    drawCornerFiligree(ctx, padOuter + 8, height - padOuter - 8, 1, -1, 34, mutedGold);
    drawCornerFiligree(ctx, width - padOuter - 8, height - padOuter - 8, -1, -1, 34, mutedGold);

    // Text alignment
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';

    let y = isStory ? 210 : 155;

    // Header brand emblem
    ctx.fillStyle = mutedGold;
    ctx.font = '700 30px Amiri, Vazirmatn, serif';
    ctx.fillText(isEmerald ? 'استخاره · فالگیر' : '✦  FALGIR  |  فالگیر  ✦', width / 2, y);

    y += isStory ? 76 : 56;
    ctx.fillStyle = accentInk;
    ctx.font = '500 28px Vazirmatn, sans-serif';
    ctx.fillText(`${options.kindLabel}  ·  ${options.reference}`, width / 2, y);

    // Ornamental divider
    y += 38;
    ctx.strokeStyle = mutedGold;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 150, y);
    ctx.lineTo(width / 2 - 20, y);
    ctx.moveTo(width / 2 + 20, y);
    ctx.lineTo(width / 2 + 150, y);
    ctx.stroke();

    ctx.fillStyle = mutedGold;
    ctx.font = '400 22px serif';
    ctx.fillText('✦', width / 2, y + 7);

    y += isStory ? 110 : 84;

    // Main title
    ctx.fillStyle = primaryInk;
    ctx.font = `700 ${isStory ? 56 : 48}px Amiri, Vazirmatn, serif`;
    const titleLines = wrapText(ctx, options.title, width - 220);
    for (const line of titleLines.slice(0, 2)) {
      ctx.fillText(line, width / 2, y);
      y += isStory ? 78 : 66;
    }

    y += isStory ? 44 : 26;

    // Optional Arabic Quranic verse
    if (options.arabicLine) {
      const boxPadX = 110;
      const arabicFont = isStory ? 48 : 42;
      ctx.font = `400 ${arabicFont}px "Amiri Quran", Amiri, serif`;
      const arabicLines = wrapText(ctx, options.arabicLine, width - boxPadX * 2 - 60);
      const shownLines = arabicLines.slice(0, isStory ? 6 : 4);
      const boxHeight = shownLines.length * (isStory ? 96 : 80) + 64;

      ctx.fillStyle = isEmerald ? 'rgba(22, 78, 59, 0.05)' : 'rgba(214, 179, 106, 0.07)';
      ctx.fillRect(boxPadX, y - 48, width - boxPadX * 2, boxHeight);
      ctx.strokeStyle = frameInner;
      ctx.lineWidth = 1;
      ctx.strokeRect(boxPadX, y - 48, width - boxPadX * 2, boxHeight);

      ctx.fillStyle = accentInk;
      let ay = y + 20;
      for (const line of shownLines) {
        ctx.fillText(line, width / 2, ay);
        ay += isStory ? 96 : 80;
      }
      y += boxHeight + 18;
    }

    // Couplets / symbols / lines
    ctx.fillStyle = primaryInk;
    ctx.font = `400 ${isStory ? 40 : 34}px Amiri, Vazirmatn, serif`;
    const maxLinesCount = isStory ? 10 : 6;
    for (const line of options.lines.slice(0, maxLinesCount)) {
      const wrapped = wrapText(ctx, line, width - 210);
      for (const sub of wrapped.slice(0, 2)) {
        ctx.fillText(sub, width / 2, y);
        y += isStory ? 66 : 54;
      }
      y += isStory ? 18 : 10;
    }

    // Divider before interpretation
    const interpYFloor = isStory ? 1230 : 845;
    y = Math.max(y + 30, interpYFloor);
    if (y > height - 410) y = height - 410;

    ctx.strokeStyle = frameOuter;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(150, y);
    ctx.lineTo(width - 150, y);
    ctx.stroke();

    // Interpretation block
    y += 66;
    ctx.fillStyle = accentInk;
    ctx.font = '600 28px Vazirmatn, sans-serif';
    ctx.fillText(isEmerald ? 'تعبیر و پیام' : 'پیام و تعبیر', width / 2, y);

    y += 54;
    ctx.fillStyle = secondaryInk;
    ctx.font = `400 ${isStory ? 28 : 26}px Vazirmatn, sans-serif`;
    const interpLines = wrapText(ctx, options.interpretation, width - 210);
    const maxInterp = isStory ? 7 : 5;
    for (const line of interpLines.slice(0, maxInterp)) {
      ctx.fillText(line, width / 2, y);
      y += isStory ? 50 : 45;
    }

    // Footer signature
    ctx.fillStyle = mutedGold;
    ctx.font = '600 24px Vazirmatn, sans-serif';
    ctx.fillText('دنیای رازها، نمادها و سرنوشت', width / 2, height - 150);

    ctx.fillStyle = primaryInk;
    ctx.font = '700 34px Amiri, Vazirmatn, serif';
    ctx.fillText('FALGIR | فالگیر', width / 2, height - 102);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/png'),
    );
    if (!blob) return false;

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `falgir-${format}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch {
    return false;
  }
}
