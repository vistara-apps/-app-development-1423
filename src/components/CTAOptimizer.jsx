import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { InputArea } from './ui/InputArea';
import { useUser } from '../contexts/UserContext';
import { useCampaign } from '../contexts/CampaignContext';
import { generateCTAOptions } from '../services/aiService';
import { Target, Sparkles, Loader, Check } from 'lucide-react';

export const CTAOptimizer = ({ campaignGoal, emailBody, onUpgradeRequired }) => {
  const { isPremium } = useUser();
  const { currentCampaign, updateCampaign } = useCampaign();
  const [ctaOptions, setCtaOptions] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedCTA, setSelectedCTA] = useState({
    text: currentCampaign.ctaText,
    link: currentCampaign.ctaLink
  });

  const handleGenerate = async () => {
    if (!isPremium && ctaOptions.length >= 3) {
      onUpgradeRequired();
      return;
    }

    setIsGenerating(true);
    try {
      const options = await generateCTAOptions({
        campaignGoal,
        emailBody
      });
      setCtaOptions(options);
    } catch (error) {
      console.error('Error generating CTA options:', error);
      alert('Error generating CTA options. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectCTA = (cta) => {
    setSelectedCTA(cta);
    updateCampaign({ 
      ctaText: cta.text,
      ctaLink: cta.link 
    });
  };

  const handleCustomCTA = (field, value) => {
    const updatedCTA = { ...selectedCTA, [field]: value };
    setSelectedCTA(updatedCTA);
    updateCampaign({
      ctaText: updatedCTA.text,
      ctaLink: updatedCTA.link
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Target className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">AI CTA Optimizer</h3>
            </div>
            <Button
              variant="primary"
              onClick={handleGenerate}
              disabled={isGenerating || !emailBody}
            >
              {isGenerating ? (
                <Loader className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4 mr-2" />
              )}
              Generate CTA Options
            </Button>
          </div>

          {!isPremium && (
            <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Free Plan:</strong> Generate up to 3 CTA options. Upgrade to Premium for unlimited generations.
              </p>
            </div>
          )}

          {!emailBody && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                Please generate email body content first to optimize your call-to-action.
              </p>
            </div>
          )}

          {ctaOptions.length > 0 && (
            <div className="space-y-4 mb-6">
              <h4 className="font-semibold">AI-Generated CTA Options:</h4>
              {ctaOptions.map((cta, index) => (
                <div
                  key={index}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedCTA.text === cta.text
                      ? 'border-primary bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => handleSelectCTA(cta)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{cta.text}</div>
                      <div className="text-sm text-gray-600">{cta.description}</div>
                    </div>
                    {selectedCTA.text === cta.text && (
                      <Check className="h-5 w-5 text-primary" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-4">
            <h4 className="font-semibold">Customize Your CTA:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputArea
                label="CTA Button Text"
                placeholder="e.g., Get Started Now, Learn More, Buy Today"
                value={selectedCTA.text}
                onChange={(value) => handleCustomCTA('text', value)}
              />
              <InputArea
                label="CTA Link URL"
                placeholder="https://your-website.com/landing-page"
                value={selectedCTA.link}
                onChange={(value) => handleCustomCTA('link', value)}
              />
            </div>
          </div>

          {selectedCTA.text && (
            <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
              <h5 className="font-semibold mb-2">Preview:</h5>
              <div className="flex justify-center">
                <button className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors">
                  {selectedCTA.text}
                </button>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};