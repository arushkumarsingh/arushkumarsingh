import { RabbitHolePage } from "@/components/RabbitHolePage";
import { rabbitHoles } from "@/data/rabbit-holes";

const { title } = rabbitHoles.memes;

export const metadata = { title };

export default function Page() {
  return (
    <RabbitHolePage title={title}>
      <article className="max-w-prose space-y-4 text-base leading-relaxed [&_a]:text-indigo-700 [&_a]:underline [&_a]:underline-offset-4 dark:[&_a]:text-cyan-400">
        <p>
          My Applied CFD professor said we could do the assignment or make memes. I made the memes.{" "}
          <a href="https://lnkd.in/p/dDHyH4Jk">Prof. Rajesh Ranjan shared them on LinkedIn</a>.
        </p>
        <p>
          I also started IITK Meme Hub and grew it on <a href="https://www.instagram.com/iitkmemehub/?hl=en">Instagram</a> and{" "}
          <a href="https://www.facebook.com/iitkmemehub/">Facebook</a>.
        </p>
      </article>
    </RabbitHolePage>
  );
}
