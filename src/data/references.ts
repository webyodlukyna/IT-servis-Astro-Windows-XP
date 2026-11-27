export type ReferenceGroup = 'client' | 'tool' | 'demo';

export interface Reference {
  name: string;
  category: string;
  group: ReferenceGroup;
  description: string;
  tags: string[];
  url?: string;
}

const ref = (group: ReferenceGroup, name: string, category: string, description: string, tags: string[]): Reference => ({
  group,
  name,
  category,
  description,
  tags,
});

export const REFERENCES: Reference[] = [
  ref('client', 'Firemní IT infrastruktura', 'Technická správa a podpora', 'Technická podpora firemního prostředí, řešení provozních problémů, konfigurace zařízení, správa uživatelských účtů a každodenní údržba IT infrastruktury.', ['IT Support', 'Windows', 'Networking']),
  ref('client', 'Serverové prostředí', 'Správa serverů a služeb', 'Instalace, konfigurace a údržba serverového prostředí. Správa běžících služeb, uživatelských oprávnění, úložiště a řešení provozních problémů.', ['Linux', 'Windows Server', 'SSH']),
  ref('client', 'Síťová infrastruktura', 'Návrh a konfigurace sítí', 'Konfigurace síťových prvků, Wi-Fi, DHCP, DNS a oddělení jednotlivých částí sítě. Diagnostika problémů s konektivitou a stabilitou připojení.', ['Networking', 'VLAN', 'DNS', 'DHCP']),
  ref('client', 'Migrace firemních dat', 'Přesun a obnova dat', 'Přesun dat a uživatelských profilů mezi zařízeními a systémy. Kontrola integrity souborů, zachování struktury a ověření dostupnosti po migraci.', ['Migrace', 'Windows', 'Zálohování']),
  ref('client', 'Zálohovací infrastruktura', 'Automatické zálohování', 'Návrh a nastavení pravidelného zálohování důležitých dat. Automatizace zálohovacích úloh, rotace archivů a ověřování možností obnovy.', ['Backup', 'Linux', 'Bash', 'Automatizace']),
  ref('client', 'Firemní konektivita', 'VPN a vzdálený přístup', 'Zprovoznění vzdáleného přístupu k interním systémům a zařízením. Konfigurace VPN, síťových pravidel a zabezpečené komunikace.', ['VPN', 'WireGuard', 'Firewall']),
  ref('client', 'E-mailové služby', 'Správa domén a e-mailů', 'Řešení problémů s doručováním elektronické pošty, nastavení vlastních domén a konfigurace ochranných DNS záznamů proti podvržení odesílatele.', ['SMTP', 'DNS', 'SPF', 'DKIM', 'DMARC']),
  ref('client', 'Pracovní stanice', 'Instalace a konfigurace zařízení', 'Příprava počítačů pro každodenní práci, instalace operačních systémů, konfigurace ovladačů, přenos dat a nastavení potřebného softwaru.', ['Windows', 'Hardware', 'Software']),
  ref('client', 'Technická diagnostika', 'Řešení problémů a závad', 'Diagnostika problémů s počítači, aplikacemi a síťovými službami. Hledání příčin nestability, chybových stavů a nefunkčních konfigurací.', ['Diagnostika', 'Troubleshooting', 'IT Support']),
  ref('client', 'Webová infrastruktura', 'Správa a údržba webových služeb', 'Technická správa webových služeb, domén a hostingového prostředí. Řešení problémů s dostupností, HTTPS, DNS a konfigurací webserverů.', ['Hosting', 'Apache', 'DNS', 'HTTPS']),
  ref('client', 'Technická spolupráce na vývoji', 'Externí vývoj a technická výpomoc', 'Zapojení do rozpracovaných projektů, řešení technických problémů a převzetí dílčích vývojových úkolů. Práce s existujícím kódem bez nutnosti přepisovat celý projekt.', ['Frontend', 'Backend', 'PHP', 'JavaScript']),
  ref('client', 'Správa dat a databází', 'Databáze a datová infrastruktura', 'Základní správa databázového prostředí, kontrola dat, řešení problémů s připojením a příprava záloh pro bezpečnou obnovu.', ['SQL', 'MariaDB', 'MySQL', 'Backup']),
  ref('tool', 'Automatizace rutinních úloh', 'Skriptování a automatizace', 'Vlastní skripty pro automatizaci opakovaných činností. Zpracování souborů, údržba systémů, hromadné operace a plánované úlohy bez zbytečné manuální práce.', ['PowerShell', 'Bash', 'Python', 'Cron']),
  ref('tool', 'Docker prostředí', 'Kontejnerizace aplikací', 'Příprava a správa kontejnerizovaných služeb. Konfigurace Docker Compose, síťové komunikace, persistentních úložišť a aktualizací.', ['Docker', 'Docker Compose', 'Linux']),
  ref('tool', 'Monitoring služeb', 'Dohled nad infrastrukturou', 'Nástroje pro sledování dostupnosti služeb, vytížení systému, stavu úložiště a základních provozních parametrů serverů.', ['Monitoring', 'Linux', 'Automatizace']),
  ref('tool', 'Interní webové nástroje', 'Vývoj pomocných aplikací', 'Vývoj menších webových aplikací a nástrojů pro zjednodušení každodenní práce. Propojení frontendových rozhraní s API a serverovou logikou.', ['JavaScript', 'PHP', 'API', 'HTML']),
  ref('tool', 'SEO analyzér', 'Vlastní diagnostický nástroj', 'Nástroj pro technickou analýzu webových stránek. Serverové zpracování požadavků, kontrola dostupnosti a bezpečné stahování externího obsahu.', ['PHP', 'cURL', 'JavaScript', 'Security']),
  ref('tool', 'Přelož úředničinu', 'Vývoj webové aplikace', 'Webová aplikace využívající jazykový model pro převod složitých úředních textů do srozumitelné češtiny. Integrace externího API a vlastní aplikační logika.', ['Next.js', 'TypeScript', 'OpenAI API']),
  ref('demo', 'Zabezpečení serveru', 'Hardening a systémová bezpečnost', 'Ukázka zabezpečení linuxového serveru. Omezení vzdáleného přístupu, konfigurace firewallu, správná oprávnění a pravidelná aktualizace systému.', ['Linux', 'SSH', 'Firewall', 'Security']),
  ref('demo', 'Obnova dostupnosti služeb', 'Diagnostika výpadků', 'Postup při řešení nedostupných služeb. Kontrola síťové komunikace, DNS, SSL certifikátů, webserveru a aplikačních logů.', ['Troubleshooting', 'DNS', 'HTTPS', 'Apache']),
  ref('demo', 'Síťové úložiště', 'Sdílení a správa dat', 'Ukázka konfigurace centrálního úložiště pro sdílení souborů mezi zařízeními. Nastavení přístupových práv, síťových protokolů a zálohování.', ['NAS', 'SMB', 'Networking', 'Backup']),
  ref('demo', 'Zabezpečení webových aplikací', 'Technická bezpečnost', 'Kontrola a úprava bezpečnostní konfigurace webových aplikací. HTTP hlavičky, HTTPS, omezení přístupu a ochrana vstupních dat.', ['HTTP Headers', 'HTTPS', 'PHP', 'Security']),
  ref('demo', 'Optimalizace webového serveru', 'Výkon a stabilita', 'Úprava konfigurace webserveru, cachování, komprese a zpracování statických souborů s cílem snížit zátěž a zrychlit odezvu.', ['Apache', 'Nginx', 'Caching', 'Performance']),
  ref('demo', 'Obnova poškozené konfigurace', 'Opravy a systémová diagnostika', 'Analýza chybné konfigurace služby nebo serveru, dohledání příčiny problému a obnova funkčního provozu bez zbytečných zásahů do okolních systémů.', ['Linux', 'Configuration', 'Troubleshooting']),
];

export const REFERENCE_GROUPS: { id: ReferenceGroup; title: string; note?: string }[] = [
  {
    id: 'client',
    title: 'Realizace a spolupráce',
    note: 'Technická pomoc, správa infrastruktury a řešení IT problémů pro jednotlivce i firmy. Jména klientů nezveřejňuji. Technická řešení ale ukázat můžu.',
  },
  { id: 'tool', title: 'Vlastní nástroje a projekty', note: 'Aplikace, automatizace a nástroje vzniklé z praktických potřeb.' },
  { id: 'demo', title: 'Technická řešení', note: 'Ukázky konkrétních postupů, konfigurací a technických problémů, které lze řešit.' },
];
