'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Zap, Shield, Rocket, Code, Users, Globe, BarChart3 } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Powerful Features for Modern Teams',
  subtitle: 'Everything you need to build, deploy, and scale your applications with confidence',
  ctaText: 'Start Free Trial',
  ctaHref: '/signup',
  features: [
    {
      icon: 'Zap',
      title: 'Lightning Fast Performance',
      description:
        'Optimized infrastructure delivers sub-100ms response times globally with edge computing and intelligent caching.',
      badge: 'Performance',
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-grade encryption, SOC 2 compliance, and advanced threat detection keep your data safe and secure.',
      badge: 'Security',
    },
    {
      icon: 'Rocket',
      title: 'One-Click Deployment',
      description:
        'Deploy to production in seconds with automated CI/CD pipelines, rollback capabilities, and zero-downtime updates.',
      badge: 'DevOps',
    },
    {
      icon: 'Code',
      title: 'Developer Experience',
      description:
        'Intuitive APIs, comprehensive documentation, and powerful debugging tools that developers actually love to use.',
      badge: 'DX',
    },
    {
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Real-time collaboration features, role-based permissions, and integrated communication tools for seamless teamwork.',
      badge: 'Collaboration',
    },
    {
      icon: 'Globe',
      title: 'Global Scale',
      description:
        'Auto-scaling infrastructure across 50+ regions ensures your application performs flawlessly worldwide.',
      badge: 'Scale',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Zap,
      Shield,
      Rocket,
      Code,
      Users,
      Globe,
      BarChart3,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Zap;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
          >
            <CheckCircle className="mr-2 h-5 w-5" />
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      {getIcon(feature.icon)}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-semibold">
                        <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                      </h3>
                      <Badge
                        variant="secondary"
                        className="bg-secondary text-secondary-foreground text-xs"
                      >
                        <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                      </Badge>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      <span data-editable={`features[${idx}].description`}>
                        {feature.description}
                      </span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-muted text-muted-foreground rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">Ready to get started?</h3>
            <p className="mb-6">
              Join thousands of developers who trust our platform for their mission-critical
              applications.
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
