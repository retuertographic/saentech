// Content extracted from https://www.saentech.com/ (Conócenos, Saentech PRO, Catálogo, legal pages)
import { asset } from "./asset";
import type { Logo, Product } from "./data";

export const catalogSlides: string[] = [asset("/sites/saentech/slides/NIVIAN-CATALOGO.webp"), asset("/sites/saentech/slides/paraweb.webp"), asset("/sites/saentech/slides/polaroid_catalogo.webp"), asset("/sites/saentech/slides/SHOKZ-BANNER-CATALOGO.webp"), asset("/sites/saentech/slides/viewSonic.webp")];

export const catalogIntro: string[] = [
  "En el corazón del Atlántico, la innovación también tiene acento canario. Te damos la bienvenida a nuestro nuevo catálogo de productos tecnológicos, diseñado para ofrecerte lo último en soluciones digitales, equipos de alto rendimiento y dispositivos inteligentes adaptados a las necesidades de empresas, profesionales y hogares en las Islas Canarias.",
  "Como distribuidor líder en el archipiélago, nos enorgullece conectar a Canarias con las principales marcas del mundo, garantizando productos originales, servicio técnico especializado y una logística ágil adaptada a nuestro entorno insular."
];

export const CATALOG_INITIAL = 22;
export const catalogProducts: Product[] = [
  { name: "CARGADOR RED EWENT RAPIDO GaN 65W PARA SMARTPHONE, TABLET Y PORTATILES / USB-C / USB-A / EW1330", code: "CARGADOR 147", img: asset("/sites/saentech/products/EW1330-300x300.webp") },
  { name: "SET BOLIGRAFOS STAR WARS SOLDADO IMPERIAL STORMTROOPER / 2XUND. /", code: "ACCESORIO 163", img: asset("/sites/saentech/products/PENS30_002_1693313911-300x300.webp") },
  { name: "TABLET SAMSUNG GALAXY TAB A9+ PLATA / 5G-LTE NANO SIM / 11″ FHD / OCTACORE 1.8 Ghz  / 4GB / 64GB / WIFI / BLUETOOTH / CAMARAS 8 MPX Y 5 MPX / ANDROID 13 / GPS / MICROSD HASTA 1.0 TB /  SM-X216BZSAEUB", code: "EPAD 492", img: asset("/sites/saentech/products/samsung-galaxy-tab-a9-5g-lte-tdd-lte-fdd-64-gb-27-9-cm-11-4-gb-wi-fi-5-802-11ac-grafito-166721-f_1-300x300.webp") },
  { name: "SOFTWARE KASPERSKY STANDARD MOBILE ANTIVIRUS 3 DISPOSITIVOS 1 AÑO / KL1048S5CFS-MINI-ES", code: "SOFTWARE 473", img: asset("/sites/saentech/products/SOFTWARE-473-300x300.webp") },
  { name: "TONER BROTHER EXTRA CAPACIDAD AMARILLO HL-L8230CDW / L8240CDW / MFC-L8340CDW / L8390CDW / (4.000 PAG.) (TN249Y)", code: "TN249Y", img: asset("/sites/saentech/products/TN249Y-300x300.webp") },
  { name: "CINTURON ARRASTRE BROTHER NEGRO / HL-L8230CDW / L8240CDW / L3220CW / L3240CDW / DCP-L3520CDW / L3560CDW / MFC-L3760CDW / L8340CDW / L3740CDW / L8390CDW / (60.000 PAG.) (BU229CL)", code: "BU229CL", img: asset("/sites/saentech/products/57709-300x300.webp") },
  { name: "FILAMENTO 3D PLA CUERO 1.75mm 1 Kgr", code: "FILAMENTO 026", img: asset("/sites/saentech/products/180696_2-300x300.webp") },
  { name: "UPS EWENT 1300VA 720W LINE INTERACTIVA AVR / 3X SHUKO / EW3997", code: "UPS 106", img: asset("/sites/saentech/products/EW3995-image-01-1-300x300.webp") },
  { name: "SOPORTE TV INCLINABLE 23″-42″ EWENT EW1506", code: "ACCESORIO 683", img: asset("/sites/saentech/products/EW1506-300x300.webp") },
  { name: "AURICULARES C/MICROFONO TWS EARPODS SUPER MARIO AZUL / BLUETOOTH 5.0 /", code: "AURICULAR 337", img: asset("/sites/saentech/products/RS292002-300x300.webp") },
  { name: "ALTAVOZ HIDITEC URBAN ROK L NEGRO BLUETOOTH / 10W RMS / PORTATIL / AUTONOMIA HASTA 16 HORAS / IPX5 / 3600mAh / SPBL10005", code: "ALTAVOZ 193", img: asset("/sites/saentech/products/altavoz-hiditec-bt-urban-rok-l-10w-bluetooth-negro-spbl10005-55604-f_1-300x300.webp") },
  { name: "SOPORTE SMARTPHONE LEOTEC CON SEGUIMIENTO 360º BLANCO / LESOP3601W", code: "ACCESORIO 621", img: asset("/sites/saentech/products/LESOP3601W-300x300.webp") },
  { name: "TELEFONO SMARTPHONE XIAOMI REDMI NOTE 13 PRO AZUL 5G /QUALCOMM SNAPDRAGON / 8 GB / 256 GB / 6.67″ / DUAL SIM / CAMARAS 200-8-2 MPX – 16 MPX / 5100 mAh / ANDROID 13 / MIUI 14 / MAB0FFAEU", code: "TFNO 938", img: asset("/sites/saentech/products/smartphone-xiaomi-redmi-note-13-pro-5g-6-67-8gb-ram-256gb-rom-ocean-teal-164991-f_1-300x300.webp") },
  { name: "TINTA HP Nº 953XL AMARILLO OFFICEJET PRO 8725 / 8715 / (1.600 PAG.) (F6U18AE)", code: "F6U18AE", img: asset("/sites/saentech/products/HP-953XLY-300x300.webp") },
  { name: "SWITCH TP-LINK TL-SG2218 GESTIONABLE / L2- L2+ / 16 X  GIGA / 2 X SFP /", code: "RED 570", img: asset("/sites/saentech/products/tp-link-switch-gestionado-l2-l2-gigabit-ethernet-10-100-1000-negro-112584-f_1-300x300.webp") },
  { name: "PENDRIVE 64 GB. USB 3.2 METALICO", code: "MEM AUX 124", img: asset("/sites/saentech/products/usb-3-2-kioxia-64gb-u366-metal-300x300.webp") },
  { name: "CABLE EWENT USB 3.0 TIPO C – USB A M-M 1.0 M / EW9649 – EC1042", code: "CABLE 338", img: asset("/sites/saentech/products/ew9649-485775614.webp") },
  { name: "AURICULAR EWENT GAMING  LED RGB / COMPATIBLE PC/XBOX ONE / PLAYSTATION 4 /  CON MICROFONO STEREO /  P/N: PL3321", code: "AURICULAR 225", img: asset("/sites/saentech/products/PL3321-300x300.webp") },
  { name: "FREIDORA AIRE CECOTEC CECOFRY RAIN / 5.5L / 1550W / 03300", code: "PAE 315", img: asset("/sites/saentech/products/freidora-de-aire-airfryer-cecotec-cecofry-rain-300x300.webp") },
  { name: "CABLE HDMI M-M 10.0 M. EWENT 4K EC1335", code: "CABLE 241", img: asset("/sites/saentech/products/EC1335_R0_connectors_2.webp") },
  { name: "KIT VIDEOVIGILANCIA NIVIAN WIFI / 4XCAMARA WIFI + ETHERNET / 10 CANALES / 2.4Ghz / 1 X HDD 1.0 TB  / IP66 / HDMI-VGA / NVS-KIT1030W6-4CAM-1TB", code: "VIDEOVIG 068", img: asset("/sites/saentech/products/NV-KIT1030W6-4CAM-1TB-300x300.webp") },
  { name: "MEMORIA KINGSTON BEAST FURY DDR4 3200 MHz 16 GB KF432C16BB1/16", code: "MEMORIA 249", img: asset("/sites/saentech/products/kingston-technology-fury-beast-m-dulo-de-memoria-16-gb-1-x-16-gb-ddr4-3200-mhz-106177-f_1-300x300.webp") },
  { name: "PUNTO DE ACCESO TP-LINK TL-WA1201 AC1200 / 2.4 Ghz – 5.0 Ghz / 4 ANTENAS /", code: "RED 639", img: asset("/sites/saentech/products/TL-WA1201_df27de76-6166-4879-828e-5cf46126501d_BIG-300x300.webp") },
  { name: "RELOJ SMARTWATCH SAVEFAMILY SLIM JUVENIL JUNIOR NEGRO / 4G / IPS 1,28″ TACTIL / GPS / LLAMADA / CHAT / BOTON SOS / CAMARA LATERAL HD / WATERPROOF IP6 / GPSSLIMNEGR", code: "RELOJ 145", img: asset("/sites/saentech/products/smartwatch-savefamily-slim-4g-reloj-inteligente-ni-o-videollamada-gps-llamada-chat-boton-sos-cronometro-podometro-waterproof-ip6-negro-no-incluye-sim-171479-f_1-300x300.webp") },
  { name: "TELEVISOR XIAOMI A PRO 75″ / 4K UHD / QLED / SMART TV / HDR10 / GOOGLE TV / ETHERNET / WIFI / USB / 3XHDMI / BLUETOOTH / ELA5487EU", code: "TV 329", img: asset("/sites/saentech/products/tv_xiaomi_a_pro_2025_75ela5487eu_led_ultrahd_4k-300x300.webp") },
  { name: "CABLE HDMI M-M 3.0 M. EWENT 4K EC1341", code: "CABLE 006", img: asset("/sites/saentech/products/ewent_hmi-300x300.webp") },
  { name: "MICROFONO EWENT MULTIMEDIA CON CANCELACION DE RUIDO PRO NEGRO EW3552", code: "MICROFONO 001", img: asset("/sites/saentech/products/EW3552-300x300.webp") },
  { name: "TINTA HP Nº912 XL CYAN / HP OFFICEJET 8012 / 8013 / 8014 / 8015 / 8017 / 8022 / OFFICEJET PRO 8020 / 8022 / 8023 / 8024 / 8025 / 8028 / 8035 / (3YL81A)", code: "3YL81AE", img: asset("/sites/saentech/products/HP-912XLC-300x300.webp") },
  { name: "CAMARA INSTANTANEA POLAROID GO GEN. 2 WHITE / 105mmX84mmX62mm / *NO INCLUYE PAPEL / 009097", code: "CAMARA 283", img: asset("/sites/saentech/products/09097-300x300.webp") },
  { name: "MONITOR ACER 238 MNTRB248Y 24″ / FHD / 4 ms / MULTIMEDIA / WEBCAM / HDMI – DP / AJUSTE EN ALTURA / P/N: UM.QB8EE.001", code: "MONITOR 540", img: asset("/sites/saentech/products/UM.QB8EE-300x300.webp") },
  { name: "RATON HIDITEC GAMING USB  / NEGRO / GMO010003", code: "RATON 230", img: asset("/sites/saentech/products/raton-hiditec-gaming-negro-gmo010003-36838-f_1-300x300.webp") },
  { name: "MULTIFUNCION BROTHER DCP-J1200WE / IMPRESORA-COPIA-ESCANEA / A4 /  16-9 ppm MONO-COLOR / 150 HOJAS /  WiFi / USB 2.0 /", code: "MULTIFUNCION 407", img: asset("/sites/saentech/products/DCPJ1200W_left-300x300.webp") },
  { name: "UPS SALICRU SPS ONE 1100VA / 600W + CONEXION USB / 662AF000004", code: "UPS 040", img: asset("/sites/saentech/products/UPS-SALICRU-1100-300x300.webp") },
  { name: "TONER BROTHER CYAN HL-L8260CDW / HL-L8360CDW / DCP-L8410CDW / MFC-L8690CDW / MFC-L8900CDW / (4.000 PAG.) (TN423C)", code: "TN423C", img: asset("/sites/saentech/products/TN423C-300x300.webp") },
  { name: "IMPRESORA BROTHER ETIQUETAS QL-700 62mm CON CORTE AUTOMATICO / 68 ETIQUETAS pm", code: "IMPRESORA 071", img: asset("/sites/saentech/products/QL-700.webp") },
  { name: "CARGADOR EWENT UNIVERSAL TIPO-C 65W AUTOMATICO USB-A ADICIONAL / EW3978", code: "CARGADOR 143", img: asset("/sites/saentech/products/EW3978-image-01-300x300.webp") },
  { name: "MEDIA PLAYER STREAMER EMINENT 4K / WIFI / FULL HD / CARD READER / KODI / OPENELEC / EM7680", code: "DIVX 043", img: asset("/sites/saentech/products/EM7680-300x300.webp") },
  { name: "GRAFICA MSI RTX 3050 VENTUS 2X XS 8 GB OC / DP – HDMI – DVI-D / 912-V809-4287", code: "GRAFICA 297", img: asset("/sites/saentech/products/vga-msi-rtx-3050-ventus-2x-xs-8gb-oc-300x300.webp") },
  { name: "AURICULAR C/MICROFONO PHILIPS SERIE 4000 AZUL / BLUETOOTH / TAH4205BL/00", code: "AURICULAR 005", img: asset("/sites/saentech/products/TAH4205BL-300x300.webp") },
  { name: "ALTAVOCES LOGITECH 2.1 Z213 14W / P/N: 980-000942", code: "ALTAVOZ 070", img: asset("/sites/saentech/products/ALTAVOCES-LOGITECH-Z213-300x300.webp") },
  { name: "AURICULARES DEPORTIVOS SHOKZ OPENMOVE BLUE / CONDUCCION OSEA / C/MICROFONO / 6 HORAS AUTONOMIA / IP55 / BLUETOOTH 5.0 / S661BL", code: "AURICULAR 281", img: asset("/sites/saentech/products/OPENMOVEF-300x300.webp") },
  { name: "TONER PANTUM NEGRO P3000/P3500DW/ (10.000 PAG.) (PA-310X)", code: "PA-310X", img: asset("/sites/saentech/products/193071_1-300x300.webp") },
  { name: "SECADOR DE PELO XIAOMI MI HAIR DRYER H101 1600W / BHR7475EU", code: "PAE 331", img: asset("/sites/saentech/products/227907_2-300x300.webp") },
  { name: "CABLE ADAPTADOR USB A SERIE EWENT EW1116", code: "CABLE 156", img: asset("/sites/saentech/products/CABLE-USB-SERIE-EWENT-300x300.webp") },
];

export const brandGrid: Logo[] = [
  { src: asset("/sites/saentech/logos/TCL-BL-1024x410.webp"), alt: "TCL-BL" },
  { src: asset("/sites/saentech/logos/logotipo-TP-LINK-1024x410.webp"), alt: "logotipo-TP-LINK" },
  { src: asset("/sites/saentech/logos/logotipos-partnersMesa-de-trabajo-1-copia-15-1024x410.webp"), alt: "logotipos-partnersMesa-de-trabajo-1-copia-15" },
  { src: asset("/sites/saentech/logos/logotipo-fellowes-1024x410.webp"), alt: "logotipo-fellowes" },
  { src: asset("/sites/saentech/logos/ACER-BLANCO-1024x410.webp"), alt: "ACER-BLANCO" },
  { src: asset("/sites/saentech/logos/adata-blanco-1024x410.webp"), alt: "adata-blanco" },
  { src: asset("/sites/saentech/logos/asus-blanco-1024x410.webp"), alt: "asus-blanco" },
  { src: asset("/sites/saentech/logos/logitech-blanco-1024x410.webp"), alt: "logitech-blanco" },
  { src: asset("/sites/saentech/logos/logotipo-xiaomi-1024x410.webp"), alt: "logotipo-xiaomi" },
  { src: asset("/sites/saentech/logos/APPLE-BLANCO-1024x410.webp"), alt: "APPLE-BLANCO" },
  { src: asset("/sites/saentech/logos/HP-BLANCO-1024x410.webp"), alt: "HP-BLANCO" },
  { src: asset("/sites/saentech/logos/SEAGATE-BLANCO-1024x410.webp"), alt: "SEAGATE-BLANCO" },
  { src: asset("/sites/saentech/logos/CECOTEC-1-1024x410.webp"), alt: "CECOTEC-1" },
  { src: asset("/sites/saentech/logos/MICROSOFT-BLANCO-1024x410.webp"), alt: "MICROSOFT-BLANCO" },
  { src: asset("/sites/saentech/logos/obsbot-w-1024x410.webp"), alt: "OBSBOT" },
  { src: asset("/sites/saentech/logos/SEYPOS-BLANCO-1024x410.webp"), alt: "SEYPOS-BLANCO" },
  { src: asset("/sites/saentech/logos/LOGOTIPONIVIAN-1024x409.webp"), alt: "LOGOTIPONIVIAN" },
  { src: asset("/sites/saentech/logos/logotipo-intel-1024x410.webp"), alt: "logotipo-intel" },
  { src: asset("/sites/saentech/logos/logotipo-lenovo-1024x410.webp"), alt: "logotipo-lenovo" },
  { src: asset("/sites/saentech/logos/logotipo-samsung-1024x410.webp"), alt: "logotipo-samsung" },
  { src: asset("/sites/saentech/logos/logo-toshiba-1024x410.webp"), alt: "logo-toshiba" },
  { src: asset("/sites/saentech/logos/logo-viewsonic-1024x410.webp"), alt: "logo-viewsonic" },
  { src: asset("/sites/saentech/logos/logotipo-brother-1024x410.webp"), alt: "logotipo-brother" },
  { src: asset("/sites/saentech/logos/logotipo-cabling-1024x410.webp"), alt: "logotipo-cabling" },
  { src: asset("/sites/saentech/logos/LOGOADOBE-1024x410.webp"), alt: "LOGOADOBE" },
  { src: asset("/sites/saentech/logos/logo-gigaset-1024x410.webp"), alt: "logo-gigaset" },
  { src: asset("/sites/saentech/logos/logo-p-poly-1024x410.webp"), alt: "logo-p-poly" },
  { src: asset("/sites/saentech/logos/logo-msi-1024x410.webp"), alt: "logo-msi" },
  { src: asset("/sites/saentech/logos/logo-kingston-1024x410.webp"), alt: "logo-kingston" },
  { src: asset("/sites/saentech/logos/logo-crucial-1024x410.webp"), alt: "logo-crucial" },
  { src: asset("/sites/saentech/logos/logo-POLAROID-1024x410.webp"), alt: "logo-POLAROID" },
  { src: asset("/sites/saentech/logos/logo-salicru-1024x410.webp"), alt: "logo-salicru" },
  { src: asset("/sites/saentech/logos/LOGObluebee-1024x410.webp"), alt: "LOGObluebee" },
  { src: asset("/sites/saentech/logos/LOGOd-link-1024x410.webp"), alt: "LOGOd-link" },
  { src: asset("/sites/saentech/logos/LOGOMICROTOUCH-1024x410.webp"), alt: "LOGOMICROTOUCH" },
  { src: asset("/sites/saentech/logos/LOGOMOTOROLA-1024x410.webp"), alt: "LOGOMOTOROLA" },
  { src: asset("/sites/saentech/logos/LOGOQNAP-1024x410.webp"), alt: "LOGOQNAP" },
  { src: asset("/sites/saentech/logos/LOGOsamsung-copia-1024x410.webp"), alt: "LOGOsamsung-copia" },
  { src: asset("/sites/saentech/logos/LOGOWESTERN-1024x410.webp"), alt: "LOGOWESTERN" },
  { src: asset("/sites/saentech/logos/LOGOsave-family-1024x410.webp"), alt: "LOGOsave-family" },
];

export type TeamMember = { name: string; role: string; img: string; email: string };
export const team: TeamMember[] = [
  { name: "Juan Luis Sánchez", role: "Gerencia / Dpto. de Compras", img: asset("/sites/saentech/team/equipo-saentechMesa-de-trabajo-2-copia.webp"), email: "juanluis@saentech.es" },
  { name: "Jose Manuel Encinoso", role: "Gerencia / Dpto. Admin", img: asset("/sites/saentech/team/equipo-saentechJose-Encinoso.webp"), email: "jose@saentech.com" },
  { name: "Martín Ruiz", role: "Director Dpto Comercial", img: asset("/sites/saentech/team/equipo-saentechMartin.webp"), email: "martin@saentech.com" },
  { name: "Jesus Manuel Sieira", role: "Director Dpto. Técnico", img: asset("/sites/saentech/team/equipo-saentechJesus.webp"), email: "jesus@saentech.com" },
  { name: "Jorge Ravelo", role: "Dpto. Comercial", img: asset("/sites/saentech/team/JORGE-RAVELOJorge-Ravelo-copia-2.webp"), email: "distribución@saentech.com" },
  { name: "Juan Tee Wu", role: "Dpto. Técnico / SAT", img: asset("/sites/saentech/team/equipo-saentechJuan-Tee.webp"), email: "sat@saentech.es" },
  { name: "Alexis Cruz", role: "Dpto. Comercial", img: asset("/sites/saentech/team/equipo-saentechAlexis.webp"), email: "alexis@saentech.com" },
  { name: "Daniel Ruiz", role: "Dpto. Técnico / SAT", img: asset("/sites/saentech/team/equipo-saentechAlexis_1.webp"), email: "satempresas@saentech.com" },
  { name: "Álvaro Cabrera", role: "Dpto. Logística / SAT", img: asset("/sites/saentech/team/equipo-saentechAlvaro.webp"), email: "logistica@saentech.com" },
  { name: "Carlos Rodriguez", role: "Dpto. Comercial", img: asset("/sites/saentech/team/equipo-saentechCarlos.webp"), email: "comercial@saentech.com" },
  { name: "Luis Rago Tovar", role: "Dpto. Técnico / SAT", img: asset("/sites/saentech/team/equipo-saentechLuis.webp"), email: "empresas@saentech.es" },
  { name: "Alexia García", role: "Dpto. Admin", img: asset("/sites/saentech/team/equipo-saentechAlexia.webp"), email: "administracion@saentech.com" },
  { name: "Iván Reyes", role: "Dpto Comercial", img: asset("/sites/saentech/team/equipo-saentechIvan.webp"), email: "ivan@saentech.com" },
  { name: "Angel Gomez", role: "Director Financiero", img: asset("/sites/saentech/team/equipo-saentechFalta-nombre.webp"), email: "administracion@saentech.com" },
];

export type Service = { title: string; image: string; glyph: string; items: string[]; popupTitle: string; popupHtml: string };
export const services: Service[] = [
  {
    title: "Consulting, soporte técnico y mantenimiento",
    image: asset("/sites/saentech/img/Consulting-soporte-tecnico-y-mantenimiento-.webp"),
    glyph: "\ue986",
    items: ["Asesoramiento a pequeñas y grandes empresas en la adaptación de sus entornos de trabajo a las nuevas tecnologías", "Soporte técnico informático presencial y remoto.", "Mantenimiento de sistemas y redes para empresas y profesionales"],
    popupTitle: "Consultoría, soporte técnico y mantenimiento",
    popupHtml: "<p>Ofrecemos servicios de <strong>consultoría tecnológica</strong>, <strong>soporte técnico especializado</strong> y <strong>mantenimiento preventivo y correctivo</strong>, diseñados para garantizar la continuidad, eficiencia y seguridad de sus sistemas.</p><p>Analizamos cada entorno con una mirada estratégica, proponiendo soluciones adaptadas a las necesidades y objetivos de su organización. Ya sea que se trate de infraestructura, redes, software o dispositivos, brindamos asistencia técnica ágil, cercana y orientada a resultados.</p><p>Nuestro compromiso no termina con la implementación: acompañamos a nuestros clientes en el día a día, resolviendo incidencias, optimizando recursos y asegurando el correcto funcionamiento de cada componente tecnológico.</p>",
  },
  {
    title: "Equipamiento, audiovisuales, TPV e instalaciones",
    image: asset("/sites/saentech/img/Equipamiento.webp"),
    glyph: "\uea5d",
    items: ["Equipos informáticos, servidores, ordenadores, portátiles, etc...", "Impresoras multifunción de pequeño, mediano y gran formato", "Instalación y montaje de sistemas y equipamiento para oficinas avanzadas"],
    popupTitle: "Equipamiento, audiovisuales, TPV e instalaciones",
    popupHtml: "<p>Ofrecemos servicios profesionales en <strong>equipamiento tecnológico</strong>, <strong>audiovisuales</strong>, <strong>sistemas TPV</strong> e <strong>instalaciones técnicas</strong>, diseñados para optimizar el funcionamiento y la experiencia en todo tipo de entornos: comerciales, corporativos o institucionales.</p><p>Integramos tecnología de calidad brindando desde la selección del equipamiento adecuado hasta la instalación y puesta en marcha de sistemas completos.</p><p>Cada proyecto se aborda con atención al detalle, garantizando fiabilidad, eficiencia y una experiencia adaptada a las necesidades reales de cada cliente.</p><p>Contamos con un equipo técnico capacitado y un enfoque centrado en la funcionalidad, la estética y el rendimiento. Porque entendemos que la tecnología no solo debe estar presente, sino estar bien implementada.</p>",
  },
  {
    title: "Redes y seguridad",
    image: asset("/sites/saentech/img/redes-y-seguridad.webp"),
    glyph: "\ue80f",
    items: ["Cableado e instalación de redes locales e inalámbricas", "Instalación de equipos para infraestructuras de red de pequeño y gran formato", "Instalaciones de sistemas de seguridad CCTV, controles de acceso, control laboral"],
    popupTitle: "Redes y seguridad",
    popupHtml: "<p>Diseñamos, implementamos y gestionamos <strong>infraestructura de redes</strong> y <strong>soluciones de seguridad informática</strong>pensadas para proteger su información y optimizar la conectividad de su organización.</p><p>Desde redes cableadas o inalámbricas hasta configuraciones avanzadas de firewall, VPN y control de accesos, ofrecemos soluciones robustas, escalables y adaptadas a cada entorno.</p><p><br />Nuestro enfoque combina tecnología de vanguardia con buenas prácticas de seguridad, para que sus sistemas trabajen de forma continua, segura y eficiente.</p>",
  },
  {
    title: "Software, programación a medida y desarrollo web",
    image: asset("/sites/saentech/img/servicio-de-sofware.webp"),
    glyph: "\uea37",
    items: ["Soluciones de Software vertical y horizontal a medida", "Programación a medida de software y aplicaciones móviles", "Desarrollo web básico y empresarial"],
    popupTitle: "Software, programación a medida y desarrollo web",
    popupHtml: "<p>Mediante nuestra red de Partners y colaboradores disponemos de <strong>software personalizado</strong> y desarrollo <strong>web </strong>para responder a las necesidades de su empresa.</p><p>Nuestra prioridad es entender su visión y convertirla en soluciones digitales sólidas, funcionales y escalables. Desde sistemas internos hasta plataformas web de alto rendimiento, cada proyecto se construye con precisión, cuidando cada detalle técnico y estético.</p><p>Trabajamos de manera cercana, con procesos claros y comunicación constante, acompañándole en el proceso para asegurar resultados que realmente aporten valor.</p>",
  },
];

export const privacyPolicy: { kind: "heading" | "body"; html: string }[] = [
  {
    "kind": "body",
    "html": "<p>En virtud de lo previsto en el Reglamento General de Protección de Datos 2016/679 UE, SAENTECH CANARIAS, S.L. con CIF: B38933719 , informa al usuario de la existencia de un fichero automatizado de datos de carácter personal denominado CLIENTES-WEB, incorporado en nuestro Registro de Actividades, con la finalidad de enviar la información solicitada por los clientes que usen este canal de comunicación, así como de los servicios y productos comercializados por SAENTECH CANARIAS, S.L.</p>"
  },
  {
    "kind": "heading",
    "html": "ENVÍO Y REGISTRO DE DATOS DE CARÁCTER PERSONAL"
  },
  {
    "kind": "body",
    "html": "<p>El envío de datos de carácter personal es obligatorio para contactar y recibir información sobre los servicios prestados por SAENTECH CANARIAS, S.L., Asimismo, el no facilitar los datos personales solicitados, o el no aceptar la presente política de protección de datos, supone la imposibilidad de suscribirse, registrarse o recibir información de dichos servicios.<br>De acuerdo a lo establecido en el Reglamento General de Protección de Datos 2016/679, le informamos que al cedernos sus datos personales a través de los formularios habilitados en nuestra página web, consiente expresamente al activar la casilla de verificación, que sean incorporados en un Registro de Actividades propiedad de SAENTECH CANARIAS, S.L., con la única finalidad de informarle acerca de su solicitud o de los servicios y productos que comercializa nuestra empresa. Los datos proporcionados se conservarán mientras se mantenga la relación comercial o durante los años necesarios para cumplir con las obligaciones legales. Los datos no se cederán a terceros, salvo en los casos en que exista una obligación legal. Usted tiene derecho a obtener confirmación sobre si en SAENTECH CANARIAS, S.L., estamos tratando sus datos personales, por tanto tiene derecho a acceder a sus datos personales, rectificar los datos inexactos o solicitar su supresión cuando los datos ya no sean necesarios, así como oponerse a su tratamiento de acuerdo a la Ley.<br>Para ejercitar sus derechos podrá dirigirse por correo electrónico a nuestro Responsable en Protección de Datos (DPD), poniendo en el asunto “Derechos RGPD”, en el correo dpd@saentech.com</p>"
  },
  {
    "kind": "heading",
    "html": "EXACTITUD Y VERACIDAD DE LOS DATOS FACILITADOS."
  },
  {
    "kind": "body",
    "html": "<p>El usuario que envía la información a SAENTECH CANARIAS, S.L., es el único responsable de la veracidad y corrección de los datos incluidos, exonerándose SAENTECH CANARIAS, S.L., de cualquier responsabilidad al respecto.<br>Los usuarios garantizan y responden, en cualquier caso, de la exactitud, vigencia y autenticidad de los datos personales facilitados, y se comprometen a mantenerlos debidamente actualizados. El usuario acepta proporcionar información completa y correcta en el formulario de registro o contacto.<br>SAENTECH CANARIAS, S.L., no responde de la veracidad de las informaciones que no sean de elaboración propia y de las que se indique otra fuente, por lo que tampoco asume responsabilidad alguna en cuanto a hipotéticos perjuicios que pudieran originarse por el uso de dicha información.<br>Se exonera a SAENTECH CANARIAS, S.L., de responsabilidad ante cualquier daño o perjuicio que pudiera sufrir el usuario como consecuencia de errores, defectos u omisiones, en la información facilitada por SAENTECH CANARIAS, S.L., siempre que proceda de fuentes ajenas a la misma.</p>"
  },
  {
    "kind": "heading",
    "html": "EJERCICIO DE DERECHOS DE ACCESO, RECTIFICACIÓN, SUPRESIÓN Y OPOSICIÓN."
  },
  {
    "kind": "body",
    "html": "<p>Podrá dirigir sus comunicaciones y ejercitar los derechos de acceso, rectificación, supresión y oposición, dirigiéndose a nuestro Responsable en Protección de Datos, a través de correo electrónico a dpd@saentech.com, junto con prueba válida en derecho, como fotocopia del D.N.I. e indicando en el asunto “PROTECCIÓN DE DATOS”.</p>"
  },
  {
    "kind": "heading",
    "html": "ACEPTACIÓN Y CONSENTIMIENTO."
  },
  {
    "kind": "body",
    "html": "<p>El usuario, al rellenar el documento de registro o contacto, declara haber sido informado de las condiciones sobre protección de datos de carácter personal, aceptando y consintiendo el tratamiento de los mismos por parte de SAENTECH CANARIAS, S.L. en la forma y para las finalidades indicadas en la presente Política de Protección de Datos Personales.</p>"
  }
];

export const cookiesPolicy: { kind: "heading" | "body"; html: string }[] = [
  {
    "kind": "body",
    "html": "<p>En esta web recopilamos y utilizamos la información según indicamos en nuestra política de privacidad. Una de las formas en las que recopilamos información es a través del uso de la tecnología llamada “cookies”.</p>"
  },
  {
    "kind": "heading",
    "html": "¿Qué es una cookie?"
  },
  {
    "kind": "body",
    "html": "<p>Una “cookie” es una pequeña cantidad de texto que se almacena en tu navegador (como Chrome de Google o Safari de Apple) cuando navegas por la mayoría de los sitios web.</p>"
  },
  {
    "kind": "heading",
    "html": "¿Qué no es una cookie?"
  },
  {
    "kind": "body",
    "html": "<p>No es un virus, ni un troyano, ni un gusano, ni spam, ni spyware, ni abre ventanas pop-up.</p>"
  },
  {
    "kind": "heading",
    "html": "¿Qué información almacena una cookie?"
  },
  {
    "kind": "body",
    "html": "<p>Las cookies no suelen almacenar información sensible sobre usted, como tarjetas de crédito o datos bancarios, fotografías o información personal, etc. Los datos que guardan son de carácter técnico, estadísticos, preferencias personales, personalización de contenidos, etc.<br>El servidor web no le asocia a usted como persona sino a su navegador web. De hecho, si usted navega habitualmente con el navegador Chrome y prueba a navegar por la misma web con el navegador Firefox, verá que la web no se da cuenta que es usted la misma persona porque en realidad está asociando la información al navegador, no a la persona.</p>"
  },
  {
    "kind": "heading",
    "html": "¿Qué tipo de cookies existen?"
  },
  {
    "kind": "body",
    "html": "<p>Cookies técnicas: Son las más elementales y permiten, entre otras cosas, saber cuándo está navegando un humano o una aplicación automatizada, cuándo navega un usuario anónimo y uno registrado, tareas básicas para el funcionamiento de cualquier web dinámica.<br>Cookies de análisis: Recogen información sobre el tipo de navegación que está realizando, las secciones que más utiliza, productos consultados, franja horaria de uso, idioma, etc.<br>Cookies publicitarias: Muestran publicidad en función de su navegación, su país de procedencia, idioma, etc.</p>"
  },
  {
    "kind": "heading",
    "html": "¿Qué son las cookies propias y las de terceros?"
  },
  {
    "kind": "body",
    "html": "<p>Las cookies propias son las generadas por la página que está visitando y las de terceros son las generadas por servicios o proveedores externos como Mailrelay, Facebook, Twitter, Google, etc.</p>"
  },
  {
    "kind": "heading",
    "html": "¿Qué cookies utiliza esta web?"
  },
  {
    "kind": "body",
    "html": "<p>Esta web utiliza cookies propias y de terceros. En este sitio web se utilizan las siguientes cookies que se detallan a continuación:</p><ul class=\"list-outside\"><li>Cookies propias: Son estrictamente necesarias, sirven para controlar tu sesión de usuario, preferencias y demás detalles del funcionamiento de la web. El sitio web no funcionará correctamente o no tendrás acceso al mismo si no permites al menos estas cookies.</li><li>Cookies de terceros: Esta web utiliza servicios de análisis, concretamente, Google Analytics para ayudar al website a analizar el uso que hacen los usuarios del sitio web y mejorar la usabilidad del mismo, pero en ningún caso se asocian a datos que pudieran llegar a identificar al usuario. Google Analytics, es un servicio analítico de web prestado por Google, Inc., El usuario puede consultar aquí el tipo de cookies utilizadas por Google.</li><li>Las cookies de redes sociales pueden almacenarse en su navegador mientras navega por www.saentech.com por ejemplo, cuando utiliza el botón de compartir contenidos de alguna red social. A continuación tienes información sobre las cookies de las redes sociales que utiliza esta web en sus propias políticas de cookies:<br>Las cookies de redes sociales pueden almacenarse en su navegador mientras navega por www.saentech.com por ejemplo, cuando utiliza el botón de compartir contenidos de alguna red social. A continuación tienes información sobre las cookies de las redes sociales que utiliza esta web en sus propias políticas de cookies:<ul><li>Cookies de Facebook, ver más información en su política de cookies</li><li>Cookies de Twitter, ver más información en su política de cookies</li><li>Cookies de Google+, ver más información en su política de cookies</li><li>Cookies de Linkedin, ver más información en su política de cookies</li><li>Cookies de Youtube, ver más información en su política de cookies</li><li>Cookies de Instagram, ver más información en su política de cookies</li></ul></li></ul>"
  },
  {
    "kind": "heading",
    "html": "¿Se pueden eliminar las cookies?"
  },
  {
    "kind": "body",
    "html": "<p>Sí, y no sólo eliminar, también bloquear, de forma general o particular para un dominio específico.<br>Para eliminar las cookies de un sitio web debe ir a la configuración de su navegador y allí podrá buscar las asociadas al dominio en cuestión y proceder a su eliminación.<br><br></p><ul><li>Configuración de cookies para Google Chrome</li><li>Configuración de cookies para Apple Safari</li><li>Configuración de cookies para Internet Explorer</li><li>Configuración de cookies para Mozilla Firefox</li><li>Configuración de cookies para Opera</li></ul>"
  }
];
