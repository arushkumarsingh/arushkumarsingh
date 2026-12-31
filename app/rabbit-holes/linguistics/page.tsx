import { RabbitHolePage } from "@/components/RabbitHolePage";
import { rabbitHoles } from "@/data/rabbit-holes";

const { title } = rabbitHoles.linguistics;

export const metadata = { title };

export default function Page() {
  return (
    <RabbitHolePage title={title}>
      <article className="max-w-prose space-y-4 text-base leading-relaxed [&_a]:text-indigo-700 [&_a]:underline [&_a]:underline-offset-4 dark:[&_a]:text-cyan-400">
        <p>I’m from an Awadhi-speaking village. I love languages and did a minor in linguistics at IIT Kanpur.</p>
        <p>I know Hindi, English, Awadhi, and Bhojpuri. I can understand Bengali, Kannada, and German.</p>
        <p>My German streak on Duolingo is over 1,000 days.</p>
        <p>I’m interested in etymology, especially how words travel between languages.</p>
        <dl className="space-y-3">
          <div>
            <dt className="font-semibold">Captain</dt>
            <dd>
              English got it through French from Latin <em lang="la">caput</em>, meaning “head”. Hindi borrowed it from English as <em>kaptaan</em> (
              <span lang="hi">कप्तान</span>). <a href="https://www.etymonline.com/word/captain">Etymonline</a>
              {" · "}
              <a href="https://www.rekhta.org/urdudictionary?keyword=%DA%A9%D9%BE%D8%AA%D8%A7%D9%86&lang=ur">Rekhta</a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Shampoo</dt>
            <dd>
              English borrowed Hindi <em>chāmpo</em> (<span lang="hi">चाँपो</span>), a command to press or knead. In English it first meant to
              massage. <a href="https://www.collinsdictionary.com/dictionary/english/shampoo">Collins</a>
            </dd>
          </div>
        </dl>
      </article>
    </RabbitHolePage>
  );
}
