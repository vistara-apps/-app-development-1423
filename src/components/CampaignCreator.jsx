import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { InputArea } from './ui/InputArea';
import { Textarea } from './ui/Textarea';
import { Select } from './ui/Select';
import { SubjectLineGenerator } from './SubjectLineGenerator';
import { CTAOptimizer } from './CTAOptimizer';
import { EmailBodyGenerator } from './EmailBodyGenerator';
import { TemplateSelector } from './TemplateSelector';
import { useCampaign } from '../contexts/CampaignContext';
import { useUser } from '../contexts/UserContext';
import { Target, Mail, Sparkles, Save } from 'lucide-react';

export const CampaignCreator = ({ onUpgradeRequired }) => {
  const { currentCampaign, updateCampaign, saveCampaign } = useCampaign();
  const { isPremium } = useUser();
  const [activeStep, setActiveStep] = useState('setup');
  const [campaignGoal, setCampaignGoal] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [businessInfo, setBusinessInfo] = useState('');

  const steps = [
    { id: 'setup', title: 'Campaign Setup', icon: Target },
    { id: 'subject', title: 'Subject Line', icon: Mail },
    { id: 'body', title: 'Email Body', icon: Sparkles },
    { id: 'cta', title: 'Call to Action', icon: Target },
    { id: 'template', title: 'Template', icon: Mail }
  ];

  const handleNextStep = () => {
    const currentIndex = steps.findIndex(step => step.id === activeStep);
    if (currentIndex < steps.length - 1) {
      setActiveStep(steps[currentIndex + 1].id);
    }
  };

  const handlePreviousStep = () => {
    const currentIndex = steps.findIndex(step => step.id === activeStep);
    if (currentIndex > 0) {
      setActiveStep(steps[currentIndex - 1].id);
    }
  };

  const handleSaveCampaign = () => {
    saveCampaign();
    alert('Campaign saved successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Progress Steps */}
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const isActive = step.id === activeStep;
              const isCompleted = steps.findIndex(s => s.id === activeStep) > index;
              const Icon = step.icon;

              return (
                <div key={step.id} className="flex items-center">
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full border-2 cursor-pointer transition-all ${
                      isActive
                        ? 'bg-primary border-primary text-white'
                        : isCompleted
                        ? 'bg-accent border-accent text-white'
                        : 'bg-gray-100 border-gray-300 text-gray-600'
                    }`}
                    onClick={() => setActiveStep(step.id)}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-12 h-0.5 mx-2 ${isCompleted ? 'bg-accent' : 'bg-gray-300'}`} />
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-4 text-center">
            <h2 className="text-heading">
              {steps.find(step => step.id === activeStep)?.title}
            </h2>
          </div>
        </div>
      </Card>

      {/* Step Content */}
      <div className="animate-fade-in">
        {activeStep === 'setup' && (
          <Card>
            <div className="p-6 space-y-6">
              <h3 className="text-xl font-semibold">Campaign Setup</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputArea
                  label="Business Information"
                  placeholder="Describe your business (e.g., online fitness coaching, SaaS platform)"
                  value={businessInfo}
                  onChange={setBusinessInfo}
                />
                <Select
                  label="Campaign Goal"
                  value={campaignGoal}
                  onChange={setCampaignGoal}
                  options={[
                    { value: '', label: 'Select a goal...' },
                    { value: 'product-launch', label: 'Product Launch' },
                    { value: 'promotion', label: 'Promotion/Sale' },
                    { value: 'newsletter', label: 'Newsletter' },
                    { value: 'webinar', label: 'Webinar/Event' },
                    { value: 'lead-nurture', label: 'Lead Nurturing' }
                  ]}
                />
              </div>
              <Textarea
                label="Target Audience"
                placeholder="Describe your target audience (e.g., small business owners, fitness enthusiasts aged 25-40)"
                value={targetAudience}
                onChange={setTargetAudience}
                rows={3}
              />
            </div>
          </Card>
        )}

        {activeStep === 'subject' && (
          <SubjectLineGenerator
            campaignGoal={campaignGoal}
            targetAudience={targetAudience}
            businessInfo={businessInfo}
            onUpgradeRequired={onUpgradeRequired}
          />
        )}

        {activeStep === 'body' && (
          <EmailBodyGenerator
            campaignGoal={campaignGoal}
            targetAudience={targetAudience}
            businessInfo={businessInfo}
            subject={currentCampaign.subject}
            onUpgradeRequired={onUpgradeRequired}
          />
        )}

        {activeStep === 'cta' && (
          <CTAOptimizer
            campaignGoal={campaignGoal}
            emailBody={currentCampaign.body}
            onUpgradeRequired={onUpgradeRequired}
          />
        )}

        {activeStep === 'template' && (
          <TemplateSelector />
        )}
      </div>

      {/* Navigation */}
      <Card>
        <div className="p-6 flex items-center justify-between">
          <Button
            variant="secondary"
            onClick={handlePreviousStep}
            disabled={activeStep === 'setup'}
          >
            Previous
          </Button>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="secondary"
              onClick={handleSaveCampaign}
              disabled={!currentCampaign.subject || !currentCampaign.body}
            >
              <Save className="h-4 w-4 mr-2" />
              Save Campaign
            </Button>
            
            <Button
              variant="primary"
              onClick={handleNextStep}
              disabled={activeStep === 'template'}
            >
              Next
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};