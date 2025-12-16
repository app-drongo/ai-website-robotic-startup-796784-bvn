'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Linkedin, Twitter } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'RoboTech',
  tagline:
    'Revolutionizing Industries Through Advanced Robotic Intelligence and Automation Solutions',

  // Company section
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
  ],

  // Legal section
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Social links
  socialLinks: [
    { platform: 'GitHub', href: 'https://github.com/robotech', icon: 'github' },
    { platform: 'LinkedIn', href: 'https://linkedin.com/company/robotech', icon: 'linkedin' },
    { platform: 'Twitter', href: 'https://twitter.com/robotech', icon: 'twitter' },
  ],

  // Footer bottom
  copyright: '© 2024 RoboTech. All rights reserved.',
  certifications: ['ISO 9001 Certified', 'CE Marked', 'FCC Approved'],
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  const renderSocialIcon = (iconType: string) => {
    switch (iconType) {
      case 'github':
        return <Github className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <footer id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main footer content */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-primary mb-3">
              <span data-editable="companyName">{config.companyName}</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              <span data-editable="tagline">{config.tagline}</span>
            </p>

            {/* Social links */}
            <div className="flex gap-4 mt-6">
              {config.socialLinks.map((social, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleLinkClick(social.href)}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                  className="h-10 w-10 p-0 hover:bg-accent hover:text-accent-foreground"
                  aria-label={`Visit our ${social.platform}`}
                >
                  {renderSocialIcon(social.icon)}
                </Button>
              ))}
            </div>
          </div>

          {/* Company links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                    className="h-auto p-0 text-muted-foreground hover:text-foreground text-sm font-normal justify-start"
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-3">
              {config.legalLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`legalLinks[${idx}].href`}
                    data-href={link.href}
                    className="h-auto p-0 text-muted-foreground hover:text-foreground text-sm font-normal justify-start"
                  >
                    <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Footer bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-sm text-muted-foreground">
            <span data-editable="copyright">{config.copyright}</span>
          </p>

          {/* Certifications */}
          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
            {config.certifications.map((cert, idx) => (
              <span
                key={idx}
                data-editable={`certifications[${idx}]`}
                className="bg-muted px-2 py-1 rounded"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
