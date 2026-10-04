// Reads a story's Package.md (format: publisher/PACKAGE-FORMAT.md). Headings may carry emojis and
// "(notes in brackets)"; both are ignored when matching section names.

export interface VideoProps {
  file?: string;
  thumbnail?: string;
  'made-for-kids'?: string;
  'ai-content'?: string;
  category?: string;
  language?: string;
  playlist?: string;
  captions?: string;
  recommended?: string;
}

export interface PackageShort {
  name: string;
  props: VideoProps;
  youtube: { title: string; description: string };
  instagram: { caption: string };
  tiktok: { caption: string };
  facebook: { caption: string };
}

export interface ParsedPackage {
  title: string;
  meta: Record<string, string>;
  video: VideoProps;
  titles: string[];
  recommended: number;
  description: string;
  tags: string[];
  pinnedComment: string;
  community: { images: string[]; caption: string; poll: string } | null;
  shorts: PackageShort[];
  extras: { heading: string; text: string }[];
}

const PROP_KEYS = new Set(['file', 'thumbnail', 'made-for-kids', 'ai-content', 'category', 'language', 'playlist', 'captions', 'recommended', 'images']);
const EMOJI = /[\p{Extended_Pictographic}️‍]/gu;

/** "📝 YouTube · Description (3,500 characters)" -> "youtube · description" */
export const norm = (s: string) =>
  s.replace(/\(.*?\)/g, '').replace(EMOJI, '').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

const splitHeading = (raw: string) => {
  const parts = raw.replace(/\(.*?\)/g, '').split('·').map((p) => p.trim());
  const rest = parts.slice(1).join(' ');
  return { group: norm(parts[0] || ''), name: norm(rest), rawName: rest.replace(/[`*]/g, '').replace(EMOJI, '').trim() };
};

const isFence = (l: string) => /^```/.test(l.trim());

/** Text of a block: the first ``` fence if there is one, else the lines minus "---" rules and blockquote notes. */
export const textOf = (lines: string[]) => {
  const start = lines.findIndex(isFence);
  if (start >= 0) {
    const end = lines.findIndex((l, i) => i > start && isFence(l));
    return lines.slice(start + 1, end < 0 ? undefined : end).join('\n').trim();
  }
  return lines.filter((l) => !/^\s*-{3,}\s*$/.test(l) && !/^>/.test(l)).join('\n').trim();
};

/** Leading "key: value" props, then the body, then ### subsections. */
const splitSection = (lines: string[], withProps: boolean) => {
  const props: Record<string, string> = {};
  let i = 0;
  if (withProps) {
    for (; i < lines.length; i++) {
      const l = lines[i].trim();
      if (!l) continue;
      const m = l.match(/^([a-z][a-z -]*):\s*(.*)$/i);
      if (!m || !PROP_KEYS.has(m[1].trim().toLowerCase())) break;
      props[m[1].trim().toLowerCase()] = m[2].replace(/`/g, '').trim();
    }
  }
  const body: string[] = [];
  const subs: Record<string, string[]> = {};
  let cur = body;
  let fence = false;
  for (; i < lines.length; i++) {
    const l = lines[i];
    if (isFence(l)) fence = !fence;
    if (!fence && /^### /.test(l)) {
      cur = subs[norm(l.slice(4))] = [];
      continue;
    }
    cur.push(l);
  }
  return { props, body, subs };
};

const parseTitles = (lines: string[]) => {
  const titles: string[] = [];
  let recommended = 0;
  for (const l of lines) {
    const t = l.trim();
    if (/^\|\s*\d+\s*\|/.test(t)) {
      const cells = t.split(/(?<!\\)\|/).map((c) => c.trim());
      titles.push(cells[2].replace(/\\\|/g, '|'));
      continue;
    }
    const item = t.match(/^(\d+)[.)]\s+(.+)$/);
    if (item) titles.push(item[2].trim());
    const rec = t.match(/recommended:?\**\s*(?:title\s*)?(\d)/i);
    if (rec) recommended = Number(rec[1]) - 1;
  }
  return { titles, recommended };
};

export function parsePackage(text: string): ParsedPackage {
  const lines = text.replace(/\r/g, '').split('\n');
  const pkg: ParsedPackage = { title: '', meta: {}, video: {}, titles: [], recommended: 0, description: '', tags: [], pinnedComment: '', community: null, shorts: [], extras: [] };
  const sections: { heading: string; lines: string[] }[] = [];
  let sec: (typeof sections)[number] | null = null;
  let fence = false;
  for (const line of lines) {
    if (isFence(line)) fence = !fence;
    if (!fence && !sec && /^# /.test(line) && !pkg.title) {
      pkg.title = line.slice(2).replace(EMOJI, '').replace(/^\s*package\s*[—–-]\s*/i, '').trim();
      continue;
    }
    if (!fence && /^## /.test(line)) {
      sections.push((sec = { heading: line.slice(3).trim(), lines: [] }));
      continue;
    }
    if (!sec) {
      const m = line.match(/^([a-z][\w-]*):\s*(.+)$/i);
      if (m) pkg.meta[m[1].toLowerCase()] = m[2].trim();
      continue;
    }
    sec.lines.push(line);
  }

  for (const s of sections) {
    const { group, name, rawName } = splitHeading(s.heading);
    if (group === 'youtube' && name === 'video') {
      pkg.video = splitSection(s.lines, true).props;
    } else if (group === 'youtube' && name === 'titles') {
      const { props, body } = splitSection(s.lines, true);
      Object.assign(pkg, parseTitles(body));
      if (props.recommended) pkg.recommended = Number(props.recommended) - 1;
    } else if (group === 'youtube' && name === 'description') {
      pkg.description = textOf(s.lines);
    } else if (group === 'youtube' && name === 'tags') {
      pkg.tags = textOf(s.lines).split(/[,\n]/).map((t) => t.trim()).filter(Boolean);
    } else if (group === 'youtube' && name === 'pinned comment') {
      pkg.pinnedComment = textOf(s.lines);
    } else if (group === 'youtube' && name === 'community post') {
      const { props, subs } = splitSection(s.lines, true);
      const imgText = props.images || (subs.images || []).join('\n');
      pkg.community = {
        images: [...imgText.matchAll(/([\w.-]+\.(?:png|jpe?g|webp))/gi)].map((m) => m[1]),
        caption: textOf(subs.caption || []),
        poll: textOf(Object.entries(subs).find(([k]) => k.includes('poll'))?.[1] || []),
      };
    } else if (/^short\b/.test(group)) {
      const { props, subs } = splitSection(s.lines, true);
      const sub = (k: string) => textOf(subs[k] || []);
      pkg.shorts.push({
        name: rawName,
        props,
        youtube: { title: sub('youtube title'), description: sub('youtube description') },
        instagram: { caption: sub('instagram caption') },
        tiktok: { caption: sub('tiktok caption') },
        facebook: { caption: sub('facebook caption') },
      });
    } else {
      pkg.extras.push({ heading: s.heading.replace(/^.*?\bextras\s*·\s*/i, ''), text: s.lines.join('\n').replace(/^\s*-{3,}\s*$/gm, '').trim() });
    }
  }
  pkg.recommended = Math.max(0, Math.min(pkg.recommended, pkg.titles.length - 1));
  return pkg;
}

export const yes = (v: string | undefined, fallback: boolean) => (v == null || v === '' ? fallback : /^(y|yes|true|1)$/i.test(v.trim()));
