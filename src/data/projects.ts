import projectData from "../content/projects.json";

const baseUrl = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export type ProjectImage = {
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
  cover: ProjectImage;
  summary: string;
  description: string;
  role: string;
  images: ProjectImage[];
  video?: {
    src: string;
    title: string;
    poster?: string;
  };
};

type ProjectEntry = Omit<Project, "video"> & {
  video?: Project["video"] | null;
  videoSrc?: string | null;
  videoTitle?: string;
  videoPoster?: string | null;
};

const resolveMediaPath = (path: string) => {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) return path;
  return `${baseUrl}${path.replace(/^\/+/, "")}`;
};

const resolveImage = (image: ProjectImage): ProjectImage => ({
  ...image,
  src: resolveMediaPath(image.src),
});

export const projects: Project[] = projectData.projects
  .map(({ video, videoSrc, videoTitle, videoPoster, ...project }: ProjectEntry) => {
    const videoPath = videoSrc || video?.src;
    const posterPath = videoPoster || video?.poster;

    return {
      ...project,
      cover: resolveImage(project.cover),
      images: project.images.map(resolveImage),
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
