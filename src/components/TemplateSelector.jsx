import React, { useState } from 'react';
import { Card } from './ui/Card';
import { useCampaign } from '../contexts/CampaignContext';
import { Layout, Check } from 'lucide-react';

const templates = [
  {
    id: 'template-1',
    name: 'Clean & Modern',
    description: 'Minimalist design with focus on content',
    previewUrl: '/api/placeholder/300/400'
  },
  {
    id: 'template-2',
    name: 'Bold & Vibrant',
    description: 'Eye-catching design with strong visual hierarchy',
    previewUrl: '/api/placeholder/300/400'
  },
  {
    id: 'template-3',
    name: 'Professional',
    description: 'Corporate-friendly design for business communications',
    previewUrl: '/api/placeholder/300/400'
  },
  {
    id: 'template-4',
    name: 'Newsletter Style',
    description: 'Perfect for regular newsletter communications',
    previewUrl: '/api/placeholder/300/400'
  }
];

export const TemplateSelector = () => {
  const { currentCampaign, updateCampaign } = useCampaign();
  const [selectedTemplate, setSelectedTemplate] = useState(currentCampaign.templateId);

  const handleSelectTemplate = (templateId) => {
    setSelectedTemplate(templateId);
    updateCampaign({ templateId });
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Layout className="h-6 w-6 text-primary" />
            <h3 className="text-xl font-semibold">Email Template Selector</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {templates.map((template) => (
              <div
                key={template.id}
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                  selectedTemplate === template.id
                    ? 'border-primary bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => handleSelectTemplate(template.id)}
              >
                <div className="aspect-[3/4] bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                  <Layout className="h-12 w-12 text-gray-400" />
                </div>
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-sm">{template.name}</h4>
                    <p className="text-xs text-gray-600 mt-1">{template.description}</p>
                  </div>
                  {selectedTemplate === template.id && (
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Email Preview */}
      {currentCampaign.subject && currentCampaign.body && (
        <Card>
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-4">Email Preview</h3>
            <div className="max-w-md mx-auto border border-gray-300 rounded-lg overflow-hidden bg-white">
              {/* Email Header */}
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="text-sm font-semibold">Subject: {currentCampaign.subject}</div>
              </div>
              
              {/* Email Body */}
              <div className="p-6">
                <div className="whitespace-pre-wrap text-sm leading-relaxed mb-6">
                  {currentCampaign.body}
                </div>
                
                {/* CTA Button */}
                {currentCampaign.ctaText && (
                  <div className="text-center">
                    <button className="px-6 py-3 bg-primary text-white font-semibold rounded-lg">
                      {currentCampaign.ctaText}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};