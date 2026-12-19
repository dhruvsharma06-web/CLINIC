import type { Metadata } from "next";
import { Board } from "@/components/pipeline/Board";

export const metadata: Metadata = { title: "Pipeline" };

export default function PipelinePage() {
  return <Board />;
}
