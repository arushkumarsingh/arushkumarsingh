import Image from "next/image";
import { RabbitHolePage } from "@/components/RabbitHolePage";
import { rabbitHoles } from "@/data/rabbit-holes";

const { title } = rabbitHoles.shuttlecockAerodynamics;
const imagePath = "/rabbit-holes/shuttlecock-aerodynamics";

export const metadata = { title };

export default function Page() {
  return (
    <RabbitHolePage title={title}>
      <article className="max-w-[38rem] space-y-7 text-base leading-relaxed">
        <p>
          In my slides I compared a 115 m/s badminton smash with Shoaib Akhtar’s 44.8 m/s ball. A shuttlecock leaves the racket fast and slows down
          fast. Drag on the flared skirt turns it cork-first after a hit, and the airflow makes it spin around its axis.
        </p>

        <figure className="max-w-[26rem] space-y-2">
          <Image
            src={`${imagePath}/wind-tunnel-exterior.png`}
            alt="Exterior of IIT Kanpur’s National Wind Tunnel Facility, with its name painted on the building"
            width={640}
            height={480}
            sizes="(max-width: 456px) calc(100vw - 2.5rem), 416px"
            className="h-auto w-full"
          />
          <figcaption className="text-sm text-muted-foreground">National Wind Tunnel Facility, IIT Kanpur.</figcaption>
        </figure>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">In the wind tunnel</h2>
          <p>
            For my B.Tech project with Prof. Sanjay Mittal, I tested two nylon shuttles, the Mavis 350 and Mavis 2000, and one feather shuttle, the
            Aerosensa 50. IIT Kanpur’s National Wind Tunnel Facility could reach 80 m/s with low turbulence. I tested each shuttle both free to spin
            and held fixed.
          </p>
          <p>I used a stethoscope to measure spin speed and a six-axis force balance to measure the forces and moments on the shuttlecock.</p>
          <figure className="max-w-[26rem] space-y-2">
            <Image
              src={`${imagePath}/wind-tunnel-setup.png`}
              alt="Shuttlecock mounted on a horizontal rod in the wind tunnel"
              width={452}
              height={361}
              sizes="(max-width: 456px) calc(100vw - 2.5rem), 416px"
              className="h-auto w-full"
            />
            <figcaption className="text-sm text-muted-foreground">The test setup at IIT Kanpur.</figcaption>
          </figure>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">What spin changed</h2>
          <p>
            As the air sped up, the Mavis 2000’s skirt opened out when it spun and narrowed when held fixed. I used the measured skirt diameter to
            correct the drag and rolling-moment coefficients.
          </p>
          <figure className="space-y-2">
            <a href={`${imagePath}/skirt-deformation.png`} className="block" aria-label="Open the full-size skirt deformation photos">
              <Image
                src={`${imagePath}/skirt-deformation.png`}
                alt="Wind tunnel photos of all three shuttlecock skirts at three airspeeds, each tested fixed and spinning"
                width={1868}
                height={804}
                sizes="(max-width: 672px) calc(100vw - 2.5rem), 608px"
                className="h-auto w-full"
              />
            </a>
            <figcaption className="text-sm text-muted-foreground">The skirts at 10, 40, and 70 m/s.</figcaption>
          </figure>
          <p>
            After the correction, the Mavis 2000 still showed the biggest difference. At the high end of the tests, its drag coefficient was over 40%
            higher when spinning than when held fixed.
          </p>
          <figure className="space-y-2">
            <a href={`${imagePath}/drag-difference.png`} className="block" aria-label="Open the full-size drag comparison chart">
              <Image
                src={`${imagePath}/drag-difference.png`}
                alt="Chart showing a larger increase in corrected drag when spinning for the Mavis 2000 than for the other two shuttles"
                width={1750}
                height={1313}
                sizes="(max-width: 672px) calc(100vw - 2.5rem), 608px"
                className="h-auto w-full"
              />
            </a>
            <figcaption className="text-sm text-muted-foreground">The difference in drag coefficient between spinning and fixed runs.</figcaption>
          </figure>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">What I’d try next</h2>
          <p>
            I’d look at how air moves through a spinning skirt. Could a spinning part also add drag to a shuttlecock-shaped inflatable reentry
            vehicle?
          </p>
          <p>
            <a
              href="https://docs.google.com/presentation/d/1FPALI2NrSK_fbtTC5xyuDDAZwsTwslvZqvzKdykbhBk/edit?usp=sharing"
              className="text-indigo-700 underline underline-offset-4 dark:text-cyan-400"
            >
              Original slides
            </a>
          </p>
        </section>
      </article>
    </RabbitHolePage>
  );
}
