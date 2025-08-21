import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Textarea } from './ui/Textarea';
import { useUser } from '../contexts/UserContext';
import { useCampaign } from '../contexts/CampaignContext';
import { generateEmailBody } from '../services/aiService';
import { FileText, Sparkles, Loader, Edit } from 'lucide-react';

export const EmailBodyGenerator = ({ campaignGoal, targetAudience, businessInfo, subject, onUpgradeRequired }) => {
  const { isPremium } = useUser();
  const { currentCampaign, updateCampaign } = useCampaign();
  const [generatedBody, setGeneratedBody] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleGenerate = async () => {
    if (!isPremium) {
      onUpgradeRequired();
      return;
    }

    setIsGenerating(true);
    try {
      const body = await generateEmailBody({
        campaignGoal,
        targetAudience,
        businessInfo,
        subject
      });
      setGeneratedBody(body);
      updateCampaign({ body });
    } catch (error) {
      console.error('Error generating email body:', error);
      alert('Error generating email body. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleBodyChange = (body) => {
    setGeneratedBody(body);
    updateCampaign({ body });
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <FileText className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">AI Email Body Copywriter</h3>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="secondary"
                onClick={() => setIsEditing(!isEditing)}
                disabled={!generatedBody}
              >
                <Edit className="h-4 w-4 mr-2" />
                {isEditing ? 'Preview' : 'Edit'}
              </Button>
              <Button
                variant="primary"
                onClick={handleGenerate}
                disabled={isGenerating || !subject}
              >
                {isGenerating ? (
                  <Loader className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4 mr-2" />
                )}
                Generate Email Body
              </Button>
            </div>
          </div>

          {!isPremium && (
            <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Premium Feature:</strong> Full email body generation is available with Premium subscription. Upgrade now to unlock this feature.
              </p>
            </div>
          )}

          {!subject && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                Please select a subject line first to generate the email body.
              </p>
            </div>
          )}

          {generatedBody && (
            <div className="space-y-4">
              <h4 className="font-semibold">Email Body:</h4>
              {isEditing ? (
                <Textarea
                  value={generatedBody}
                  onChange={handleBodyChange}
                  rows={12}
                  placeholder="Edit your email body here..."
                />
              ) : (
                <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <div className="whitespace-pre-wrap text-body">{generatedBody}</div>
                </div>
              )}
            </div>
          )}

          {!generatedBody && !isGenerating && isPremium && subject && (
            <div className="text-center py-8 text-gray-500">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Click "Generate Email Body" to create persuasive copy</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};