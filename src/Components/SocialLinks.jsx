import { Facebook, Github, Linkedin, Twitter } from 'lucide-react';
import { profile } from '../data/profile';

const items = [
  { name: 'GitHub', href: profile.github, Icon: Github },
  { name: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
  { name: 'Facebook', href: profile.facebook, Icon: Facebook },
  { name: 'Twitter', href: profile.twitter, Icon: Twitter },
];

const SocialLinks = ({ className }) => (
  <div className="flex gap-3">
    {items.filter((item) => item.href).map(({ name, href, Icon }) => (
      <a key={name} href={href} target="_blank" rel="noopener noreferrer"
        aria-label={name} title={name} className={className}>
        <Icon className="w-5 h-5" />
      </a>
    ))}
  </div>
);

export default SocialLinks;
