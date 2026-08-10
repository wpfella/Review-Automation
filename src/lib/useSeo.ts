import { useEffect } from 'react';

interface SeoProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  noindex?: boolean;
}

export function useSeo({
  title,
  description,
  keywords = 'Google Reviews, Reviews Automation, Review Automation, Smart Reviews, Automate Reviews, Automate Google Reviews, Google Review Software, Smart Review System, Automated Review Requests, Google Business Profile Ranking, Local SEO Australia, Google Review Management, 5 Star Reviews',
  canonicalUrl = window.location.href,
  ogTitle,
  ogDescription,
  ogImage = 'https://storage.googleapis.com/crown_money/Personal/Review%20Automation/Logos%20%26%20Favicons/review-automation-logo-light-bg.png',
  noindex = false,
}: SeoProps) {
  useEffect(() => {
    // Save original title
    const prevTitle = document.title;
    document.title = title;

    // Helper to update or create meta tag
    const setMetaTag = (selector: string, attrName: string, attrVal: string, content: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // Helper for link tag
    const setLinkTag = (rel: string, href: string) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    // Set meta tags
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', ogTitle || title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', ogDescription || description);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', 'en_AU');

    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', ogTitle || title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', ogDescription || description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    if (noindex) {
      setMetaTag('meta[name="robots"]', 'name', 'robots', 'noindex, nofollow');
      if (title.includes('404')) {
        setMetaTag('meta[name="prerender-status-code"]', 'name', 'prerender-status-code', '404');
        setMetaTag('meta[name="status"]', 'name', 'status', '404');
      }
    } else {
      setMetaTag('meta[name="robots"]', 'name', 'robots', 'index, follow');
    }

    setLinkTag('canonical', canonicalUrl);

    return () => {
      document.title = prevTitle;
    };
  }, [title, description, canonicalUrl, ogTitle, ogDescription, ogImage, noindex]);
}
