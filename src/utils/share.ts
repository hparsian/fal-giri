interface ShareCardOptions {
  kindLabel: string;
  reference: string;
  title: string;
  lines: string[];
  arabicLine?: string;
  interpretation: string;
  accentColor?: string;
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

export async function downloadShareCard(options: ShareCardOptions): Promise<boolean> {
  try {
    if ('fonts' in document) {
      await document.fonts.ready;
    }

    const width = 1080;
    const height = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    const accent = options.accentColor ?? '#1B3B6F';

    // Warm archival background
    ctx.fillStyle = '#FAF7F2';
    ctx.fillRect(0, 0, width, height);

    // Outer hairline frame
    ctx.strokeStyle = '#DDD4C6';
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 56, width - 112, height - 112);

    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(72, 72, width - 144, height - 144);

    // Header metadata
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#8A6522';
    ctx.font = '500 28px Vazirmatn, sans-serif';
    ctx.fillText(`${options.kindLabel}  ·  ${options.reference}`, width / 2, 165);

    // Ornament line
    ctx.strokeStyle = '#8A6522';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 110, 200);
    ctx.lineTo(width / 2 + 110, 200);
    ctx.stroke();

    let y = 290;

    // Title
    ctx.fillStyle = '#1C1917';
    ctx.font = '700 48px Amiri, Vazirmatn, serif';
    const titleLines = wrapText(ctx, options.title, width - 220);
    for (const line of titleLines.slice(0, 2)) {
      ctx.fillText(line, width / 2, y);
      y += 66;
    }

    y += 26;

    // Optional Arabic verse
    if (options.arabicLine) {
      ctx.fillStyle = accent;
      ctx.font = '400 42px "Amiri Quran", Amiri, serif';
      const arabicLines = wrapText(ctx, options.arabicLine, width - 240);
      for (const line of arabicLines.slice(0, 4)) {
        ctx.fillText(line, width / 2, y);
        y += 82;
      }
      y += 18;
    }

    // Couplets / symbols
    ctx.fillStyle = '#1C1917';
    ctx.font = '400 36px Amiri, Vazirmatn, serif';
    for (const line of options.lines.slice(0, 6)) {
      const wrapped = wrapText(ctx, line, width - 220);
      for (const sub of wrapped.slice(0, 2)) {
        ctx.fillText(sub, width / 2, y);
        y += 58;
      }
      y += 12;
    }

    // Subtle divider
    y = Math.max(y + 24, 830);
    ctx.strokeStyle = '#DDD4C6';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(150, y);
    ctx.lineTo(width - 150, y);
    ctx.stroke();

    // Interpretation box
    y += 62;
    ctx.fillStyle = accent;
    ctx.font = '600 26px Vazirmatn, sans-serif';
    ctx.fillText('تعبیر و پیام', width / 2, y);

    y += 52;
    ctx.fillStyle = '#57534E';
    ctx.font = '400 26px Vazirmatn, sans-serif';
    const interpLines = wrapText(ctx, options.interpretation, width - 220);
    for (const line of interpLines.slice(0, 6)) {
      ctx.fillText(line, width / 2, y);
      y += 46;
    }

    // Footer brand
    ctx.fillStyle = '#8A6522';
    ctx.font = '700 34px Amiri, Vazirmatn, serif';
    ctx.fillText('فالگیری', width / 2, height - 115);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/png'),
    );
    if (!blob) return false;

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fal-giri-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch {
    return false;
  }
}
