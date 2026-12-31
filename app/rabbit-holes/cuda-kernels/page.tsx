import { RabbitHolePage } from "@/components/RabbitHolePage";
import { rabbitHoles } from "@/data/rabbit-holes";

const { title } = rabbitHoles.cudaKernels;

export const metadata = { title };

export default function Page() {
  return <RabbitHolePage title={title} />;
}
