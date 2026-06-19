export type YoutubeVideo = {
  id: string;
  url: string;
  title: string;
  category: string;
  start?: number;
};

export function youtubeThumbnail(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function youtubeEmbedUrl(video: YoutubeVideo) {
  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    modestbranding: "1",
  });
  if (video.start) {
    params.set("start", String(video.start));
  }
  return `https://www.youtube-nocookie.com/embed/${video.id}?${params}`;
}
