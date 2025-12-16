'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FAQ = {
  title: 'Frequently Asked Questions',
  subtitle: 'Everything you need to know about our pricing and plans',
  contactText: 'Still have questions?',
  contactCta: 'Contact Support',
  contactHref: '/contact',
  faqs: [
    {
      question: "What's included in the free plan?",
      answer:
        'Our free plan includes up to 3 projects, 5GB storage, basic analytics, and community support. Perfect for getting started with small projects and testing our platform.',
    },
    {
      question: 'Can I upgrade or downgrade my plan anytime?',
      answer:
        'Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades will take effect at the end of your current billing cycle. No cancellation fees.',
    },
    {
      question: 'Do you offer annual billing discounts?',
      answer:
        "Absolutely! Annual billing saves you 20% compared to monthly billing. You'll see the discounted price automatically when you select annual billing during checkout.",
    },
    {
      question: 'What payment methods do you accept?',
      answer:
        'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for enterprise plans. All payments are processed securely through Stripe.',
    },
    {
      question: 'Is there a setup fee or hidden costs?',
      answer:
        "No setup fees, no hidden costs. What you see is what you pay. The only additional charges might be for optional add-ons or if you exceed your plan's usage limits.",
    },
    {
      question: 'What happens if I exceed my plan limits?',
      answer:
        "We'll notify you when you're approaching your limits. For storage and bandwidth, we offer automatic scaling with transparent per-GB pricing. For other limits, we'll help you upgrade to a suitable plan.",
    },
  ],
} as const;

type FaqProps = Partial<typeof DEFAULT_FAQ>;

export default function Faq(props: FaqProps) {
  const config = { ...DEFAULT_FAQ, ...props };
  const navigate = useSmartNavigation();
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => (prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]));
  };

  const handleContactClick = () => {
    navigate(config.contactHref);
  };

  return (
    <section id="faq" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full mb-6">
            <HelpCircle className="w-8 h-8" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 mb-12">
          {config.faqs.map((faq, index) => {
            const isOpen = openItems.includes(index);
            return (
              <Card key={index} className="bg-card border-border">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full text-left p-6 flex items-center justify-between hover:bg-accent/50 transition-colors rounded-lg"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <h3 className="text-lg font-semibold text-card-foreground pr-4">
                      <span data-editable={`faqs[${index}].question`}>{faq.question}</span>
                    </h3>
                    <div className="flex-shrink-0 text-muted-foreground">
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${index}`}
                      className="px-6 pb-6 pt-0"
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                    >
                      <div className="text-muted-foreground leading-relaxed">
                        <span data-editable={`faqs[${index}].answer`}>{faq.answer}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="text-center">
          <Card className="bg-muted/50 border-border">
            <CardContent className="p-8">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-full mx-auto mb-4">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-card-foreground">
                <span data-editable="contactText">{config.contactText}</span>
              </h3>
              <p className="text-muted-foreground mb-6">
                Our support team is here to help you find the perfect plan for your needs.
              </p>
              <Button
                onClick={handleContactClick}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-editable-href="contactHref"
                data-href={config.contactHref}
              >
                <span data-editable="contactCta">{config.contactCta}</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
