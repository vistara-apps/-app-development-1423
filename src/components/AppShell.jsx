import React from 'react';
import { Sparkles, Mail, Target } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

export const AppShell = ({ children }) => {
  const { user, isPremium } = useUser();

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-gray-200 bg-surface shadow-card">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary rounded-lg">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-heading text-primary">Persuasive AI Copywriter</h1>
                <p className="text-sm text-gray-600">Craft High-Converting Emails with AI</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm">
                <span className="text-gray-600">Status: </span>
                <span className={`font-semibold ${isPremium ? 'text-accent' : 'text-gray-800'}`}>
                  {isPremium ? 'Premium' : 'Free'}
                </span>
              </div>
              <div className="text-sm text-gray-600">
                {user.email}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-surface mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>Email Marketing</span>
            </div>
            <div className="flex items-center space-x-2">
              <Target className="h-4 w-4" />
              <span>AI-Powered</span>
            </div>
            <div className="flex items-center space-x-2">
              <Sparkles className="h-4 w-4" />
              <span>High Converting</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};