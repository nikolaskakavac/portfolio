const planSelection = {
  en: 'ArbexFund account plans with card and cryptocurrency payment choices',
  sr: 'ArbexFund paketi naloga sa izborom kartičnog ili kripto plaćanja',
}

const descriptions = {
  'work/aurea-hero-1440.webp': {
    en: 'AUREA Properties real estate website concept showing a villa and property search filters',
    sr: 'AUREA Properties koncept sajta za nekretnine sa vilom i filterima pretrage',
  },
  'work/arbexpc.png': planSelection,
  'work/arbex-plan.webp': planSelection,
  'work/arbexmob.png': {
    en: 'ArbexFund mobile homepage with account selection',
    sr: 'ArbexFund naslovna strana na telefonu sa izborom naloga',
  },
  'work/arbex-original-dashboard-desktop.jpg': {
    en: 'ArbexFund test account dashboard with account status and payout details form',
    sr: 'ArbexFund testni korisnički nalog sa statusom naloga i obrascem za podatke o isplati',
  },
  'work/arbex-original-dashboard-mobile.jpg': {
    en: 'ArbexFund test account dashboard and payout form on a phone',
    sr: 'ArbexFund testni korisnički nalog i obrazac za isplatu na telefonu',
  },
  'work/agentmasterclass-desktop.webp': {
    en: 'AgentMasterclass course website with training options for new and experienced real estate agents',
    sr: 'AgentMasterclass sajt za obuku početnika i iskusnih agenata za nekretnine',
  },
  'work/agentmasterclass-mobile.webp': {
    en: 'AgentMasterclass mobile homepage with two training paths',
    sr: 'AgentMasterclass naslovna strana na telefonu sa dva programa obuke',
  },
  'work/agentmasterclass-program-mobile.webp': {
    en: 'AgentMasterclass program comparison with course details and enrollment links on a phone',
    sr: 'AgentMasterclass poređenje programa obuke sa detaljima i linkovima za prijavu na telefonu',
  },
  'work/cogniva-desktop.jpg': {
    en: 'Cogniva document dashboard with uploaded files, processing status and conversations',
    sr: 'Cogniva kontrolna tabla sa otpremljenim dokumentima, statusom obrade i razgovorima',
  },
  'work/cogniva-mobile.jpg': {
    en: 'Cogniva document dashboard and recent files on a phone',
    sr: 'Cogniva kontrolna tabla i poslednji dokumenti na telefonu',
  },
  'work/cogniva-chat-desktop.jpg': {
    en: 'Cogniva AI conversation with an answer and a cited passage from a demonstration document',
    sr: 'Cogniva AI razgovor sa odgovorom i citiranim odlomkom iz demonstracionog dokumenta',
  },
  'work/cogniva-chat-mobile.jpg': {
    en: 'Cogniva AI answer and document citation on a phone',
    sr: 'Cogniva AI odgovor i citat iz dokumenta na telefonu',
  },
  'work/tournament-desktop.jpg': {
    en: 'Tournament Ticketing demonstration homepage with fictional basketball teams and event dates',
    sr: 'Tournament Ticketing demonstraciona naslovna strana sa izmišljenim košarkaškim ekipama i datumima turnira',
  },
  'work/tournament-mobile.jpg': {
    en: 'Tournament Ticketing demonstration homepage with event dates on a phone',
    sr: 'Tournament Ticketing demonstraciona naslovna strana sa datumima turnira na telefonu',
  },
  'work/tournament-admin-desktop.jpg': {
    en: 'Tournament Ticketing administration screen for scheduling matches and setting ticket prices',
    sr: 'Tournament Ticketing administracija za zakazivanje utakmica i određivanje cena ulaznica',
  },
  'work/tournament-ticket-desktop.jpg': {
    en: 'Tournament Ticketing demo booking form with buyer details and match selection',
    sr: 'Tournament Ticketing demonstracioni obrazac za rezervaciju sa podacima kupca i izborom utakmica',
  },
  'work/tournament-ticket-mobile.jpg': {
    en: 'Tournament Ticketing demo booking form on a phone',
    sr: 'Tournament Ticketing demonstracioni obrazac za rezervaciju na telefonu',
  },
}

export function projectImageAlt(path, lang, fallback) {
  return descriptions[path]?.[lang] ?? fallback
}
