'use client';

import { useState } from 'react';

interface PricingPlan {
  name: string;
  description: string;
  price: string;
  priceId: string;
  features: string[];
  popular?: boolean;
}

const plans: PricingPlan[] = [
  {
    name: 'Starter',
    description: 'Perfect for getting started',
    price: '$9',
    priceId: 'price_starter', // Replace with actual Stripe price ID
    features: ['Up to 1,000 requests', 'Basic support', 'Core features'],
  },
  {
    name: 'Pro',
    description: 'For growing teams',
    price: '$29',
    priceId: 'price_pro', // Replace with actual Stripe price ID
    features: ['Up to 10,000 requests', 'Priority support', 'All features', 'API access'],
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'For large organizations',
    price: '$99',
    priceId: 'price_enterprise', // Replace with actual Stripe price ID
    features: ['Unlimited requests', 'Dedicated support', 'Custom integrations', 'SLA guarantee', 'SSO'],
  },
];

export default function PricingTable() {
  const [loading, setLoading] = useState<string | null>(null);

  async function handleCheckout(priceId: string) {
    setLoading(priceId);
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      console.error('Checkout failed:', err);
    } finally {
      setLoading(null);
    }
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">Simple, transparent pricing</h2>
        <p className="text-center text-muted-foreground mb-12">Choose the plan that works for you</p>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border ${plan.popular ? 'border-primary shadow-lg scale-105' : 'border-border'} bg-background p-8 flex flex-col`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
              <div className="mt-6 mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleCheckout(plan.priceId)}
                disabled={loading === plan.priceId}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-all ${
                  plan.popular
                    ? 'bg-primary text-white hover:opacity-90'
                    : 'border border-border hover:bg-muted'
                } disabled:opacity-50`}
              >
                {loading === plan.priceId ? 'Loading...' : 'Get Started'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
