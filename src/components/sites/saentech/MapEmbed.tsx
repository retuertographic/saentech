"use client";

import { useState } from "react";
import { asset } from "./asset";
import { PinIcon } from "./icons";

const QUERY = "Los Majuelos, C. Tijarafe, 23, 38108 La Laguna, Santa Cruz de Tenerife";
const EMBED_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(QUERY)}&t=m&z=12&output=embed&iwloc=near`;
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Saen Tech Canarias, ${QUERY}`)}`;

/**
 * Google Maps loads ~500 KB of scripts, so the embed only loads when the visitor asks for it
 * (a "facade"). Until then a lightweight, on-brand placeholder shows the address.
 */
export function MapEmbed() {
  const [active, setActive] = useState(false);

  if (active) {
    return <iframe src={EMBED_SRC} title={QUERY} referrerPolicy="no-referrer-when-downgrade" />;
  }

  return (
    <div
      className="st-mapfacade"
      style={{ ["--st-map-art" as string]: `url("${asset("/sites/saentech/img/mapa-canarias-lineas.webp")}")` }}
    >
      <span className="st-mapfacade__pin" aria-hidden="true">
        <PinIcon />
      </span>
      <p className="st-mapfacade__name">Saen Tech Canarias</p>
      <p className="st-mapfacade__address">C/ Tijarafe, 23 · Polígono Industrial Los Majuelos · La Laguna, Tenerife</p>
      <div className="st-mapfacade__actions">
        <button type="button" className="st-pill" onClick={() => setActive(true)}>
          Ver mapa
        </button>
        <a className="st-mapfacade__link" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
          Abrir en Google Maps
        </a>
      </div>
    </div>
  );
}
