// Generated from fpvdrone.racing site data by the maintainer. Do not edit by hand.
export type Locale = "en" | "ro";
export const TEXTS = {
  "slug": "flight-time-calculator",
  "url": {
    "en": "https://fpvdrone.racing/tools/flight-time-calculator",
    "ro": "https://fpvdrone.racing/ro/tools/flight-time-calculator"
  },
  "sources": [
    {
      "label": "Tattu: LiPo runtime and depth of discharge",
      "url": "https://www.tattuworld.com/resources/what-is-a-28s-lipo-battery-for-drones.html"
    },
    {
      "label": "Rotorama LiPo manual (cell voltages)",
      "url": "https://www.rotorama.com/assets/docs/d606636e562cad741a5c4abb5aff7849/51869-1/manual-lipo-8s-en_6b0adbfb8c113.pdf"
    }
  ],
  "en": {
    "title": "Drone Flight Time Calculator",
    "intro": "Enter the battery capacity and how much of it you plan to use, then either the average current you see in your OSD or logs, or the all-up weight with a hover efficiency. The calculator returns the estimated flight time and the energy in the pack.",
    "howItWorks": [
      "Flight time in minutes = usable capacity in amp-hours ÷ average current in amps × 60. A 1500 mAh pack used to 80 % at 20 A average gives 1.2 ÷ 20 × 60 = 3.6 minutes.",
      "If you do not know the current, it can be estimated from power: hover power in watts ≈ all-up weight in grams ÷ hover efficiency in grams per watt, and current = power ÷ pack voltage.",
      "Pilots rarely use the whole pack: landing with a reserve protects the battery and leaves time for the unexpected."
    ],
    "factorsTitle": "Real flight time can differ. It depends on:",
    "factors": [
      "Flying style: punch-outs, fast forward flight and freestyle draw far more current than hovering.",
      "Wind, gusts and climbing, which add load.",
      "Temperature: cold batteries deliver less capacity and sag more.",
      "Battery age, health and real capacity, which is often below the label.",
      "All-up weight, including a camera, filters or a bigger battery.",
      "Propellers, motors and the efficiency you assume; the g/W value is only an estimate.",
      "Your landing reserve and low-voltage warnings, which end the flight before the pack is empty."
    ],
    "disclaimer": "This calculator gives an estimate for planning only. Always watch battery voltage and warnings in flight and land with a reserve. fpvdrone.racing accepts no liability for decisions or results based on these numbers."
  },
  "ro": {
    "title": "Calculator autonomie dronă",
    "intro": "Introdu capacitatea bateriei și cât din ea vrei să folosești, apoi fie curentul mediu pe care îl vezi în OSD sau în jurnale, fie greutatea totală și eficiența la staționare. Calculatorul îți arată timpul de zbor estimat și energia din acumulator.",
    "howItWorks": [
      "Timpul de zbor în minute = capacitatea utilizabilă în amperi-oră ÷ curentul mediu în amperi × 60. Un acumulator de 1500 mAh folosit 80 % la 20 A în medie dă 1,2 ÷ 20 × 60 = 3,6 minute.",
      "Dacă nu știi curentul, îl poți estima din putere: puterea la staționare în wați ≈ greutatea totală în grame ÷ eficiența în grame pe watt, iar curentul = puterea ÷ tensiunea acumulatorului.",
      "Piloții folosesc rar tot acumulatorul: aterizarea cu rezervă protejează bateria și lasă timp pentru neprevăzut."
    ],
    "factorsTitle": "Autonomia reală poate diferi. Ea depinde de:",
    "factors": [
      "Stilul de zbor: accelerările, zborul rapid înainte și freestyle-ul consumă mult mai mult decât staționarea.",
      "Vântul, rafalele și urcările, care adaugă sarcină.",
      "Temperatura: bateriile reci dau mai puțină capacitate și scad mai mult în tensiune.",
      "Vârsta, starea și capacitatea reală a bateriei, adesea sub cea de pe etichetă.",
      "Greutatea totală, inclusiv cameră, filtre sau un acumulator mai mare.",
      "Elicele, motoarele și eficiența presupusă; valoarea g/W este doar o estimare.",
      "Rezerva la aterizare și avertizările de tensiune scăzută, care încheie zborul înainte ca acumulatorul să fie gol."
    ],
    "disclaimer": "Calculatorul oferă o estimare doar pentru planificare. Urmărește întotdeauna tensiunea bateriei și avertizările în zbor și aterizează cu rezervă. fpvdrone.racing nu își asumă răspunderea pentru decizii sau rezultate bazate pe aceste cifre."
  }
} as const;
