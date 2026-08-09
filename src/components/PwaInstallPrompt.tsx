import React, { useState, useEffect } from 'react';
import { Download, X, Share, PlusSquare, Smartphone, Check, Sparkles, Monitor } from 'lucide-react';
import { showToast } from './Toast';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export const PwaInstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPromptBanner, setShowPromptBanner] = useState(false);
  const [showIosModal, setShowIosModal] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Check if app is already running in standalone PWA mode
    const isAppStandalone = 
      window.matchMedia('(display-mode: standalone)').matches || 
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    
    setIsStandalone(isAppStandalone);
    if (isAppStandalone) return;

    // Detect iOS
    const ua = window.navigator.userAgent;
    const isIosDevice = /iPhone|iPad|iPod/i.test(ua);
    setIsIos(isIosDevice);

    // Check if user previously dismissed prompt in last 7 days
    const lastDismissed = localStorage.getItem('pwa_prompt_dismissed');
    const isRecentlyDismissed = lastDismissed && (Date.now() - parseInt(lastDismissed, 10)) < 7 * 24 * 60 * 60 * 1000;

    // Listen for BeforeInstallPrompt event (Android / Desktop Chrome / Edge)
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      if (!isRecentlyDismissed) {
        setShowPromptBanner(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Global event listener so Header or Footer buttons can trigger install prompt anytime
    const handleTriggerInstall = () => {
      if (isAppStandalone) {
        showToast('App is already installed on your device!', 'info');
      } else if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choice) => {
          if (choice.outcome === 'accepted') {
            showToast('Review Automation app added to device!', 'success');
            setShowPromptBanner(false);
          }
          setDeferredPrompt(null);
        });
      } else if (isIosDevice) {
        setShowIosModal(true);
      } else {
        // General instructions if browser doesn't expose automatic prompt
        showToast('To install: open browser menu (⋮) and tap "Add to Home Screen" or "Install App".', 'info');
      }
    };

    window.addEventListener('open_pwa_install_modal', handleTriggerInstall);

    // Show prompt for iOS if not recently dismissed
    if (isIosDevice && !isRecentlyDismissed && !isAppStandalone) {
      const timer = setTimeout(() => {
        setShowPromptBanner(true);
      }, 3000);
      return () => clearTimeout(timer);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('open_pwa_install_modal', handleTriggerInstall);
    };
  }, [deferredPrompt]);

  const handleInstallClick = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          showToast('App installed successfully!', 'success');
          setShowPromptBanner(false);
        }
        setDeferredPrompt(null);
      });
    } else if (isIos) {
      setShowIosModal(true);
    } else {
      showToast('Open browser options (⋮) and select "Add to Home screen".', 'info');
    }
  };

  const handleDismiss = () => {
    setShowPromptBanner(false);
    localStorage.setItem('pwa_prompt_dismissed', Date.now().toString());
  };

  if (isStandalone) return null;

  return (
    <>
      {/* Bottom Floating App Install Banner */}
      {showPromptBanner && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-bounce-once">
          <div className="bg-[#1a1a1a] text-white p-4 sm:p-5 rounded-2xl border-2 border-[#ffd700]/60 shadow-2xl flex items-center justify-between gap-4 relative overflow-hidden">
            
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#ffd700] p-1.5 flex items-center justify-center shrink-0 shadow-md">
                <img
                  src="https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Logos%20%26%20Favicons/review-automation-favicon.png"
                  alt="Review Automation App"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-[#ffd700] text-[10px] font-black uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" /> Install Mobile & Desktop App
                </div>
                <h4 className="text-sm font-black text-white leading-snug">
                  Install Review Automation
                </h4>
                <p className="text-[11px] text-gray-300 font-medium">
                  Fast 1-tap access on iPhone, Android & PC
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleInstallClick}
                aria-label="Install Review Automation App on your mobile device or computer"
                className="cta-gold-btn px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-md"
              >
                <Download className="w-3.5 h-3.5 text-black" />
                <span>Install</span>
              </button>

              <button
                type="button"
                onClick={handleDismiss}
                aria-label="Dismiss app install banner"
                className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* iOS Safari Installation Modal */}
      {showIosModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full border-2 border-amber-300 shadow-2xl space-y-5 text-[#404040] relative">
            
            <button
              type="button"
              onClick={() => setShowIosModal(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-[#ffd700] p-2 mx-auto flex items-center justify-center shadow-md">
                <img
                  src="https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Logos%20%26%20Favicons/review-automation-favicon.png"
                  alt="Review Automation"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-xl font-black text-[#404040]">
                Install on iPhone or iPad
              </h3>
              <p className="text-xs text-gray-600 font-medium">
                Add Review Automation Australia to your iOS home screen for 1-tap app access.
              </p>
            </div>

            <div className="space-y-3 bg-amber-50/80 p-4 rounded-2xl border border-amber-200 text-xs font-medium text-gray-800">
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-[#ffd700] text-[#1a1a1a] font-black flex items-center justify-center text-xs shrink-0">
                  1
                </span>
                <span className="flex items-center gap-1.5">
                  Tap the <Share className="w-4 h-4 text-blue-600 inline" /> <strong>Share</strong> button in Safari toolbar
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-[#ffd700] text-[#1a1a1a] font-black flex items-center justify-center text-xs shrink-0">
                  2
                </span>
                <span className="flex items-center gap-1.5">
                  Scroll down and tap <PlusSquare className="w-4 h-4 text-gray-700 inline" /> <strong>Add to Home Screen</strong>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-[#ffd700] text-[#1a1a1a] font-black flex items-center justify-center text-xs shrink-0">
                  3
                </span>
                <span>
                  Tap <strong>Add</strong> in the top right corner
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowIosModal(false)}
              aria-label="Acknowledge iOS installation instructions"
              className="w-full py-3 bg-[#1a1a1a] text-[#ffd700] rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
            >
              <Check className="w-4 h-4" /> Got It!
            </button>

          </div>
        </div>
      )}
    </>
  );
};
