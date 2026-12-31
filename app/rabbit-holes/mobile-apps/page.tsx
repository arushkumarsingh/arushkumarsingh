import { RabbitHolePage } from "@/components/RabbitHolePage";
import { rabbitHoles } from "@/data/rabbit-holes";

const { title } = rabbitHoles.mobileApps;

export const metadata = { title };

export default function Page() {
  return (
    <RabbitHolePage title={title}>
      <article className="max-w-prose space-y-4 text-base leading-relaxed [&_a]:text-indigo-700 [&_a]:underline [&_a]:underline-offset-4 dark:[&_a]:text-cyan-400">
        <p>
          I co-founded <a href="https://www.buttercut.ai/">ButterCut AI</a>, a short-video editor that adds subtitles in Indian languages.{" "}
          <a href="https://play.google.com/store/apps/details?id=com.buttercutai.app&hl=en_IN">ButterCut AI on Google Play</a>.
        </p>
        <p>
          <a href="https://vidlash.si/">VidLash</a> turns a topic into a short explainer video.
        </p>
      </article>
    </RabbitHolePage>
  );
}
