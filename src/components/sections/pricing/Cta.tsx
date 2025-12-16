'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Shield, Rocket } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState } from 'react';

const DEFAULT_CTA = {
  title: 'Ready to Transform Your Tech Stack?',
  subtitle: "Join thousands of developers who've already upgraded their workflow",
  description:
    'Start building faster, more reliable applications with our cutting-edge platform. No setup required, instant deployment.',
  primaryCtaText: 'Start Free Trial',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'View Pricing',
  secondaryCtaHref: '/pricing',
  features: ['Deploy in seconds', '99.9% uptime guarantee', '24/7 expert support'],
  trustBadges: [
    { icon: 'Zap', text: 'Lightning Fast' },
    { icon: 'Shield', text: 'Enterprise Security' },
    { icon: 'Rocket', text: 'Scale Instantly' },
  ],
  testimonialText: 'This platform cut our deployment time by 80%. Game changer for our team.',
  testimonialAuthor: 'Sarah Chen, CTO at TechFlow',
  backgroundPattern: true,
  urgencyText: 'Limited time: 50% off first 3 months',
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
  const navigate = useSmartNavigation();
  const [isHovered, setIsHovered] = useState(false);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    const icons = {
      Zap: Zap,
      Shield: Shield,
      Rocket: Rocket,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Zap;
    return <IconComponent className="h-4 w-4" />;
  };

  return (
    <section
      id="cta"
      className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-24 overflow-hidden"
    >
      {/* Background Pattern */}
      {config.backgroundPattern && (
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-grid-pattern"></div>
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Urgency Badge */}
          <div className="mb-6">
            <Badge
              variant="secondary"
              className="bg-accent text-accent-foreground px-4 py-2 text-sm font-medium"
            >
              <span data-editable="urgencyText">{config.urgencyText}</span>
            </Badge>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            <span data-editable="title">{config.title}</span>
          </h2>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-muted-foreground mb-4 font-medium">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Description */}
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {config.trustBadges.map((badge, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 bg-card text-card-foreground px-4 py-2 rounded-full border border-border"
              >
                {getIcon(badge.icon)}
                <span className="text-sm font-medium" data-editable={`trustBadges[${idx}].text`}>
                  {badge.text}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
              onClick={handlePrimaryClick}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
            >
              <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
              <ArrowRight
                className={`ml-2 h-5 w-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
              />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-4 text-lg font-semibold"
              onClick={handleSecondaryClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Features List */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {config.features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2 text-muted-foreground">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-sm font-medium" data-editable={`features[${idx}]`}>
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <Card className="max-w-2xl mx-auto bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-8">
              <blockquote className="text-lg text-card-foreground italic mb-4">
                "<span data-editable="testimonialText">{config.testimonialText}</span>"
              </blockquote>
              <cite className="text-muted-foreground font-medium not-italic">
                <span data-editable="testimonialAuthor">{config.testimonialAuthor}</span>
              </cite>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl"></div>
    </section>
  );
}
