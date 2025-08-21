import React, { createContext, useContext, useState } from 'react';

const CampaignContext = createContext();

export const useCampaign = () => {
  const context = useContext(CampaignContext);
  if (!context) {
    throw new Error('useCampaign must be used within a CampaignProvider');
  }
  return context;
};

export const CampaignProvider = ({ children }) => {
  const [campaigns, setCampaigns] = useState([]);
  const [currentCampaign, setCurrentCampaign] = useState({
    campaignId: null,
    userId: 'user-1',
    subject: '',
    body: '',
    ctaText: '',
    ctaLink: '',
    templateId: 'template-1',
    createdAt: null,
    updatedAt: null
  });

  const updateCampaign = (updates) => {
    setCurrentCampaign(prev => ({
      ...prev,
      ...updates,
      updatedAt: new Date().toISOString()
    }));
  };

  const saveCampaign = () => {
    const campaignToSave = {
      ...currentCampaign,
      campaignId: currentCampaign.campaignId || `campaign-${Date.now()}`,
      createdAt: currentCampaign.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setCampaigns(prev => {
      const existingIndex = prev.findIndex(c => c.campaignId === campaignToSave.campaignId);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = campaignToSave;
        return updated;
      }
      return [...prev, campaignToSave];
    });

    setCurrentCampaign(campaignToSave);
  };

  return (
    <CampaignContext.Provider value={{
      campaigns,
      currentCampaign,
      updateCampaign,
      saveCampaign
    }}>
      {children}
    </CampaignContext.Provider>
  );
};