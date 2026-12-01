/*
From Uiverse.io by dexter-st - https://uiverse.io/dexter-st/slippery-bird-76
MIT License, Copyright (c) dexter-st
*/

import { useId } from 'react';
import styles from './HolographicTicket.module.css';

interface HolographicTicketProps {
  title?: string;
  passType?: string;
  datePrimary?: string;
  dateOrdinal?: string;
  dateYear?: string;
  locationLine?: string;
  seatLabel?: string;
  seatValue?: string;
  className?: string;
}

export function HolographicTicket({
  title = 'TICKET',
  passType = 'Day pass',
  datePrimary = 'May 14',
  dateOrdinal = 'th',
  dateYear = ' 2026',
  locationLine = 'Venue address, State, #####',
  seatLabel = 'Seat',
  seatValue = 'E7',
  className = '',
}: HolographicTicketProps) {
  const reactId = useId();
  const filterId = `holo-ticket-bump-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div className={`${styles.ticketCard} ${className}`}>
      <div className={styles.notes} aria-hidden="true">
        ♪♪♪♪♪
      </div>
      <div className={`${styles.notes} ${styles.notesSecond}`} aria-hidden="true">
        ♪♪♪♪
      </div>
      <div className={`${styles.notes} ${styles.notesThird}`} aria-hidden="true">
        ♪♪♪♪♪
      </div>

      <div className={styles.header}>
        {title}
        <div className={styles.symbol} aria-hidden="true">
          ✁
        </div>
      </div>

      <div className={styles.body}>
        <em>{passType}</em>
        <br />
        {datePrimary}
        <sup>{dateOrdinal}</sup>
        {dateYear}
        <br />
        {locationLine}
      </div>

      <div className={styles.footer}>
        <div className={styles.number}>
          {seatLabel} <span className={styles.numberBold}>{seatValue}</span>
        </div>
        <div className={styles.barcode} aria-hidden="true" />
      </div>

      <div
        className={`${styles.bg} ${styles.holographic}`}
        style={{ filter: `url(#${filterId})` }}
      />

      <svg className={styles.filterSvg} aria-hidden="true">
        <filter id={filterId}>
          <feTurbulence
            result="noise"
            numOctaves={3}
            baseFrequency={0.7}
            type="fractalNoise"
          />
          <feSpecularLighting
            in="noise"
            result="specular"
            lightingColor="#fffffc"
            specularExponent={25}
            specularConstant={0.8}
            surfaceScale={0.15}
          >
            <fePointLight z={210} y={100} x={100} />
          </feSpecularLighting>
          <feComposite
            result="noise2"
            operator="in"
            in="specular"
            in2="SourceGraphic"
          />
          <feBlend mode="screen" in2="noise2" in="SourceGraphic" />
        </filter>
      </svg>
    </div>
  );
}
