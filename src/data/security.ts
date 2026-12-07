export const securityChecks = [
  {
    id: 'backups',
    title: 'Backups',
    question: 'I have a backup of my important files somewhere other than my computer.',
    tip: 'A backup is not a copy on the same disk. The 3-2-1 rule helps: three copies, two different media, one off site.',
    post: 'backup-3-2-1-rule',
  },
  {
    id: 'updates',
    title: 'Updates',
    question: 'My system and programs are kept up to date.',
    tip: 'Updates fix security holes. Keep them switched on and restart the computer when it asks you to.',
    post: null,
  },
  {
    id: 'passwords',
    title: 'Passwords',
    question: 'Each of my important accounts has a different password.',
    tip: 'With one password everywhere, a single leak unlocks everything. A password manager and two-factor authentication help.',
    post: null,
  },
  {
    id: 'antivirus',
    title: 'Virus protection',
    question: 'Virus protection is switched on and up to date.',
    tip: 'Check that protection is switched on in the system. Several antivirus programs at once usually get in each other\'s way.',
    post: null,
  },
  {
    id: 'scams',
    title: 'Fake support',
    question: 'I know how to recognise fake technical support.',
    tip: 'A real system never shows a phone number on the screen, and neither your bank nor Microsoft calls you about viruses.',
    post: 'fake-tech-support',
  },
];
