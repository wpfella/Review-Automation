import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Pre-render script for static HTML routes.
 * Creates dedicated route folders in dist/ (e.g. dist/accc-compliance/index.html)
 * and customises title, meta description, and keywords for search engine & AI crawlers.
 */
function prerender() {
  const distDir = path.resolve(__dirname, '../dist');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    console.error('dist/index.html does not exist. Run build first.');
    return;
  }

  const baseHtml = fs.readFileSync(templatePath, 'utf-8');

  const routes = [
    {
      path: 'accc-compliance',
      title: 'ACCC & Google Compliance Statement | Review Automation Australia',
      description: 'Read Review Automation\'s official ACCC and Google Business Profile compliance statement. Zero review gating, 100% authentic customer reviews, and full Google Review Management compliance.',
      keywords: 'Automate Reviews, Google Review Management, ACCC Review Guidelines, Google Review Policy Australia, Genuine Customer Reviews, Zero Review Gating',
    },
    {
      path: 'privacy-policy',
      title: 'Privacy Policy & Data Handling | Review Automation Australia',
      description: 'Learn how Review Automation protects Australian business data, CRM integrations, and client privacy in accordance with Australian privacy laws while delivering Google Review Management.',
      keywords: 'Automate Reviews, Google Review Management, Privacy Policy Australia, Data Security, CRM Integration Privacy, Xero Integration Security',
    },
    {
      path: 'terms',
      title: 'Terms of Service & Agreement | Review Automation Australia',
      description: 'Review Automation Terms of Service. Clear week-to-week pricing plans, 7 days cancellation notice, flat-rate volume controls, and client agreement for Google Review Management.',
      keywords: 'Automate Reviews, Google Review Management, Terms of Service Australia, Week-to-Week Subscription, No Lock-In Contracts',
    },
    {
      path: 'referral-program',
      title: 'Referral Partner Program | Earn 20% Recurring Commission | Review Automation Australia',
      description: 'Join the Review Automation Partner Program. Earn 20% recurring weekly commission for 52 weeks on every Australian business you refer. Perfect for web agencies, accountants, students, stay-at-home parents, and freelancers.',
      keywords: 'Referral Partner Program, Automate Reviews, Google Review Management, Earn Recurring Commission, Affiliate Program Australia, 5 Star Reviews',
    },
    {
      path: '404',
      title: '404 - Page Not Found | Review Automation Australia',
      description: 'The requested page could not be found. Return to Review Automation Australia homepage.',
      keywords: 'Automate Reviews, Google Review Management',
      is404: true,
    },
  ];

  for (const route of routes) {
    let routeHtml = baseHtml;

    // Replace Title
    routeHtml = routeHtml.replace(
      /<title>.*?<\/title>/i,
      `<title>${route.title}</title>`
    );
    routeHtml = routeHtml.replace(
      /<meta name="title" content=".*?" \/>/i,
      `<meta name="title" content="${route.title}" />`
    );

    // Replace Description
    routeHtml = routeHtml.replace(
      /<meta name="description" content=".*?" \/>/i,
      `<meta name="description" content="${route.description}" />`
    );

    // Replace Keywords
    routeHtml = routeHtml.replace(
      /<meta name="keywords" content=".*?" \/>/i,
      `<meta name="keywords" content="${route.keywords}" />`
    );

    if (route.is404) {
      routeHtml = routeHtml.replace(
        /<head>/i,
        `<head><meta name="prerender-status-code" content="404" /><meta name="robots" content="noindex, nofollow" />`
      );
      const target404 = path.join(distDir, '404.html');
      fs.writeFileSync(target404, routeHtml, 'utf-8');
      console.log(`Generated pre-rendered static route: dist/404.html`);
    } else {
      const routeFolder = path.join(distDir, route.path);
      if (!fs.existsSync(routeFolder)) {
        fs.mkdirSync(routeFolder, { recursive: true });
      }
      const targetFile = path.join(routeFolder, 'index.html');
      fs.writeFileSync(targetFile, routeHtml, 'utf-8');
      console.log(`Generated pre-rendered static route: dist/${route.path}/index.html`);
    }
  }

  console.log('Pre-rendering static route HTML files completed successfully.');
}

prerender();
