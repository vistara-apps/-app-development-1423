import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { CampaignCreator } from './components/CampaignCreator';
import { UpgradeModal } from './components/UpgradeModal';
import { UserProvider } from './contexts/UserContext';
import { CampaignProvider } from './contexts/CampaignContext';

function App() {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  return (
    <UserProvider>
      <CampaignProvider>
        <AppShell>
          <CampaignCreator onUpgradeRequired={() => setShowUpgradeModal(true)} />
          {showUpgradeModal && (
            <UpgradeModal onClose={() => setShowUpgradeModal(false)} />
          )}
        </AppShell>
      </CampaignProvider>
    </UserProvider>
  );
}

export default App;