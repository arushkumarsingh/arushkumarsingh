import { RabbitHolePage } from "@/components/RabbitHolePage";
import { rabbitHoles } from "@/data/rabbit-holes";

const { title } = rabbitHoles.gasTurbineEngines;

export const metadata = { title };

export default function Page() {
  return (
    <RabbitHolePage title={title}>
      <article className="max-w-prose space-y-4 text-base leading-relaxed [&_a]:text-indigo-700 [&_a]:underline [&_a]:underline-offset-4 dark:[&_a]:text-cyan-400">
        <p>I worked as a founding engineer at Nabhdrishti Aerospace, where I built Python models for gas turbine performance.</p>
        <p>
          I contribute to pyCycle, an open-source library for modelling engine cycles. My fix for the missing burner area connection between design
          and off-design runs was merged. I also proposed changes for OpenMDAO 3.39 compatibility and a rotating detonation combustor model.{" "}
          <a href="https://github.com/OpenMDAO/pyCycle/pull/62">Burner fix</a> ·{" "}
          <a href="https://github.com/OpenMDAO/pyCycle/pull/102">Compatibility proposal</a> ·{" "}
          <a href="https://github.com/OpenMDAO/pyCycle/pull/121">Combustor proposal</a>
        </p>
        <p>
          I’ve also helped answer questions about compressor maps and solver convergence, and joined the discussion about the docs.{" "}
          <a href="https://github.com/OpenMDAO/pyCycle/issues/63#issuecomment-2152758571">Off-design troubleshooting</a> ·{" "}
          <a href="https://github.com/OpenMDAO/pyCycle/discussions/94">Documentation roadmap</a>
        </p>
      </article>
    </RabbitHolePage>
  );
}
