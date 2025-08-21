import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { useUser } from '../contexts/UserContext';
import { useCampaign } from '../contexts/CampaignContext';
import { generateSubjectLines } from '../services/aiService';
import { Mail, Sparkles, Loader, Check } from 'lucide-react';

export const SubjectLineGenerator = ({ campaignGoal, targetAudience, businessInfo, onUpgradeRequired }) => {
  const { isPremium } = useUser();
  const { currentCampaign, updateCampaign } = useCampaign();
  const [suggestions, setSuggestions] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(currentCampaign.subject);

  const handleGenerate = async () => {
    if (!isPremium && suggestions.length >= 2) {
      onUpgradeRequired();
      return;
    }

    setIsGenerating(true);
    try {
      const newSuggestions = await generateSubjectLines({
        campaignGoal,
        targetAudience,
        businessInfo
      });
      setSuggestions(newSuggestions);
    } catch (error) {
      console.error('Error generating subject lines:', error);
      alert('Error generating subject lines. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectSubject = (subject) => {
    setSelectedSubject(subject);
    updateCampaign({ subject });
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Mail className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">AI Subject Line Generator</h3>
            </div>
            <Button
              variant="primary"
              onClick={handleGenerate}
              disabled={isGenerating || !campaignGoal || !targetAudience}
            >
              {isGenerating ? (
                <Loader className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4 mr-2" />
              )}
              Generate Subject Lines
            </Button>
          </div>

          {!isPremium && (
            <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Free Plan:</strong> Generate up to 2 subject lines. Upgrade to Premium for unlimited generations and advanced features.
              </p>
            </div>
          )}

          {suggestions.length > 0 && (
            <div className="space-y-4">
              <h4 className="font-semibold">Choose your subject line:</h4>
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedSubject === suggestion
                      ? 'border-primary bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => handleSelectSubject(suggestion)}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{suggestion}</span>
                    {selectedSubject === suggestion && (
                      <Check className="h-5 w-5 text-primary" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {suggestions.length === 0 && !isGenerating && (
            <div className="text-center py-8 text-gray-500">
              <Mail className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Click "Generate Subject Lines" to get AI-powered suggestions</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};