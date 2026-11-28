import Image from "next/image";
import Link from "next/link";
import { asset } from "./asset";
import { ClockIcon, PhoneIcon, PinIcon } from "./icons";
import { SITE, contactInfo } from "./links";
import { SocialIcons } from "./shared";

export function Footer() {
  return (
    <footer className="st-footer">
      <div className="st-footer__brand">
        <Link href="/" aria-label="Saentech inicio">
          <Image src={asset("/sites/saentech/img/logotipo-vertical.png")} alt="Saentech" width={388} height={369} />
        </Link>
        <ul>
          <li>mayorista en tecnología</li>
          <li>servicio técnico oficial</li>
        </ul>
      </div>
      <div className="st-footer__info">
        <SocialIcons className="st-social--footer" />
        <ul className="st-footer__contact">
          <li>
            <PhoneIcon /> <a href="tel:922616266">{contactInfo.phone}</a>
          </li>
          <li>
            <ClockIcon /> {contactInfo.hours}
          </li>
          <li>
            <ClockIcon /> {contactInfo.summerHours}
          </li>
          <li>
            <PinIcon /> {contactInfo.address}
          </li>
        </ul>
        <ul className="st-footer__legal">
          <li>
            <a href={`${SITE}/politica-privacidad/`}>Política de privacidad</a>
          </li>
          <li>
            <a href={`${SITE}/politica-de-cookies/`}>Política de cookies</a>
          </li>
        </ul>
        <a className="st-footer__powered" href="https://www.sysprovider.es/" target="_blank" rel="noopener noreferrer">
          Powered by Sysprovider
        </a>
      </div>
    </footer>
  );
}
