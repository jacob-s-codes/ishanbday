"use client";

import dynamic from "next/dynamic";

const LeafletMap = dynamic(() => import("./leaflet-map"), {
  ssr: false,
  loading: () => (
    <div
      className="h-dvh w-full bg-[#ecebe4]"
      aria-label="Loading Berkeley map"
    />
  ),
});

export default function BerkeleyMap() {
  return <LeafletMap />;
}
