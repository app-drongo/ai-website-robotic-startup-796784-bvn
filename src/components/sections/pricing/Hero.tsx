'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, Shield } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Simple, Transparent Pricing',
  subtitle: "Choose the perfect plan for your team's needs. Scale as you grow.",
  description: 'No hidden fees, no surprises. Cancel anytime.',
  ctaText: 'Start Free Trial',
  ctaHref: '/signup',
  secondaryCtaText: 'View All Features',
  secondaryCtaHref: '/features',
  badge: '14-day free trial',
  features: ['No setup fees', 'Cancel anytime', '24/7 support'],
  plans: [
    {
      name: 'Starter',
      price: '$9',
      period: 'per month',
      description: 'Perfect for small teams getting started',
      popular: false,
    },
    {
      name: 'Pro',
      price: '$29',
      period: 'per month',
      description: 'Best for growing teams and businesses',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'contact us',
      description: 'Advanced features for large organizations',
      popular: false,
    },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryCtaClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const handlePlanSelect = (planName: string) => {
    navigate(`/signup?plan=${planName.toLowerCase()}`);
  };

  return (
    <section id="hero" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <Badge
              variant="secondary"
              className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm font-medium"
            >
              <Star className="w-4 h-4 mr-2" />
              <span data-editable="badge">{config.badge}</span>
            </Badge>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            <span data-editable="title">{config.title}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Description */}
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>

          {/* Features List */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {config.features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm font-medium">
                <Check className="w-4 h-4 text-primary" />
                <span data-editable={`features[${idx}]`}>{feature}</span>
              </div>
            ))}
          </div>

          {/* Pricing Cards */}
          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto mb-12">
            {config.plans.map((plan, idx) => (
              <Card
                key={idx}
                className={`relative transition-all duration-300 cursor-pointer ${
                  plan.popular
                    ? 'border-primary bg-primary/5 scale-105'
                    : 'border-border hover:border-primary/50'
                } ${hoveredPlan === idx ? 'shadow-lg' : ''}`}
                onMouseEnter={() => setHoveredPlan(idx)}
                onMouseLeave={() => setHoveredPlan(null)}
                onClick={() => handlePlanSelect(plan.name)}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-3 py-1">
                      <Zap className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardContent className="p-8 text-center">
                  <h3 className="text-xl font-semibold mb-2">
                    <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                  </h3>

                  <div className="mb-4">
                    <span className="text-4xl font-bold" data-editable={`plans[${idx}].price`}>
                      {plan.price}
                    </span>
                    <span
                      className="text-muted-foreground ml-2"
                      data-editable={`plans[${idx}].period`}
                    >
                      {plan.period}
                    </span>
                  </div>

                  <p className="text-muted-foreground mb-6">
                    <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                  </p>

                  <Button
                    className={`w-full ${
                      plan.popular
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                    }`}
                    onClick={e => {
                      e.stopPropagation();
                      handlePlanSelect(plan.name);
                    }}
                  >
                    {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={handleCtaClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg"
            >
              <Shield className="w-5 h-5 mr-2" />
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleSecondaryCtaClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              className="px-8 py-3 text-lg"
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
