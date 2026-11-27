export interface Service {
  id: string;
  icon: string;
  title: string;
  summary: string;
  points: string[];
}

export const SERVICES: Service[] = [
  {
    id: 'it-servis',
    icon: 'device-desktop',
    title: 'Počítače a IT servis',
    summary: 'Opravy, instalace, čištění a zrychlení počítačů a notebooků, nastavení tiskáren a řešení běžných problémů.',
    points: [
      'Instalace a reinstalace Windows, programů a ovladačů',
      'Odstranění virů a zrychlení pomalého počítače',
      'Výměna komponent, čištění počítače a notebooku',
      'Nastavení tiskárny a přenos dat, většinou i na dálku',
    ],
  },
  {
    id: 'site',
    icon: 'wifi',
    title: 'Sítě a konektivita',
    summary: 'Domácí i firemní Wi-Fi, routery a sítě, od vypadávajícího signálu až po VPN a oddělení sítí.',
    points: [
      'Nastavení routeru a Wi-Fi, rozšíření pokrytí',
      'Diagnostika problémů s připojením',
      'Návrh domácí a firemní sítě, VLAN',
      'VPN, vzdálený přístup a sdílení tiskáren v síti',
    ],
  },
  {
    id: 'servery-cloud',
    icon: 'server',
    title: 'Servery, NAS a cloud',
    summary: 'Domácí servery, NAS a vlastní cloud Nextcloud, aby data zůstala u vás, a správa serverů.',
    points: [
      'Instalace a nastavení NAS a domácího serveru',
      'Nextcloud jako vlastní cloudové úložiště',
      'Docker a správa Linux i Windows serverů',
      'Databáze, monitoring a migrace služeb',
    ],
  },
  {
    id: 'zabezpeceni',
    icon: 'shield',
    title: 'Zabezpečení a zálohování',
    summary: 'Ochrana zařízení a sítě, automatické zálohy a obnova dat, než dojde na nejhorší.',
    points: [
      'Automatické zálohování a obnova dat',
      'Základní zabezpečení počítače, serveru a sítě',
      'Správa uživatelských účtů a přístupových práv',
      'Aktualizace operačních systémů a služeb',
    ],
  },
  {
    id: 'domeny-emaily',
    icon: 'mail',
    title: 'Domény, e-maily a online služby',
    summary: 'Doména, DNS a firemní e-maily tak, aby pošta chodila a nekončila ve spamu.',
    points: [
      'Nastavení domény a DNS záznamů',
      'Firemní e-mailové schránky a e-mailový klient',
      'Řešení doručování e-mailů, SPF, DKIM a DMARC',
      'HTTPS a SSL certifikát, migrace e-mailů',
    ],
  },
  {
    id: 'automatizace',
    icon: 'settings',
    title: 'Automatizace a technická výpomoc',
    summary: 'Skripty, integrace a pomoc s vývojem a také technické problémy, na které ostatní nemají čas nebo chuť.',
    points: [
      'Automatizace opakujících se úkolů, skripty v PowerShellu a Bashi',
      'Propojování služeb a API integrace',
      'Pomoc s vývojem a dokončením projektů',
      'Externí IT podpora pro firmy a technické konzultace',
    ],
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: 'Musím s počítačem k vám?',
    answer:
      'Většinu problémů se systémem, programy, e-mailem nebo tiskárnou lze vyřešit na dálku. (TeamViewer, Rychlý pomocník, Vzdálená plocha atd.) U poškozeného hardwaru, vyčištění, výměny komponent nebo třeba instalace sítě je potřeba osobní návštěva. Při první komunikaci společně vybereme nejlepší cestu.',
  },
  {
    question: 'Kolik oprava stojí?',
    answer:
      'Vzhledem k rozmanitosti problémů není možné mít jednotný ceník na každý zásah. Bez vašeho souhlasu ale nic neopravuji a nic neúčtuji. Orientační ceník najdete v okně Ceník, konečnou cenu dostanete až po diagnostice problému, která je nezávazná a zdarma. Doporučuji také prolistovat blog, může tam být řešení, za které byste zbytečně platili.',
  },
  {
    question: 'Je vzdálená pomoc bezpečná?',
    answer:
      'Připojuji se jen s vaším souhlasem, přes bezpečný software. Vy vidíte na své obrazovce, co dělám, a po skončení relaci ukončíme. Nikdy nezasílejte hesla ke službám či k účtům předem! Potřebné přístupy ke službám, popřípadě instalace nutného softwaru, řešíme před zásahem. Je ale nutné dodržet naše domluvená pravidla a nezasahovat do procesu instalací programů, na kterých jsme se nedohodli.',
  },
  {
    question: 'Co se stane s mými daty?',
    answer:
      'Před zásahem, který by mohl data ohrozit, nejdřív řešíme zálohu. Zaručit kompletní obnovu každého poškozeného disku ale nelze, proto doporučuji pravidelné zálohy, které vám pomůžu nastavit.',
  },
  {
    question: 'Proč Nextcloud a ne Google Disk nebo iCloud?',
    answer:
      'U Nextcloudu máte data u sebe, bez měsíčních poplatků za úložiště a s plnou kontrolou nad tím, kdo k nim má přístup. Vyžaduje to ale základní péči, proto zajišťuji i zálohy a aktualizace.',
  },
  {
    question: 'Co když se oprava nevyplatí?',
    answer:
      'Řeknu vám to rovnou a poradím, co dál: jak zachránit data, co koupit nebo jestli stačí starý počítač zrychlit. Nemá smysl investovat do opravy, která stojí víc než nové zařízení.',
  },
  {
    question: 'Pomáháte i firmám dlouhodobě?',
    answer:
      'Ano. Pro firmy zajišťuji externí IT podporu, správu sítí a serverů i technické konzultace. U rozsáhlejších zakázek, migrací a dlouhodobé spolupráce připravím individuální cenovou nabídku předem.',
  },
  {
    question: 'Nechodí mi e-maily nebo končí ve spamu. Pomůžete?',
    answer:
      'Ano. Doručování e-mailů závisí na správném nastavení domény a DNS záznamů, jako jsou SPF, DKIM a DMARC. Zkontroluji nastavení a opravím, co nesedí.',
  },
  {
    question: 'Kde působíte?',
    answer:
      'Osobně ve vašem městě a blízkém okolí, na dálku po celé České republice. U vzdálenější návštěvy se domluvíme předem na podmínkách.',
  },
];
