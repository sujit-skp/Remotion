// Data shared by the server and the UI.

export type VideoKind = 'main' | 'short' | 'part' | 'other';
export type Orientation = 'landscape' | 'portrait' | 'square';

/** A file on disk, addressed in URLs by an opaque token (never by raw path). */
export interface FileRef {
  token: string;
  name: string;
  /** Path relative to its story folder (or source folder when it has no story). */
  rel: string;
  /** Full path, shown in the UI for "show in Explorer". */
  path: string;
  size: number;
}

export interface Probe {
  duration: number;
  width: number;
  height: number;
  fps: number;
  videoCodec: string;
  audioCodec: string | null;
  bitrate: number;
}

export type CheckLevel = 'ok' | 'warn' | 'error';
export interface Check {
  level: CheckLevel;
  field: 'file' | 'title' | 'description' | 'tags' | 'thumbnail' | 'captions' | 'format';
  text: string;
}

export interface YouTubeMeta {
  titles: string[];
  title: string;
  description: string;
  tags: string[];
  madeForKids: boolean;
  /** YouTube's "altered or synthetic content" label (status.containsSyntheticMedia). */
  syntheticMedia: boolean;
  categoryId: string;
  language: string;
  playlist: string;
  thumbnail: FileRef | null;
  thumbnails: FileRef[];
  captions: FileRef | null;
}

export interface Video {
  id: string;
  kind: VideoKind;
  file: FileRef;
  modified: number;
  probe: Probe | null;
  orientation: Orientation | null;
  /** Title from the package, or a tidy version of the file name. */
  title: string;
  hasMetadata: boolean;
  youtube: YouTubeMeta | null;
  checks: Check[];
}

export interface Story {
  id: string;
  sourceId: string;
  name: string;
  /** Folder relative to the source folder. */
  rel: string;
  dir: string;
  packageFile: FileRef | null;
  packageTitle: string;
  /** "channel:" from Package.md, e.g. "bazinga-reality". */
  channel: string;
  extras: { heading: string; text: string }[];
  /** Package problems, e.g. a Short listed in Package.md whose file is missing. */
  warnings: string[];
  videos: Video[];
}

export interface Source {
  id: string;
  name: string;
  /** Full path or path relative to the Remotion folder. */
  path: string;
  madeForKids: boolean;
  syntheticMedia: boolean;
  language: string;
}

export interface SourceStatus extends Source {
  resolved: string;
  exists: boolean;
}

export interface Library {
  scannedAt: string | null;
  scanMs: number;
  sources: SourceStatus[];
  stories: Story[];
}

export interface Settings {
  sources: Source[];
  /** Id of the library folder where "Add a video" files new stories. */
  inbox: string;
}

/** A file chosen in the Windows dialog, before it is imported. */
export interface PickedFile {
  token: string;
  path: string;
  name: string;
  size: number;
  probe?: Probe | null;
}

export interface ImportRequest {
  video: string; // picked path
  sourceId: string;
  /** New story folder (by name) or an existing story (by id). */
  story: { mode: 'new'; name: string } | { mode: 'existing'; id: string };
  kind: 'main' | 'short';
  /** Copy a Package.md from elsewhere (new stories only) instead of writing one from the fields. */
  packageFile?: string;
  meta: {
    channel: string;
    titles: string[];
    description: string;
    tags: string[];
    madeForKids: boolean;
  };
  thumbnails: string[]; // picked paths
}

export interface ImportResult {
  storyId: string;
  videoId: string;
  dir: string;
  method: 'link' | 'copy';
}

export type ScanEvent =
  | { type: 'scan-start'; reason: string }
  | { type: 'scan-progress'; done: number; total: number }
  | { type: 'scan-done'; scannedAt: string; videos: number; ms: number }
  | { type: 'scan-error'; message: string };
