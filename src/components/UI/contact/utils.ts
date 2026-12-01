import { LinkedinLogoIcon, MailboxIcon } from '@phosphor-icons/react';

export const contactLinks = [
  {
    title: 'LinkedIn',
    href: 'https://www.linkedin.com/in/matheusmaat/',
    icon: LinkedinLogoIcon,
    gridClass: '',
  },
  {
    title: 'Email',
    href: 'mailto:maat.mbx@gmail.com',
    icon: MailboxIcon,
    gridClass: '',
  },
];

export const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};
