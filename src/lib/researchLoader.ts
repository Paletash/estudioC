import fs from "fs";
import path from "path";
import {
  ModuleResearchData,
  ResearchCalloutItem,
  ResearchUnit,
  RichBlock,
  VerifiedSource,
} from "@/types/platform";

const RESEARCH_ROOT = path.join(process.cwd(), "docs", "research");

function listMarkdownFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...listMarkdownFiles(fullPath));
    } else if (
      entry.isFile() &&
      entry.name.endsWith(".md") &&
      entry.name !== "indice-investigacion.md"
    ) {
      files.push(fullPath);
    }
  }

  return files;
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.startsWith("|")) return false;
  const cells = splitTableRow(trimmed);
  return (
    cells.length > 0 &&
    cells.every((cell) => /^:?-{2,}:?$/.test(cell.replace(/\s+/g, "")))
  );
}

export function parseRichBlocks(body: string): RichBlock[] {
  const lines = body.split("\n");
  const blocks: RichBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed || trimmed === "---") {
      i++;
      continue;
    }

    // Level-3 subheading
    if (/^###\s+/.test(trimmed)) {
      blocks.push({
        type: "subheading",
        text: trimmed.replace(/^###\s+/, "").trim(),
      });
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const language = trimmed.slice(3).trim() || "text";
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== "```") {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length && lines[i].trim() === "```") {
        i++;
      }
      blocks.push({
        type: "code",
        language,
        content: codeLines.join("\n").trimEnd(),
      });
      continue;
    }

    // Markdown table
    if (
      trimmed.startsWith("|") &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = splitTableRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      blocks.push({ type: "table", headers, rows });
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({
        type: "quote",
        text: quoteLines.join(" ").trim(),
      });
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (/^[-*]\s+/.test(cur)) {
          items.push(cur.replace(/^[-*]\s+/, "").trim());
          i++;
        } else if (
          cur &&
          !/^(#{1,6}\s|```|\||>|\d+\.\s|---)/.test(cur) &&
          lines[i].startsWith("  ") &&
          items.length > 0
        ) {
          items[items.length - 1] = `${items[items.length - 1]} ${cur}`;
          i++;
        } else {
          break;
        }
      }
      blocks.push({ type: "list", ordered: false, items });
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (/^\d+\.\s+/.test(cur)) {
          items.push(cur.replace(/^\d+\.\s+/, "").trim());
          i++;
        } else if (
          cur &&
          !/^(#{1,6}\s|```|\||>|[-*]\s|---)/.test(cur) &&
          lines[i].startsWith("  ") &&
          items.length > 0
        ) {
          items[items.length - 1] = `${items[items.length - 1]} ${cur}`;
          i++;
        } else {
          break;
        }
      }
      blocks.push({ type: "list", ordered: true, items });
      continue;
    }

    // Paragraph (group consecutive non-special lines)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (
        !cur ||
        cur === "---" ||
        /^###\s+/.test(cur) ||
        cur.startsWith("```") ||
        cur.startsWith(">") ||
        /^[-*]\s+/.test(cur) ||
        /^\d+\.\s+/.test(cur) ||
        (cur.startsWith("|") &&
          i + 1 < lines.length &&
          isTableSeparator(lines[i + 1]))
      ) {
        break;
      }
      paraLines.push(cur);
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: "paragraph", text: paraLines.join(" ") });
    }
  }

  return blocks;
}

function parseCalloutList(body: string): ResearchCalloutItem[] {
  const lines = body.split("\n");
  const rawItems: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed === "---") continue;
    if (/^(?:[-*]|\d+\.)\s+/.test(trimmed)) {
      rawItems.push(trimmed.replace(/^(?:[-*]|\d+\.)\s+/, "").trim());
    } else if (rawItems.length > 0) {
      rawItems[rawItems.length - 1] = `${rawItems[rawItems.length - 1]} ${trimmed}`;
    }
  }

  return rawItems.map((item) => {
    const boldMatch = item.match(/^\*\*([^*]+)\*\*\s*(.+)$/);
    if (boldMatch) {
      return {
        title: boldMatch[1].replace(/:\s*$/, "").trim(),
        detail: boldMatch[2].trim(),
      };
    }
    const colonIdx = item.indexOf(":");
    if (colonIdx > 0 && colonIdx < 80) {
      return {
        title: item.slice(0, colonIdx).trim(),
        detail: item.slice(colonIdx + 1).trim(),
      };
    }
    return { title: "Punto clave", detail: item };
  });
}

function parseTemplateContent(body: string): string | undefined {
  const lines = body.split("\n");
  const startIdx = lines.findIndex((line) => line.trim().startsWith("```"));
  if (startIdx === -1) return undefined;

  let endIdx = -1;
  for (let i = lines.length - 1; i > startIdx; i--) {
    if (lines[i].trim() === "```") {
      endIdx = i;
      break;
    }
  }

  if (endIdx === -1 || endIdx <= startIdx) return undefined;
  const content = lines
    .slice(startIdx + 1, endIdx)
    .join("\n")
    .trim();

  return content || undefined;
}

function extractUrls(text: string): string[] {
  const matches = text.match(/https?:\/\/[^\s)>\]]+/g) ?? [];
  const cleaned = matches.map((url) => url.replace(/[.,;:'"]+$/, ""));
  return Array.from(new Set(cleaned));
}

function parseVerifiedSources(body: string): VerifiedSource[] {
  const lines = body.split("\n");
  const entries: { index: number; rawLines: string[] }[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed === "---") continue;

    const itemMatch = trimmed.match(/^(\d+)\.\s+(.+)$/);
    if (itemMatch) {
      entries.push({
        index: Number(itemMatch[1]),
        rawLines: [itemMatch[2].trim()],
      });
    } else if (entries.length > 0) {
      entries[entries.length - 1].rawLines.push(trimmed);
    }
  }

  return entries.map((entry) => {
    const supportsIdx = entry.rawLines.findIndex((l) =>
      /\*Qué respalda:\*/i.test(l)
    );

    const citationLines =
      supportsIdx === -1
        ? entry.rawLines
        : entry.rawLines.slice(0, supportsIdx);
    const supportLines =
      supportsIdx === -1 ? [] : entry.rawLines.slice(supportsIdx);

    const citation = citationLines.join(" ").replace(/\s+/g, " ").trim();
    const supports = supportLines
      .join(" ")
      .replace(/^\*Qué respalda:\*\s*/i, "")
      .replace(/\s+/g, " ")
      .trim();

    return {
      index: entry.index,
      citation,
      urls: extractUrls(citation),
      supports,
    };
  });
}

function parseResearchMarkdown(filePath: string): ModuleResearchData | null {
  const raw = fs.readFileSync(filePath, "utf8").replace(/\r\n/g, "\n");
  const slugMatch = raw.match(/\|\s*Slug en plataforma\s*\|\s*`([^`]+)`/);
  if (!slugMatch) return null;

  const slug = slugMatch[1].trim();
  const relPath = path.relative(process.cwd(), filePath).replace(/\\/g, "/");

  let educationalNotice: string | undefined;
  const noticeMatch = raw.match(
    /^>\s*\*\*Aviso educativo:\*\*\s*(.+)$/m
  );
  if (noticeMatch) {
    educationalNotice = noticeMatch[1].trim();
  }

  // Split by level-2 headings: ## ...
  const sectionRegex = /^## (.+)$/gm;
  const matches: { heading: string; start: number; bodyStart: number }[] = [];
  let m: RegExpExecArray | null;

  while ((m = sectionRegex.exec(raw)) !== null) {
    matches.push({
      heading: m[1].trim(),
      start: m.index,
      bodyStart: m.index + m[0].length,
    });
  }

  const units: ResearchUnit[] = [];
  let commonMistakes: ResearchCalloutItem[] = [];
  let exercises: ResearchCalloutItem[] = [];
  let templateContent: string | undefined;
  let sources: VerifiedSource[] = [];

  for (let i = 0; i < matches.length; i++) {
    const cur = matches[i];
    const end = i + 1 < matches.length ? matches[i + 1].start : raw.length;
    const body = raw
      .slice(cur.bodyStart, end)
      .replace(/\n---\s*$/, "")
      .trim();

    const unitMatch = cur.heading.match(/^Unidad\s+(\d+):\s*(.+)$/i);
    if (unitMatch) {
      units.push({
        number: unitMatch[1].padStart(2, "0"),
        title: unitMatch[2].trim(),
        blocks: parseRichBlocks(body),
      });
      continue;
    }

    if (cur.heading === "Errores frecuentes y mitos") {
      commonMistakes = parseCalloutList(body);
      continue;
    }

    if (cur.heading.startsWith("Ejercicios de verificación")) {
      exercises = parseCalloutList(body);
      continue;
    }

    if (cur.heading === "Plantilla lista para la web") {
      templateContent = parseTemplateContent(body);
      continue;
    }

    if (cur.heading === "Fuentes verificables") {
      sources = parseVerifiedSources(body);
    }
  }

  return {
    slug,
    sourceFile: relPath,
    educationalNotice,
    units,
    commonMistakes,
    exercises,
    templateContent,
    sources,
  };
}

let cachedResearchMap: Record<string, ModuleResearchData> | null = null;

export function getAllModuleResearch(): Record<string, ModuleResearchData> {
  if (cachedResearchMap && process.env.NODE_ENV === "production") {
    return cachedResearchMap;
  }

  const files = listMarkdownFiles(RESEARCH_ROOT);
  const map: Record<string, ModuleResearchData> = {};

  for (const file of files) {
    const parsed = parseResearchMarkdown(file);
    if (parsed) {
      map[parsed.slug] = parsed;
    }
  }

  if (process.env.NODE_ENV === "production") {
    cachedResearchMap = map;
  }
  return map;
}

export function getModuleResearchBySlug(
  slug: string
): ModuleResearchData | null {
  const all = getAllModuleResearch();
  return all[slug] ?? null;
}

export function getAllModuleSourceCounts(): Record<string, number> {
  const all = getAllModuleResearch();
  const counts: Record<string, number> = {};
  for (const [slug, data] of Object.entries(all)) {
    counts[slug] = data.sources.length;
  }
  return counts;
}
