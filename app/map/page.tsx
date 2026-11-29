import type { Metadata } from "next";
import { FogMap } from "@/components/profile/fog-map";

export const metadata: Metadata = {
  title: "迷雾地图",
  description: "一张需要一步步揭开的地图：用 28 块地认识蒋荞宇。"
};

export default function MapPage() {
  return <FogMap />;
}
