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
  ref('client', 'Company IT infrastructure', 'Technical administration and support', 'Technical support for a company environment, solving operational problems, device configuration, user account management and day-to-day maintenance of IT infrastructure.', ['IT Support', 'Windows', 'Networking']),
  ref('client', 'Server environment', 'Server and service administration', 'Installation, configuration and maintenance of a server environment. Administration of running services, user permissions and storage, and solving operational problems.', ['Linux', 'Windows Server', 'SSH']),
  ref('tool', 'Routine task automation', 'Scripting and automation', 'Custom scripts that automate repeated activities. File processing, system maintenance, bulk operations and scheduled jobs without unnecessary manual work.', ['PowerShell', 'Bash', 'Python', 'Cron']),
  ref('tool', 'Docker environment', 'Application containerisation', 'Preparing and managing containerised services. Configuring Docker Compose, network communication, persistent storage and updates.', ['Docker', 'Docker Compose', 'Linux']),
  ref('demo', 'Server hardening', 'Hardening and system security', 'A demonstration of securing a Linux server. Restricting remote access, firewall configuration, correct permissions and regular system updates.', ['Linux', 'SSH', 'Firewall', 'Security']),
  ref('demo', 'Restoring service availability', 'Outage diagnostics', 'A procedure for solving unavailable services. Checking network communication, DNS, SSL certificates, the web server and application logs.', ['Troubleshooting', 'DNS', 'HTTPS', 'Apache']),
];

export const REFERENCE_GROUPS: { id: ReferenceGroup; title: string; note?: string }[] = [
  {
    id: 'client',
    title: 'Projects and cooperation',
    note: 'Technical help, infrastructure administration and solving IT problems for individuals and companies. I do not publish client names, but I can show the technical solutions.',
  },
  { id: 'tool', title: 'Own tools and projects', note: 'Applications, automation and tools that came out of practical needs.' },
  { id: 'demo', title: 'Technical solutions', note: 'Examples of specific procedures, configurations and technical problems that can be solved.' },
];
