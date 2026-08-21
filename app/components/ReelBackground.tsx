export default function ReelBackground() {
  return (
    <video
      className="reel-video"
      autoPlay
      muted
      loop
      playsInline
      src="/reel/intro.mp4"
    />
  );
}