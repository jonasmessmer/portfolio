import projectData from "../content/projects.json";

const baseUrl = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export type ProjectMedia = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  order: number;
  slug: string;
  title: string;
  categories: string[];
  tags: string[];
  year: string;
  client: string;
  clientUrl?: string;
  cover: ProjectMedia;
  showCoverInDetail?: boolean;
  summary: string;
  description: string;
  role: string;
  images: ProjectMedia[];
  video?: {
    src: string;
    title: string;
    poster?: string;
  };
};

type ProjectEntry = Omit<Project, "images" | "video"> & {
  images?: ProjectMedia[] | null;
  video?: Project["video"] | null;
  videoSrc?: string | null;
  videoTitle?: string;
  videoPoster?: string | null;
};

const resolveMediaPath = (path: string) => {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) return path;
  return `${baseUrl}${path.replace(/^\/+/, "")}`;
};

const resolveMedia = (media: ProjectMedia): ProjectMedia => ({
  ...media,
  src: resolveMediaPath(media.src),
});

export const isVideoMedia = (src: string) =>
  /\.(?:mp4|mov|m4v|webm|ogv|ogg)(?:[?#].*)?$/i.test(src);

export const projects: Project[] = projectData.projects
  .map(({ video, videoSrc, videoTitle, videoPoster, images, ...project }: ProjectEntry) => {
    const videoPath = videoSrc || video?.src;
    const posterPath = videoPoster || video?.poster;

    return {
      ...project,
      cover: resolveMedia(project.cover),
      images: (images ?? []).map(resolveMedia),
      ...(videoPath && {
        video: {
          src: resolveMediaPath(videoPath),
          title: videoTitle ?? video?.title ?? "",
          ...(posterPath && {
            poster: resolveMediaPath(posterPath),
          }),
        },
      }),
    };
  })
  .sort((a, b) => a.order - b.order);
