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
  field: 'file' | 'title' | 'description' | 'tags' | 'thumbnail' | 'captions' | 'format' | 'channel';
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
  /** Instagram caption from the package (Shorts' "### Instagram caption"). */
  instagram: { caption: string } | null;
  /** Facebook text from the package (Shorts' "### Facebook caption"). */
  facebook: { caption: string } | null;
  /** TikTok caption from the package (Shorts' "### TikTok caption"). */
  tiktok: { caption: string } | null;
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

/** A connected YouTube channel or Instagram account (no secrets; tokens never leave the server). */
export interface Account {
  id: string;
  platform: 'youtube' | 'instagram' | 'facebook' | 'tiktok';
  channelId: string;
  title: string;
  handle: string;
  avatar: string;
  email: string;
  subscribers: number | null;
  videos: number;
  /** YouTube's status.longUploadsStatus: "allowed" means videos over 15 minutes can be uploaded. */
  longUploads: 'allowed' | 'eligible' | 'disallowed' | 'unknown';
  madeForKids: boolean;
  /** Instagram: BUSINESS / MEDIA_CREATOR. */
  accountType?: string;
  status: 'ok' | 'reconnect';
  connectedAt: string;
  checkedAt: string;
}

/** What the YouTube panel sends to start an upload. Videos always go up private; publishAt schedules them. */
export interface UploadRequest {
  accountId: string;
  videoId: string; // file token of the video
  storyId: string;
  title: string;
  description: string;
  tags: string[];
  categoryId: string;
  language: string;
  madeForKids: boolean;
  syntheticMedia: boolean;
  /** ISO time; YouTube makes the video public then. Null = stays private until you change it. */
  publishAt: string | null;
  thumbnail: string | null; // file token
  captions: string | null; // file token
  playlist: string;
}

/** Instagram Reel. Instagram has no private posts: publishing makes it public, now or at publishAt. */
export interface InstagramUploadRequest {
  platform: 'instagram';
  accountId: string;
  videoId: string;
  storyId: string;
  caption: string;
  shareToFeed: boolean;
  /** Cover image (file token of a thumbnail); takes precedence over thumbOffsetMs. */
  coverToken: string | null;
  /** Cover frame, in milliseconds from the start, when no cover image is chosen. */
  thumbOffsetMs: number | null;
  /** ISO time; Publisher publishes it then (it must be running). Null = publish now. */
  publishAt: string | null;
}

/** Facebook Page video. Reels (vertical, 3–90 s) can be drafts or scheduled by Facebook itself. */
export interface FacebookUploadRequest {
  platform: 'facebook';
  accountId: string; // facebook:<page id>
  videoId: string;
  storyId: string;
  kind: 'reel' | 'video';
  title: string; // videos only
  description: string;
  thumbnailToken: string | null;
  /** draft = uploaded but not published (publish it from Facebook); schedule = Facebook publishes it at publishAt. */
  mode: 'draft' | 'publish' | 'schedule';
  publishAt: string | null;
}

/** TikTok video. "draft" sends it to the creator's TikTok inbox; "direct" posts it (private until TikTok audits the app). */
export interface TikTokUploadRequest {
  platform: 'tiktok';
  accountId: string; // tiktok:<open id>
  videoId: string;
  storyId: string;
  mode: 'draft' | 'direct';
  caption: string;
  privacy: 'SELF_ONLY' | 'MUTUAL_FOLLOW_FRIENDS' | 'FOLLOWER_OF_CREATOR' | 'PUBLIC_TO_EVERYONE';
  allowComments: boolean;
  allowDuet: boolean;
  allowStitch: boolean;
  coverMs: number | null;
  aiGenerated: boolean;
  /** Commercial content disclosure: promoting the creator's own business ("Promotional content"). */
  brandOrganic: boolean;
  /** Commercial content disclosure: paid partnership with a third-party brand ("Paid partnership"; cannot be private). */
  brandedContent: boolean;
}

/** TikTok creator_info: what the account may post right now. */
export interface TikTokCreatorInfo {
  creator_avatar_url: string;
  creator_username: string;
  creator_nickname: string;
  privacy_level_options: string[];
  comment_disabled: boolean;
  duet_disabled: boolean;
  stitch_disabled: boolean;
  max_video_post_duration_sec: number;
}

export type UploadStatus = 'scheduled' | 'queued' | 'uploading' | 'finishing' | 'processing' | 'done' | 'failed' | 'cancelled';
export type StepName = 'upload' | 'thumbnail' | 'captions' | 'playlist' | 'processing' | 'publish';
export interface UploadStep {
  name: StepName;
  state: 'pending' | 'running' | 'done' | 'failed' | 'skipped';
  detail?: string;
}

export interface UploadJob {
  id: string;
  platform: 'youtube' | 'instagram' | 'facebook' | 'tiktok';
  /** Where to see the result: YouTube Studio for YouTube, the post's permalink for Instagram. */
  link: string | null;
  accountId: string;
  channelTitle: string;
  channelAvatar: string;
  videoPath: string;
  videoName: string;
  storyName: string;
  title: string;
  publishAt: string | null;
  status: UploadStatus;
  bytesSent: number;
  totalBytes: number;
  /** Bytes per second over the last chunks while uploading. */
  speed: number;
  youtubeId: string | null;
  steps: UploadStep[];
  error: string | null;
  createdAt: string;
  updatedAt: string;
  finishedAt: string | null;
}

export interface QuotaInfo {
  /** Estimated units used today (YouTube's day runs on Pacific time). */
  used: number;
  limit: number;
  day: string;
  /** Rough cost of one upload with all extras. */
  perUpload: number;
}

export interface AuthStatus {
  youtube: { configured: boolean; redirectUri: string };
  instagram: { configured: boolean; redirectUri: string };
  facebook: { configured: boolean; redirectUri: string };
  tiktok: { configured: boolean; redirectUri: string };
}

export type ScanEvent =
  | { type: 'scan-start'; reason: string }
  | { type: 'scan-progress'; done: number; total: number }
  | { type: 'scan-done'; scannedAt: string; videos: number; ms: number }
  | { type: 'scan-error'; message: string }
  | { type: 'upload'; job: UploadJob };
