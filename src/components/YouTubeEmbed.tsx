interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  isShort?: boolean;
}

export function YouTubeEmbed({ videoId, title, isShort = false }: YouTubeEmbedProps) {
  if (isShort) {
    return (
      <div className="max-w-sm mx-auto">
        <div className="relative" style={{ paddingBottom: "177.78%", height: 0, overflow: "hidden", borderRadius: "12px" }}>
          <iframe
            src={`https://www.youtube.com/embed/${videoId}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full border-0 rounded-xl"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="youtube-embed">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
