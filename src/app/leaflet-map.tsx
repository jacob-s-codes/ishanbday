"use client";

import { useEffect } from "react";
import L from "leaflet";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import type { LatLngBoundsExpression } from "leaflet";

const berkeleyCenter: [number, number] = [37.8715, -122.273];
const markerPosition: [number, number] = [37.8672629, -122.2603811];
const cartoApiKey = process.env.NEXT_PUBLIC_CARTO_API_KEY ?? "";
const bayAreaBounds: LatLngBoundsExpression = [
  [36.8, -123.3],
  [38.8, -121.3],
];

function BayAreaZoomLimit() {
  const map = useMap();

  useEffect(() => {
    const updateMinimumZoom = () => {
      const minimumZoom = map.getBoundsZoom(bayAreaBounds);
      map.setMinZoom(minimumZoom);

      if (map.getZoom() < minimumZoom) {
        map.setZoom(minimumZoom);
      }
    };

    updateMinimumZoom();
    map.on("resize", updateMinimumZoom);

    return () => {
      map.off("resize", updateMinimumZoom);
    };
  }, [map]);

  return null;
}

const birthdayPin = L.icon({
  iconUrl: "/pin-removebg-preview.png",
  iconSize: [84, 56],
  iconAnchor: [42, 52],
  popupAnchor: [0, -50],
});

export default function LeafletMap() {
  return (
    <MapContainer
      center={berkeleyCenter}
      zoom={13}
      scrollWheelZoom
      maxBounds={bayAreaBounds}
      maxBoundsViscosity={1}
      zoomControl={false}
      doubleClickZoom={false}
      keyboard={false}
      className="z-20 w-full"
      style={{ height: "100dvh" }}
    >
      <BayAreaZoomLimit />
      {cartoApiKey ? (
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url={`https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=${encodeURIComponent(cartoApiKey)}`}
        />
      ) : (
        <div
          role="alert"
          className="absolute left-4 top-4 z-[1000] max-w-sm rounded-lg bg-white px-4 py-3 text-sm text-zinc-800 shadow-lg"
        >
          Map tiles unavailable. Set NEXT_PUBLIC_CARTO_API_KEY in Vercel and
          redeploy.
        </div>
      )}
      <Marker position={markerPosition} icon={birthdayPin}>
        <Popup maxWidth={1240} minWidth={0}>
          <video
            src="/halloween.mp4"
            autoPlay
            loop
            className="block rounded-md"
            style={{
              aspectRatio: "9 / 16",
              width: "auto",
              height: "min(80dvh, 1000px)",
              maxWidth: "calc(100vw - 80px)",
              objectFit: "contain",
            }}
          />
        </Popup>
      </Marker>
      <Marker position={[37.8691, -122.2596]} icon={birthdayPin}>
        <Popup maxWidth={1240} minWidth={0}>
          <video
            src="/drag.mp4"
            autoPlay
            loop
            className="block rounded-md"
            style={{
              aspectRatio: "9 / 16",
              width: "auto",
              height: "min(80dvh, 1000px)",
              maxWidth: "calc(100vw - 80px)",
              objectFit: "contain",
            }}
          />
        </Popup>
      </Marker>
      <Marker position={[37.7598, -122.4271]} icon={birthdayPin}>
        <Popup maxWidth={1240} minWidth={0}>
          <video
            src="/dolores.mp4"
            autoPlay
            loop
            className="block rounded-md"
            style={{
              aspectRatio: "9 / 16",
              width: "auto",
              height: "min(80dvh, 1000px)",
              maxWidth: "calc(100vw - 80px)",
              objectFit: "contain",
            }}
          />
        </Popup>
      </Marker>
      <Marker position={[37.872999, -122.259088]} icon={birthdayPin}>
        <Popup maxWidth={1240} minWidth={0}>
          <video
            src="/otherglade.mp4"
            autoPlay
            loop
            className="block rounded-md"
            style={{
              aspectRatio: "9 / 16",
              width: "auto",
              height: "min(80dvh, 1000px)",
              maxWidth: "calc(100vw - 80px)",
              objectFit: "contain",
            }}
          />
        </Popup>
      </Marker>
      <Marker position={[37.872269, -122.259880]} icon={birthdayPin}>
        <Popup maxWidth={1240} minWidth={0}>
          <video
            src="/glade.mp4"
            autoPlay
            loop
            className="block rounded-md"
            style={{
              aspectRatio: "9 / 16",
              width: "auto",
              height: "min(80dvh, 1000px)",
              maxWidth: "calc(100vw - 80px)",
              objectFit: "contain",
            }}
          />
        </Popup>
      </Marker>
      <Marker position={[37.882105, -122.26762]} icon={birthdayPin}>
        <Popup maxWidth={1240} minWidth={0}>
          <video
            src="/breakfast.mp4"
            autoPlay
            loop
            className="block rounded-md"
            style={{
              aspectRatio: "9 / 16",
              width: "auto",
              height: "min(80dvh, 1000px)",
              maxWidth: "calc(100vw - 80px)",
              objectFit: "contain",
            }}
          />
        </Popup>
      </Marker>
      <Marker position={[37.8718, -122.250816]} icon={birthdayPin}>
        <Popup maxWidth={1240} minWidth={0}>
          <video
            src="/game.mp4"
            autoPlay
            loop
            className="block rounded-md"
            style={{
              aspectRatio: "9 / 16",
              width: "auto",
              height: "min(80dvh, 1000px)",
              maxWidth: "calc(100vw - 80px)",
              objectFit: "contain",
            }}
          />
        </Popup>
      </Marker>
      <Marker position={[37.7822, -122.4468]} icon={birthdayPin}>
        <Popup maxWidth={1240} minWidth={0}>
          <img
            src="/target.png"
            className="block rounded-md"
            style={{
              aspectRatio: "9 / 16",
              width: "auto",
              height: "min(80dvh, 1000px)",
              maxWidth: "calc(100vw - 80px)",
              objectFit: "contain",
            }}
          />
        </Popup>
      </Marker>
      <Marker position={[37.8752, -122.2386]} icon={birthdayPin}>
        <Popup maxWidth={1240} minWidth={0}>
          <img
            src="/botanical.jpg"
            className="block rounded-md"
            style={{
              aspectRatio: "9 / 16",
              width: "auto",
              height: "min(80dvh, 1000px)",
              maxWidth: "calc(100vw - 80px)",
              objectFit: "contain",
            }}
          />
        </Popup>
      </Marker>
      <Marker position={[37.87076, -122.2608]} icon={birthdayPin}>
        <Popup maxWidth={1240} minWidth={0}>
          <img
            src="/walk.jpg"
            className="block rounded-md"
            style={{
              aspectRatio: "9 / 16",
              width: "auto",
              height: "min(80dvh, 1000px)",
              maxWidth: "calc(100vw - 80px)",
              objectFit: "contain",
            }}
          />
        </Popup>
      </Marker>
      <Marker position={[37.8676999, -122.2601111]} icon={birthdayPin}>
        <Popup maxWidth={1240} minWidth={0}>
          <video
            src="/driving.mp4"
            autoPlay
            loop
            className="block rounded-md"
            style={{
              aspectRatio: "9 / 16",
              width: "auto",
              height: "min(80dvh, 1000px)",
              maxWidth: "calc(100vw - 80px)",
              objectFit: "contain",
            }}
          />
        </Popup>
      </Marker>
    </MapContainer>
    
  );
}
