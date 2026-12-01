import {
  AtIcon,
  GithubLogoIcon,
  GlobeIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  MailboxIcon,
  WhatsappLogoIcon,
  XLogoIcon,
  YoutubeLogoIcon,
  type Icon,
} from '@phosphor-icons/react';

import type { SocialPlatform } from '@/src/i18n/siteContent';

export const socialHeaderIcons: Record<SocialPlatform, Icon> = {
  linkedin: LinkedinLogoIcon,
  email: AtIcon,
  github: GithubLogoIcon,
  instagram: InstagramLogoIcon,
  twitter: XLogoIcon,
  youtube: YoutubeLogoIcon,
  whatsapp: WhatsappLogoIcon,
  website: GlobeIcon,
};

export const socialCardIcons: Record<SocialPlatform, Icon> = {
  ...socialHeaderIcons,
  email: MailboxIcon,
};
