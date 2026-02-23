import YouTubePlayer from "./components/YouTubePlayer";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-4">
      <YouTubePlayer videoId="dQw4w9WgXcQ" />
    </div>
  );
}
