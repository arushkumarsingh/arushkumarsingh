import Image from "next/image";
import { RabbitHolePage } from "@/components/RabbitHolePage";
import { rabbitHoles } from "@/data/rabbit-holes";

const { title } = rabbitHoles.cad;
const imagePath = "/rabbit-holes/cad";

const detailPhotos = [
  {
    file: "lab-overview.jpg",
    alt: "Glass tank on a workbench with the aluminium rig behind it",
    caption: "The setup in the lab.",
  },
  {
    file: "mounting-assembly.jpg",
    alt: "Close view of the vertical mounting assembly above the water tank",
    caption: "The mount above the tank.",
  },
];

export const metadata = { title };

export default function Page() {
  return (
    <RabbitHolePage title={title}>
      <article className="max-w-[38rem] space-y-5 text-base leading-relaxed">
        <h2 className="text-xl font-semibold tracking-tight">Rotating cone rig</h2>
        <p>
          I built a water-tank rig for Prof. Sumit Tambe at IISc to study how the flow over a rotating cone becomes turbulent. I designed and built
          the tank, the support frame, the cone mount, and the mechanism that spins it.
        </p>

        <figure className="max-w-[26rem] space-y-2">
          <a href={`${imagePath}/rotating-cone-rig.jpg`} className="block">
            <Image
              src={`${imagePath}/rotating-cone-rig.jpg`}
              alt="Assembled aluminium support frame and transparent water tank for the rotating cone experiment"
              width={1500}
              height={2000}
              sizes="(max-width: 456px) calc(100vw - 2.5rem), 416px"
              className="h-auto w-full"
            />
          </a>
          <figcaption className="text-sm text-muted-foreground">The water tank and its support frame.</figcaption>
        </figure>

        <div className="grid grid-cols-2 gap-3">
          {detailPhotos.map(({ file, alt, caption }) => (
            <figure key={file} className="space-y-2">
              <a href={`${imagePath}/${file}`} className="block">
                <Image
                  src={`${imagePath}/${file}`}
                  alt={alt}
                  width={1500}
                  height={2000}
                  sizes="(max-width: 672px) calc(50vw - 1.625rem), 298px"
                  className="h-auto w-full"
                />
              </a>
              <figcaption className="text-sm text-muted-foreground">{caption}</figcaption>
            </figure>
          ))}
        </div>
      </article>
    </RabbitHolePage>
  );
}
