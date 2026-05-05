import { CommandBoard } from "@/components/CommandBoard";
import { commands } from "@/data/commands";

export default function Home() {
  return <CommandBoard commands={commands} />;
}
