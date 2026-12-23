/* Dibujos para colorear - Sala Infantil Biblioteca Pública del Maule */
const DIBUJOS = [
  {
    id: 'gato',
    nombre: 'Gatito curioso',
    categoria: 'animales',
    emoji: '🐱',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="white"/>
  <g fill="white" stroke="#2f2f2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="400" cy="470" rx="185" ry="170"/>
    <circle cx="400" cy="290" r="150"/>
    <polygon points="270,200 230,70 360,160"/>
    <polygon points="530,200 570,70 440,160"/>
    <polygon points="285,195 262,105 355,170" fill="white"/>
    <polygon points="515,195 538,105 445,170" fill="white"/>
    <ellipse cx="350" cy="285" rx="18" ry="22" fill="white"/>
    <ellipse cx="450" cy="285" rx="18" ry="22" fill="white"/>
    <circle cx="355" cy="292" r="8" fill="#2f2f2f" stroke="none"/>
    <circle cx="455" cy="292" r="8" fill="#2f2f2f" stroke="none"/>
    <circle cx="358" cy="288" r="3" fill="white" stroke="none"/>
    <circle cx="458" cy="288" r="3" fill="white" stroke="none"/>
    <path d="M385 330 L400 345 L415 330 Z" fill="white"/>
    <path d="M400 345 L400 368"/>
    <path d="M400 368 Q380 390 360 378"/>
    <path d="M400 368 Q420 390 440 378"/>
    <line x1="260" y1="320" x2="150" y2="300"/>
    <line x1="260" y1="345" x2="145" y2="345"/>
    <line x1="260" y1="370" x2="150" y2="390"/>
    <line x1="540" y1="320" x2="650" y2="300"/>
    <line x1="540" y1="345" x2="655" y2="345"/>
    <line x1="540" y1="370" x2="650" y2="390"/>
    <ellipse cx="400" cy="500" rx="100" ry="90" fill="white"/>
    <path d="M250 610 Q200 660 150 640 Q130 700 200 720 Q280 730 320 680"/>
    <path d="M550 610 Q600 660 650 640 Q670 700 600 720 Q520 730 480 680"/>
    <path d="M585 470 Q700 430 720 520 Q730 590 660 620" fill="none"/>
    <path d="M660 620 Q640 640 660 650 Q700 630 710 580" fill="none"/>
  </g>
  <g fill="none" stroke="#2f2f2f" stroke-width="3" stroke-linecap="round">
    <path d="M120 150c20-30 40-30 60 0 20-30 40-30 60 0" />
    <circle cx="680" cy="180" r="18"/><circle cx="700" cy="160" r="10"/><circle cx="655" cy="165" r="8"/>
  </g>
</svg>`
  },
  {
    id: 'mariposa',
    nombre: 'Mariposa',
    categoria: 'animales',
    emoji: '🦋',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="white"/>
  <g fill="white" stroke="#2f2f2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="400" cy="400" rx="38" ry="170"/>
    <ellipse cx="400" cy="270" rx="28" ry="45"/>
    <circle cx="388" cy="255" r="6" fill="#2f2f2f" stroke="none"/>
    <circle cx="412" cy="255" r="6" fill="#2f2f2f" stroke="none"/>
    <path d="M390 235 Q360 170 330 150" fill="none"/>
    <circle cx="328" cy="147" r="8"/>
    <path d="M410 235 Q440 170 470 150" fill="none"/>
    <circle cx="472" cy="147" r="8"/>
    <path d="M365 300 C240 220 120 240 110 340 C100 440 220 470 365 430 Z"/>
    <path d="M435 300 C560 220 680 240 690 340 C700 440 580 470 435 430 Z"/>
    <path d="M365 440 C250 450 150 520 170 610 C190 690 300 680 370 600 Z"/>
    <path d="M435 440 C550 450 650 520 630 610 C610 690 500 680 430 600 Z"/>
    <ellipse cx="240" cy="340" rx="55" ry="60"/>
    <ellipse cx="560" cy="340" rx="55" ry="60"/>
    <ellipse cx="250" cy="560" rx="45" ry="50"/>
    <ellipse cx="550" cy="560" rx="45" ry="50"/>
    <circle cx="240" cy="340" r="20"/>
    <circle cx="560" cy="340" r="20"/>
    <circle cx="250" cy="560" r="16"/>
    <circle cx="550" cy="560" r="16"/>
  </g>
  <g fill="white" stroke="#2f2f2f" stroke-width="3">
    <circle cx="120" cy="150" r="18"/><circle cx="145" cy="140" r="18"/><circle cx="145" cy="165" r="18"/><circle cx="120" cy="165" r="18"/><circle cx="132" cy="152" r="10"/>
    <circle cx="680" cy="650" r="16"/><circle cx="702" cy="640" r="16"/><circle cx="702" cy="663" r="16"/><circle cx="680" cy="663" r="16"/><circle cx="691" cy="651" r="9"/>
  </g>
  <path d="M100 700 Q130 660 160 700 Q130 730 100 700Z" fill="white" stroke="#2f2f2f" stroke-width="3"/>
  <path d="M130 700 L130 740" fill="none" stroke="#2f2f2f" stroke-width="3"/>
</svg>`
  },
  {
    id: 'capibara',
    nombre: 'Capibara tranquilo',
    categoria: 'animales',
    emoji: '🦫',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="white"/>
  <g fill="white" stroke="#2f2f2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="400" cy="520" rx="260" ry="170"/>
    <ellipse cx="400" cy="320" rx="170" ry="150"/>
    <ellipse cx="260" cy="250" rx="38" ry="42"/>
    <ellipse cx="540" cy="250" rx="38" ry="42"/>
    <ellipse cx="265" cy="255" rx="22" ry="24"/>
    <ellipse cx="535" cy="255" rx="22" ry="24"/>
    <path d="M230 390 Q400 470 570 390 Q560 470 400 500 Q240 470 230 390 Z"/>
    <ellipse cx="340" cy="330" rx="16" ry="18" fill="white"/>
    <ellipse cx="460" cy="330" rx="16" ry="18" fill="white"/>
    <circle cx="344" cy="336" r="7" fill="#2f2f2f" stroke="none"/>
    <circle cx="464" cy="336" r="7" fill="#2f2f2f" stroke="none"/>
    <circle cx="347" cy="332" r="2.5" fill="white" stroke="none"/>
    <circle cx="467" cy="332" r="2.5" fill="white" stroke="none"/>
    <ellipse cx="400" cy="385" rx="55" ry="35"/>
    <circle cx="382" cy="382" r="7" fill="#2f2f2f" stroke="none"/>
    <circle cx="418" cy="382" r="7" fill="#2f2f2f" stroke="none"/>
    <path d="M370 420 Q400 445 430 420" fill="none"/>
    <ellipse cx="250" cy="640" rx="55" ry="45"/>
    <ellipse cx="400" cy="660" rx="60" ry="45"/>
    <ellipse cx="550" cy="640" rx="55" ry="45"/>
    <line x1="225" y1="660" x2="225" y2="685"/>
    <line x1="250" y1="665" x2="250" y2="690"/>
    <line x1="275" y1="660" x2="275" y2="685"/>
    <line x1="375" y1="680" x2="375" y2="705"/>
    <line x1="400" y1="685" x2="400" y2="710"/>
    <line x1="425" y1="680" x2="425" y2="705"/>
    <line x1="525" y1="660" x2="525" y2="685"/>
    <line x1="550" y1="665" x2="550" y2="690"/>
    <line x1="575" y1="660" x2="575" y2="685"/>
  </g>
  <g fill="white" stroke="#2f2f2f" stroke-width="4">
    <path d="M620 200 C620 160 660 140 690 165 C720 140 760 160 760 200 C760 250 690 290 690 290 C690 290 620 250 620 200 Z"/>
  </g>
  <g fill="none" stroke="#2f2f2f" stroke-width="3">
    <path d="M80 680 L720 680"/>
    <path d="M100 650 C140 620 160 640 200 620 C240 600 260 630 300 610" />
  </g>
</svg>`
  },
  {
    id: 'pez',
    nombre: 'Pez del río',
    categoria: 'animales',
    emoji: '🐟',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="white"/>
  <g fill="white" stroke="#2f2f2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M170 400 C200 260 360 200 520 260 C600 300 640 350 660 400 C640 450 600 500 520 540 C360 600 200 540 170 400 Z"/>
    <path d="M660 400 L760 300 L730 400 L760 500 Z"/>
    <path d="M420 245 L480 130 L540 270" />
    <path d="M420 555 L480 670 L540 530" />
    <path d="M300 520 L270 620 L360 560" />
    <circle cx="290" cy="365" r="40"/>
    <circle cx="300" cy="365" r="20" fill="white"/>
    <circle cx="306" cy="360" r="9" fill="#2f2f2f" stroke="none"/>
    <circle cx="310" cy="355" r="3.5" fill="white" stroke="none"/>
    <path d="M200 410 Q240 430 280 410" fill="none"/>
    <path d="M400 320 Q430 400 400 480" fill="none"/>
    <path d="M460 330 Q490 400 460 470" fill="none"/>
    <path d="M520 345 Q545 400 520 455" fill="none"/>
    <g stroke-width="3">
      <path d="M560 360 L600 340 L590 380 Z"/>
      <path d="M575 400 L620 390 L600 430 Z"/>
    </g>
  </g>
  <g fill="none" stroke="#2f2f2f" stroke-width="3">
    <path d="M60 150 Q100 130 140 150 Q180 170 220 150"/>
    <path d="M60 180 Q100 160 140 180 Q180 200 220 180"/>
    <path d="M580 650 Q620 630 660 650 Q700 670 740 650"/>
    <path d="M580 680 Q620 660 660 680 Q700 700 740 680"/>
    <circle cx="120" cy="640" r="18"/><circle cx="145" cy="665" r="12"/><circle cx="95" cy="670" r="9"/>
    <circle cx="700" cy="170" r="15"/><circle cx="720" cy="150" r="10"/><circle cx="680" cy="145" r="7"/>
  </g>
  <g fill="white" stroke="#2f2f2f" stroke-width="3">
    <path d="M90 560 C90 530 120 520 140 540 C160 520 190 530 190 560 C190 600 140 630 140 630 C140 630 90 600 90 560 Z"/>
  </g>
</svg>`
  },
  {
    id: 'copihue',
    nombre: 'Copihue',
    categoria: 'naturaleza',
    emoji: '🌺',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="white"/>
  <g fill="white" stroke="#2f2f2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M400 750 L400 350" fill="none" stroke-width="8"/>
    <path d="M400 600 Q280 560 220 620 Q280 660 400 640" />
    <path d="M400 520 Q520 470 580 530 Q520 570 400 550" />
    <path d="M400 700 Q300 690 260 740 Q340 750 400 730" />
    <path d="M260 620 L400 610" fill="none" stroke-width="2"/>
    <path d="M540 530 L400 535" fill="none" stroke-width="2"/>
    <path d="M290 735 L400 715" fill="none" stroke-width="2"/>
    <path d="M400 350 Q340 320 320 250 Q340 170 400 140 Q460 170 480 250 Q460 320 400 350 Z"/>
    <path d="M400 350 Q360 300 355 250 Q370 190 400 165 Q430 190 445 250 Q440 300 400 350 Z"/>
    <path d="M370 330 Q340 280 345 240 Q360 200 390 185" fill="none"/>
    <path d="M430 330 Q460 280 455 240 Q440 200 410 185" fill="none"/>
    <path d="M400 310 L400 190" fill="none"/>
    <ellipse cx="385" cy="250" rx="10" ry="25"/>
    <ellipse cx="415" cy="250" rx="10" ry="25"/>
    <ellipse cx="400" cy="240" rx="10" ry="28"/>
    <path d="M400 165 L400 120" fill="none" stroke-width="3"/>
    <circle cx="400" cy="115" r="8"/>
    <path d="M400 350 Q400 380 380 400 Q360 420 370 450" fill="none" stroke-width="4"/>
    <path d="M400 350 Q420 390 450 410 Q470 430 460 460" fill="none" stroke-width="4"/>
    <path d="M400 350 Q390 400 400 440 Q410 470 395 500" fill="none" stroke-width="4"/>
  </g>
  <g fill="white" stroke="#2f2f2f" stroke-width="4">
    <circle cx="150" cy="200" r="18"/><circle cx="178" cy="188" r="18"/><circle cx="178" cy="216" r="18"/><circle cx="150" cy="224" r="18"/><circle cx="125" cy="210" r="18"/><circle cx="152" cy="204" r="12"/>
    <path d="M152 224 L152 290" fill="none" stroke-width="4"/>
    <path d="M152 260 Q120 245 105 260" fill="none" stroke-width="3"/>
    <circle cx="640" cy="620" r="16"/><circle cx="665" cy="610" r="16"/><circle cx="665" cy="635" r="16"/><circle cx="640" cy="642" r="16"/><circle cx="618" cy="628" r="16"/><circle cx="642" cy="625" r="10"/>
    <path d="M642 642 L642 700" fill="none" stroke-width="4"/>
  </g>
  <g fill="none" stroke="#2f2f2f" stroke-width="3">
    <path d="M620 180 Q650 150 680 180 Q650 210 620 180 Z" fill="white"/>
    <path d="M650 180 L650 220"/>
    <path d="M700 260 Q725 235 750 260 Q725 285 700 260 Z" fill="white"/>
    <path d="M725 260 L725 295"/>
  </g>
</svg>`
  },
  {
    id: 'arbol',
    nombre: 'Árbol y sol',
    categoria: 'naturaleza',
    emoji: '🌳',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="white"/>
  <g fill="white" stroke="#2f2f2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="620" cy="160" r="70"/>
    <line x1="620" y1="60" x2="620" y2="30" stroke-width="4"/>
    <line x1="620" y1="260" x2="620" y2="290" stroke-width="4"/>
    <line x1="520" y1="160" x2="490" y2="160" stroke-width="4"/>
    <line x1="720" y1="160" x2="750" y2="160" stroke-width="4"/>
    <line x1="550" y1="90" x2="528" y2="68" stroke-width="4"/>
    <line x1="690" y1="90" x2="712" y2="68" stroke-width="4"/>
    <line x1="550" y1="230" x2="528" y2="252" stroke-width="4"/>
    <line x1="690" y1="230" x2="712" y2="252" stroke-width="4"/>
    <path d="M80 200 Q120 160 170 170 Q210 130 270 150 Q310 130 340 170 Q370 190 340 220 Q300 240 250 230 Q200 250 150 230 Q100 240 80 200 Z"/>
    <path d="M500 320 Q540 290 580 300 Q610 280 640 310 Q650 340 620 350 Q580 360 540 350 Q500 350 500 320 Z"/>
    <rect x="340" y="420" width="90" height="260" rx="10"/>
    <path d="M385 560 L320 480" fill="none" stroke-width="6"/>
    <path d="M385 500 L450 430" fill="none" stroke-width="6"/>
    <ellipse cx="385" cy="300" rx="170" ry="130"/>
    <ellipse cx="270" cy="380" rx="130" ry="100"/>
    <ellipse cx="500" cy="380" rx="130" ry="100"/>
    <ellipse cx="385" cy="420" rx="150" ry="90"/>
    <path d="M300 340 Q340 300 380 340 Q420 300 460 340" fill="none"/>
    <path d="M250 400 Q290 370 330 400" fill="none"/>
    <path d="M440 400 Q480 370 520 400" fill="none"/>
    <path d="M0 680 Q100 660 200 675 Q300 660 400 675 Q500 660 600 675 Q700 660 800 675 L800 800 L0 800 Z"/>
    <path d="M120 680 L120 620" fill="none"/><path d="M120 640 Q95 620 90 640 Q100 655 120 650" /><path d="M120 640 Q145 620 150 640 Q140 655 120 650" /><path d="M120 620 Q105 600 120 585 Q135 600 120 620" />
    <path d="M680 675 L680 630" fill="none"/><path d="M680 645 Q660 630 655 645 Q665 658 680 652" /><path d="M680 645 Q700 630 705 645 Q695 658 680 652" /><path d="M680 630 Q668 612 680 600 Q692 612 680 630" />
    <path d="M560 720 Q580 700 600 720 Q580 740 560 720 Z"/><path d="M580 720 L580 750" fill="none"/>
    <path d="M610 740 Q625 725 640 740 Q625 755 610 740 Z"/><path d="M625 740 L625 762" fill="none"/>
  </g>
</svg>`
  }
,
  {
    id: 'volcan',
    nombre: 'Volc?n del Maule',
    categoria: 'maule',
    emoji: '???',
    svg: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="white"/>
  <g fill="white" stroke="#2f2f2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M120 620 L350 180 L470 340 L580 620 Z"/>
    <path d="M350 180 L410 300 L350 330 L290 290 Z" fill="white"/>
    <path d="M470 340 L520 420 L430 430 L410 360 Z" fill="white"/>
    <path d="M500 620 L620 300 L740 620 Z"/>
    <path d="M620 300 L660 390 L620 410 L580 385 Z" fill="white"/>
    <path d="M320 200 Q300 150 320 120 Q340 90 330 60" fill="none" stroke-width="4"/>
    <path d="M350 185 Q360 140 345 110 Q330 80 350 50" fill="none" stroke-width="4"/>
    <path d="M380 200 Q400 155 385 125 Q370 95 390 65" fill="none" stroke-width="4"/>
    <circle cx="150" cy="150" r="55"/>
    <line x1="150" y1="70" x2="150" y2="45" stroke-width="4"/>
    <line x1="150" y1="230" x2="150" y2="255" stroke-width="4"/>
    <line x1="70" y1="150" x2="45" y2="150" stroke-width="4"/>
    <line x1="230" y1="150" x2="255" y2="150" stroke-width="4"/>
    <line x1="93" y1="93" x2="75" y2="75" stroke-width="4"/>
    <line x1="207" y1="93" x2="225" y2="75" stroke-width="4"/>
    <line x1="93" y1="207" x2="75" y2="225" stroke-width="4"/>
    <line x1="207" y1="207" x2="225" y2="225" stroke-width="4"/>
    <path d="M580 180 Q620 150 660 160 Q700 140 730 170 Q750 200 720 220 Q680 230 640 220 Q590 230 580 180 Z"/>
    <path d="M0 620 Q100 600 200 615 Q300 600 400 615 Q500 600 600 615 Q700 600 800 615 L800 800 L0 800 Z"/>
    <path d="M0 700 Q120 685 240 700 Q360 685 480 700 Q600 685 720 700 Q760 705 800 695 L800 800 L0 800 Z"/>
    <path d="M80 560 L80 620" fill="none" stroke-width="6"/>
    <polygon points="80,470 30,570 130,570"/>
    <polygon points="80,520 45,590 115,590"/>
    <path d="M700 540 L700 620" fill="none" stroke-width="6"/>
    <polygon points="700,450 650,550 750,550"/>
    <polygon points="700,500 660,580 740,580"/>
    <path d="M450 700 Q470 680 490 700 Q510 720 530 700" fill="none" stroke-width="3"/>
    <path d="M200 740 Q220 720 240 740 Q260 760 280 740" fill="none" stroke-width="3"/>
  </g>
</svg>
  },
  {
    id: 'nino-leyendo',
    nombre: 'A leer',
    categoria: 'lectura',
    emoji: '??',
    svg: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="white"/>
  <g fill="white" stroke="#2f2f2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="400" cy="220" r="95"/>
    <path d="M310 200 Q320 120 400 110 Q480 120 490 200 Q470 170 400 165 Q330 170 310 200 Z"/>
    <circle cx="365" cy="230" r="10" fill="#2f2f2f" stroke="none"/>
    <circle cx="435" cy="230" r="10" fill="#2f2f2f" stroke="none"/>
    <circle cx="369" cy="226" r="3.5" fill="white" stroke="none"/>
    <circle cx="439" cy="226" r="3.5" fill="white" stroke="none"/>
    <path d="M385 270 Q400 282 415 270" fill="none"/>
    <path d="M400 315 L400 430" />
    <path d="M400 350 L300 420 L260 390" />
    <path d="M400 350 L500 420 L540 390" />
    <path d="M320 430 Q400 410 480 430 L480 560 Q400 540 320 560 Z"/>
    <path d="M320 430 Q400 450 480 430" fill="none"/>
    <line x1="400" y1="440" x2="400" y2="550"/>
    <path d="M340 470 L385 470 M340 495 L385 495 M340 520 L375 520" fill="none" stroke-width="3"/>
    <path d="M415 470 L460 470 M415 495 L460 495 M415 520 L450 520" fill="none" stroke-width="3"/>
    <path d="M340 560 L340 700 L300 720" />
    <path d="M460 560 L460 700 L500 720" />
    <path d="M260 720 L340 720" />
    <path d="M460 720 L540 720" />
    <path d="M150 720 L650 720" />
    <path d="M560 180 L580 130 L600 180 L650 185 L610 215 L625 265 L580 235 L535 265 L550 215 L510 185 Z"/>
    <path d="M180 350 L195 315 L210 350 L245 353 L218 375 L228 410 L195 390 L162 410 L172 375 L145 353 Z"/>
    <circle cx="680" cy="350" r="25" fill="none"/>
    <circle cx="680" cy="350" r="10" fill="none"/>
  </g>
</svg>
  },
  {
    id: 'libros',
    nombre: 'Pila de libros',
    categoria: 'lectura',
    emoji: '??',
    svg: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="white"/>
  <g fill="white" stroke="#2f2f2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <rect x="180" y="520" width="440" height="80" rx="8"/>
    <rect x="200" y="520" width="40" height="80" rx="4"/>
    <path d="M280 545 L560 545 M280 570 L500 570" fill="none" stroke-width="3"/>
    <rect x="220" y="430" width="380" height="80" rx="8"/>
    <rect x="540" y="430" width="40" height="80" rx="4"/>
    <path d="M260 455 L480 455 M260 480 L420 480" fill="none" stroke-width="3"/>
    <rect x="200" y="340" width="360" height="80" rx="8"/>
    <rect x="220" y="340" width="40" height="80" rx="4"/>
    <path d="M300 365 L500 365 M300 390 L440 390" fill="none" stroke-width="3"/>
    <path d="M340 250 L560 300 L545 360 L325 310 Z"/>
    <path d="M340 250 L360 245 L580 295 L560 300 Z"/>
    <path d="M390 280 L510 307 M385 305 L470 325" fill="none" stroke-width="3"/>
    <path d="M150 620 L650 620 L630 660 L170 660 Z"/>
    <path d="M400 120 L420 165 L470 170 L432 205 L442 255 L400 225 L358 255 L368 205 L330 170 L380 165 Z"/>
    <path d="M620 180 L632 210 L665 213 L640 236 L647 270 L620 250 L593 270 L600 236 L575 213 L608 210 Z"/>
    <path d="M160 250 L172 280 L205 283 L180 306 L187 340 L160 320 L133 340 L140 306 L115 283 L148 280 Z"/>
    <circle cx="640" cy="420" r="30" fill="none"/>
    <line x1="662" y1="442" x2="695" y2="475" stroke-width="6"/>
    <path d="M625 415 Q640 400 655 415" fill="none" stroke-width="3"/>
    <path d="M100 700 Q140 680 180 700 Q220 720 260 700" fill="none" stroke-width="3"/>
    <path d="M540 700 Q580 680 620 700 Q660 720 700 700" fill="none" stroke-width="3"/>
  </g>
</svg>
  },
  {
    id: 'unicornio',
    nombre: 'Unicornio',
    categoria: 'fantasia',
    emoji: '??',
    svg: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="white"/>
  <g fill="white" stroke="#2f2f2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M520 520 Q600 560 640 520 Q680 480 660 430 Q640 400 600 420" />
    <ellipse cx="430" cy="500" rx="210" ry="150"/>
    <path d="M280 420 Q240 340 260 260 Q280 200 340 180 Q400 170 440 200 Q470 230 460 290" />
    <path d="M340 180 L370 70 L410 180" />
    <path d="M355 160 L372 95 L395 165" fill="none" stroke-width="2"/>
    <path d="M362 135 L378 90 L398 145" fill="none" stroke-width="2"/>
    <path d="M440 210 Q500 180 540 210 Q560 250 530 290 Q490 320 450 300" />
    <path d="M470 210 Q490 150 530 140 Q560 160 550 200" fill="none"/>
    <path d="M490 220 Q520 170 560 175 Q580 200 560 235" fill="none"/>
    <path d="M500 250 Q540 220 570 240 Q580 270 555 290" fill="none"/>
    <ellipse cx="350" cy="270" rx="16" ry="20"/>
    <circle cx="355" cy="276" r="7" fill="#2f2f2f" stroke="none"/>
    <circle cx="358" cy="272" r="3" fill="white" stroke="none"/>
    <path d="M310 315 Q330 335 355 320" fill="none"/>
    <circle cx="320" cy="320" r="4" fill="#2f2f2f" stroke="none"/>
    <circle cx="300" cy="335" r="4" fill="#2f2f2f" stroke="none"/>
    <path d="M410 320 Q430 360 420 400 Q400 380 390 340" fill="none"/>
    <path d="M300 620 L280 720 L320 720 L340 640" />
    <path d="M380 640 L370 730 L410 730 L430 645" />
    <path d="M500 640 L500 730 L540 730 L540 630" />
    <path d="M560 610 L580 720 L620 720 L600 590" />
    <path d="M270 720 Q295 740 320 720" fill="none"/>
    <path d="M360 730 Q385 750 410 730" fill="none"/>
    <path d="M490 730 Q515 750 540 730" fill="none"/>
    <path d="M570 720 Q595 740 620 720" fill="none"/>
    <path d="M255 250 Q225 270 210 310 Q200 350 220 380" fill="none"/>
    <path d="M270 235 Q235 245 215 280 Q200 320 210 360" fill="none"/>
  </g>
  <g fill="white" stroke="#2f2f2f" stroke-width="3">
    <path d="M620 150 L635 185 L675 188 L645 212 L655 250 L620 228 L585 250 L595 212 L565 188 L605 185 Z"/>
    <path d="M120 180 L132 208 L162 210 L140 230 L146 260 L120 242 L94 260 L100 230 L78 210 L108 208 Z"/>
    <path d="M700 350 L710 372 L735 374 L717 392 L722 417 L700 402 L678 417 L683 392 L665 374 L690 372 Z"/>
    <circle cx="150" cy="500" r="6" fill="#2f2f2f" stroke="none"/>
    <circle cx="700" cy="580" r="5" fill="#2f2f2f" stroke="none"/>
    <circle cx="120" cy="650" r="4" fill="#2f2f2f" stroke="none"/>
  </g>
</svg>
  },
  {
    id: 'castillo',
    nombre: 'Castillo',
    categoria: 'fantasia',
    emoji: '??',
    svg: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="white"/>
  <g fill="white" stroke="#2f2f2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <rect x="180" y="380" width="440" height="300" rx="4"/>
    <rect x="120" y="300" width="120" height="380" rx="4"/>
    <rect x="560" y="300" width="120" height="380" rx="4"/>
    <rect x="330" y="250" width="140" height="430" rx="4"/>
    <path d="M100 300 L180 200 L260 300 Z"/>
    <path d="M540 300 L620 200 L700 300 Z"/>
    <path d="M310 250 L400 130 L490 250 Z"/>
    <path d="M180 200 L180 140" fill="none"/><path d="M180 140 L210 155 L180 170" />
    <path d="M400 130 L400 70" fill="none"/><path d="M400 70 L435 88 L400 106" />
    <path d="M620 200 L620 140" fill="none"/><path d="M620 140 L650 155 L620 170" />
    <rect x="145" y="300" width="25" height="35"/><rect x="190" y="300" width="25" height="35"/>
    <rect x="585" y="300" width="25" height="35"/><rect x="630" y="300" width="25" height="35"/>
    <rect x="355" y="250" width="25" height="35"/><rect x="420" y="250" width="25" height="35"/>
    <path d="M350 680 L350 560 Q400 510 450 560 L450 680 Z"/>
    <path d="M395 560 L395 680" fill="none" stroke-width="2"/>
    <path d="M360 620 L440 620" fill="none" stroke-width="2"/>
    <rect x="150" y="420" width="55" height="80" rx="28"/>
    <rect x="595" y="420" width="55" height="80" rx="28"/>
    <line x1="177" y1="420" x2="177" y2="500" stroke-width="2"/>
    <line x1="150" y1="460" x2="205" y2="460" stroke-width="2"/>
    <line x1="622" y1="420" x2="622" y2="500" stroke-width="2"/>
    <line x1="595" y1="460" x2="650" y2="460" stroke-width="2"/>
    <circle cx="400" cy="360" r="40"/>
    <line x1="400" y1="320" x2="400" y2="400" stroke-width="2"/>
    <line x1="360" y1="360" x2="440" y2="360" stroke-width="2"/>
    <path d="M60 680 L740 680 L760 740 L40 740 Z"/>
    <path d="M90 710 L710 710" fill="none" stroke-width="2"/>
    <path d="M700 680 L700 560" fill="none" stroke-width="6"/>
    <circle cx="700" cy="500" r="50"/>
    <circle cx="720" cy="480" r="45" fill="white" stroke="none"/>
    <circle cx="720" cy="480" r="45" fill="none"/>
  </g>
  <g fill="white" stroke="#2f2f2f" stroke-width="3">
    <path d="M80 150 L90 175 L118 177 L96 196 L102 224 L80 208 L58 224 L64 196 L42 177 L70 175 Z"/>
    <circle cx="700" cy="120" r="5" fill="#2f2f2f" stroke="none"/>
    <circle cx="740" cy="160" r="4" fill="#2f2f2f" stroke="none"/>
  </g>
</svg>
  },
  {
    id: 'cohete',
    nombre: 'Cohete espacial',
    categoria: 'fantasia',
    emoji: '??',
    svg: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
  <rect width="800" height="800" fill="white"/>
  <g fill="white" stroke="#2f2f2f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M400 100 Q500 200 510 380 L510 560 L290 560 L290 380 Q300 200 400 100 Z"/>
    <circle cx="400" cy="300" r="70"/>
    <circle cx="400" cy="300" r="50"/>
    <path d="M370 285 Q400 255 430 285" fill="none" stroke-width="3"/>
    <path d="M290 420 L180 560 L290 520 Z"/>
    <path d="M510 420 L620 560 L510 520 Z"/>
    <rect x="330" y="560" width="140" height="60" rx="6"/>
    <path d="M340 620 Q360 700 400 740 Q440 700 460 620 Z"/>
    <path d="M365 620 Q380 680 400 710 Q420 680 435 620 Z"/>
    <path d="M385 620 Q395 660 400 680 Q405 660 415 620 Z"/>
    <circle cx="400" cy="450" r="20"/>
    <path d="M390 450 L398 458 L412 440" fill="none" stroke-width="3"/>
    <rect x="340" y="500" width="120" height="25" rx="6"/>
  </g>
  <g fill="white" stroke="#2f2f2f" stroke-width="3">
    <circle cx="120" cy="180" r="45"/>
    <circle cx="140" cy="165" r="40" fill="white" stroke="none"/>
    <circle cx="140" cy="165" r="40" fill="none"/>
    <path d="M680 200 L695 235 L735 238 L705 262 L715 300 L680 278 L645 300 L655 262 L625 238 L665 235 Z"/>
    <path d="M150 700 L162 728 L192 730 L170 750 L176 780 L150 762 L124 780 L130 750 L108 730 L138 728 Z"/>
    <path d="M680 620 L690 645 L718 647 L697 666 L703 694 L680 677 L657 694 L663 666 L642 647 L670 645 Z"/>
    <circle cx="700" cy="450" r="35"/>
    <ellipse cx="700" cy="450" rx="55" ry="12" fill="none"/>
    <circle cx="650" cy="100" r="6" fill="#2f2f2f" stroke="none"/>
    <circle cx="100" cy="400" r="5" fill="#2f2f2f" stroke="none"/>
    <circle cx="200" cy="120" r="4" fill="#2f2f2f" stroke="none"/>
    <circle cx="580" cy="720" r="6" fill="#2f2f2f" stroke="none"/>
  </g>
  <g fill="white" stroke="#2f2f2f" stroke-width="2">
    <circle cx="620" cy="400" r="8"/><circle cx="635" cy="415" r="5"/><circle cx="605" cy="418" r="4"/>
    <circle cx="180" cy="520" r="7"/><circle cx="195" cy="535" r="5"/>
  </g>
</svg>
  }
];
