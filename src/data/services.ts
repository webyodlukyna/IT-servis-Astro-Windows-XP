export interface Service {
  id: string;
  icon: string;
  title: string;
  summary: string;
  points: string[];
}

export const SERVICES: Service[] = [
  {
    id: 'it-repair',
    icon: 'device-desktop',
    title: 'Computers and IT repair',
    summary: 'Repairs, installation, cleaning and speeding up computers and laptops, printer setup and solving everyday problems.',
    points: [
      'Installing and reinstalling Windows, programs and drivers',
      'Virus removal and speeding up a slow computer',
      'Replacing components, cleaning computers and laptops',
      'Printer setup and data transfer, mostly remotely too',
    ],
  },
  {
    id: 'networks',
    icon: 'wifi',
    title: 'Networks and connectivity',
    summary: 'Home and business Wi-Fi, routers and networks, from a dropping signal to VPNs and network separation.',
    points: [
      'Router and Wi-Fi setup, extending coverage',
      'Diagnosing connection problems',
      'Designing home and business networks, VLANs',
      'VPN, remote access and printer sharing on the network',
    ],
  },
  {
    id: 'servers-cloud',
    icon: 'server',
    title: 'Servers, NAS and cloud',
    summary: 'Home servers, NAS and your own Nextcloud cloud so your data stays with you, plus server administration.',
    points: [
      'Installing and setting up a NAS and a home server',
      'Nextcloud as your own cloud storage',
      'Docker and administration of Linux and Windows servers',
      'Databases, monitoring and service migrations',
    ],
  },
  {
    id: 'security',
    icon: 'shield',
    title: 'Security and backups',
    summary: 'Protection of devices and the network, automatic backups and data recovery before the worst happens.',
    points: [
      'Automatic backups and data recovery',
      'Basic security for the computer, server and network',
      'Managing user accounts and access rights',
      'Updating operating systems and services',
    ],
  },
  {
    id: 'domains-email',
    icon: 'mail',
    title: 'Domains, email and online services',
    summary: 'Domain, DNS and business email set up so that mail arrives and does not end up in spam.',
    points: [
      'Setting up a domain and DNS records',
      'Business mailboxes and email clients',
      'Fixing email delivery, SPF, DKIM and DMARC',
      'HTTPS and SSL certificates, email migration',
    ],
  },
  {
    id: 'automation',
    icon: 'settings',
    title: 'Automation and technical help',
    summary: 'Scripts, integrations and help with development, plus technical problems that others do not have the time or appetite for.',
    points: [
      'Automating repetitive tasks, PowerShell and Bash scripts',
      'Connecting services and API integrations',
      'Help with development and finishing projects',
      'External IT support for companies and technical consulting',
    ],
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: 'Do I have to bring my computer to you?',
    answer:
      'Most problems with the system, programs, email or a printer can be solved remotely (TeamViewer, Quick Assist, Remote Desktop and so on). Damaged hardware, cleaning, replacing components or installing a network needs a visit in person. At the first contact we will choose the best way together.',
  },
  {
    question: 'How much does a repair cost?',
    answer:
      'Given how varied the problems are, there cannot be a single price list for every job. But I do not repair or charge for anything without your consent. You will find an indicative price list in the Pricing window, and you get the final price after a diagnosis, which is free and non-binding. I also recommend browsing the blog, it may contain a solution you would otherwise pay for.',
  },
  {
    question: 'Is remote help safe?',
    answer:
      'I connect only with your consent, using secure software. You see on your screen what I am doing and we end the session when I am done. Never send passwords to services or accounts in advance! Any access to services, and the installation of any necessary software, is agreed before the work starts. It is important to stick to the rules we agree on and not to interfere by installing programs we have not discussed.',
  },
  {
    question: 'What happens to my data?',
    answer:
      'Before any intervention that could put data at risk, we deal with a backup first. A full recovery of every damaged disk cannot be guaranteed, which is why I recommend regular backups, and I will help you set them up.',
  },
  {
    question: 'Why Nextcloud and not Google Drive or iCloud?',
    answer:
      'With Nextcloud your data stays with you, there are no monthly storage fees and you have full control over who can access it. It does need basic care, which is why I also take care of backups and updates.',
  },
  {
    question: 'What if a repair is not worth it?',
    answer:
      'I will tell you straight away and advise what to do next: how to save your data, what to buy or whether it is enough to speed up the old computer. There is no point investing in a repair that costs more than a new device.',
  },
  {
    question: 'Do you also help companies long term?',
    answer:
      'Yes. For companies I provide external IT support, network and server administration and technical consulting. For larger jobs, migrations and long-term cooperation I prepare an individual quote in advance.',
  },
  {
    question: 'My emails are not arriving or end up in spam. Can you help?',
    answer:
      'Yes. Email delivery depends on the correct setup of the domain and DNS records such as SPF, DKIM and DMARC. I will check the setup and fix what does not fit.',
  },
  {
    question: 'Where do you work?',
    answer:
      'On site in your city and the nearby area, remotely across the whole country. For a more distant visit we agree on the terms beforehand.',
  },
];
