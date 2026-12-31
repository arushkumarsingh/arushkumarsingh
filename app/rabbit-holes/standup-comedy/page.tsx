import { RabbitHolePage } from "@/components/RabbitHolePage";
import { rabbitHoles } from "@/data/rabbit-holes";

const { title } = rabbitHoles.standupComedy;

export const metadata = { title };

export default function Page() {
  return (
    <RabbitHolePage title={title}>
      <article className="max-w-prose space-y-4 text-base leading-relaxed [&_a]:text-indigo-700 [&_a]:underline [&_a]:underline-offset-4 dark:[&_a]:text-cyan-400">
        <p>I founded the Humor House Club at IIT Kanpur.</p>
        <p>
          <a href="https://www.instagram.com/humourhouseiitk/">Instagram @humourhouseiitk</a>
          <br />
          <a href="https://www.facebook.com/humourhouseiitk/">Facebook @humourhouseiitk</a>
        </p>
        <p>DM me if you want to see my standup clips.</p>
      </article>
    </RabbitHolePage>
  );
}
