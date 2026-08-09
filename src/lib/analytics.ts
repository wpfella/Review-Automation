/**
 * Event Tracking Utility
 * Foundation for Google Analytics, GTM, Hotjar & Custom Telemetry
 */

export interface AnalyticsEvent {
  event: string;
  category: 'CTA_Click' | 'Navigation' | 'Scroll_Depth' | 'Form_Interaction' | 'Engagement';
  label: string;
  value?: number;
  metadata?: Record<string, unknown>;
  timestamp: string;
}

const trackedScrollDepths = new Set<number>();

/**
 * Log and dispatch custom analytics events
 */
export const trackEvent = (
  category: AnalyticsEvent['category'],
  event: string,
  label: string,
  metadata?: Record<string, unknown>
): void => {
  const payload: AnalyticsEvent = {
    event,
    category,
    label,
    metadata,
    timestamp: new Date().toISOString(),
  };

  // Styled console logging for development and verification
  console.log(
    `%c[Analytics - ${category}]%c ${event} -> ${label}`,
    'background: #1a1a1a; color: #ffd700; font-weight: bold; padding: 2px 6px; border-radius: 4px;',
    'color: #2563eb; font-weight: 600;',
    metadata || ''
  );

  // Dispatch custom window event for GTM / GA4 listener bridges
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('review_automation_analytics', { detail: payload })
    );

    // Standard dataLayer push support if Google Tag Manager is present
    if ((window as unknown as { dataLayer?: unknown[] }).dataLayer) {
      (window as unknown as { dataLayer: unknown[] }).dataLayer.push(payload);
    }
  }
};

/**
 * Initialize automated scroll depth tracking (25%, 50%, 75%, 100%)
 */
export const initScrollDepthTracking = (): (() => void) => {
  if (typeof window === 'undefined') return () => {};

  const handleScroll = () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight <= 0) return;

    const percentage = Math.round((window.scrollY / totalHeight) * 100);
    const milestones = [25, 50, 75, 100];

    milestones.forEach((milestone) => {
      if (percentage >= milestone && !trackedScrollDepths.has(milestone)) {
        trackedScrollDepths.add(milestone);
        trackEvent('Scroll_Depth', 'scroll_milestone', `${milestone}% Page Scrolled`, {
          scrollDepthPercent: milestone,
        });
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
};
