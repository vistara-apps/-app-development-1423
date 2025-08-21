import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { useUser } from '../contexts/UserContext';
import { X, Sparkles, Check } from 'lucide-react';

export const UpgradeModal = ({ onClose }) => {
  const { upgradeToPremium } = useUser();

  const handleUpgrade = () => {
    // In a real app, this would integrate with Stripe
    upgradeTopremium();
    onClose();
    alert('Upgraded to Premium! You now have access to all features.');
  };

  const features = [
    'Unlimited subject line generations',
    'Full email body copywriting',
    'Advanced CTA optimization',
    'Premium email templates',
    'A/B testing suggestions',
    'Priority support'
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Sparkles className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">Upgrade to Premium</h3>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="text-center mb-6">
            <div className="text-3xl font-bold text-primary mb-2">$15/month</div>
            <p className="text-gray-600">Unlock all AI-powered features</p>
          </div>

          <div className="space-y-3 mb-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <Check className="h-5 w-5 text-accent" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <div className="flex space-x-3">
            <Button variant="secondary" onClick={onClose} className="flex-1">
              Maybe Later
            </Button>
            <Button variant="primary" onClick={handleUpgrade} className="flex-1">
              Upgrade Now
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};