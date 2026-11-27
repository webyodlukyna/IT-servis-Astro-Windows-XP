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
  ref('tool', 'Automatizace rutinních úloh', 'Skriptování a automatizace', 'Vlastní skripty pro automatizaci opakovaných činností. Zpracování souborů, údržba systémů, hromadné operace a plánované úlohy bez zbytečné manuální práce.', ['PowerShell', 'Bash', 'Python', 'Cron']),
  ref('tool', 'Docker prostředí', 'Kontejnerizace aplikací', 'Příprava a správa kontejnerizovaných služeb. Konfigurace Docker Compose, síťové komunikace, persistentních úložišť a aktualizací.', ['Docker', 'Docker Compose', 'Linux']),
  ref('demo', 'Zabezpečení serveru', 'Hardening a systémová bezpečnost', 'Ukázka zabezpečení linuxového serveru. Omezení vzdáleného přístupu, konfigurace firewallu, správná oprávnění a pravidelná aktualizace systému.', ['Linux', 'SSH', 'Firewall', 'Security']),
  ref('demo', 'Obnova dostupnosti služeb', 'Diagnostika výpadků', 'Postup při řešení nedostupných služeb. Kontrola síťové komunikace, DNS, SSL certifikátů, webserveru a aplikačních logů.', ['Troubleshooting', 'DNS', 'HTTPS', 'Apache']),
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
