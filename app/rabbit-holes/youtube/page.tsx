import { RabbitHolePage } from "@/components/RabbitHolePage";
import { rabbitHoles } from "@/data/rabbit-holes";

const { title } = rabbitHoles.youtube;

export const metadata = { title };

export default function Page() {
  return (
    <RabbitHolePage title={title}>
      <article className="max-w-prose space-y-4 text-base leading-relaxed [&_a]:text-indigo-700 [&_a]:underline [&_a]:underline-offset-4 dark:[&_a]:text-cyan-400">
        <p>
          Of the videos on my channel, <a href="https://www.youtube.com/watch?v=EDcapF6JyME">Woh Din</a> is the one I edited. It’s about hostel life
          at IIT Kanpur and reached 138,000 views.
        </p>
        <p>
          <a href="https://www.youtube.com/channel/UCzwIFMKtorfxQvfHZAriPog/videos">My YouTube channel</a>
        </p>
      </article>
    </RabbitHolePage>
  );
}
