"use client";

export default function VimeoPlayer({
  id,
}: {
  id: string;
}) {
  return (
    <div className="vimeo-wrapper">

      <iframe
        src={`https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0`}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        className="vimeo-player"
      />

    </div>
  );
}
