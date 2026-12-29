import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ContactView } from '../../src/components/ContactView.tsx';
import { PrivacyView, TermsView } from '../../src/components/LegalPages.tsx';
import { EditorialPolicyView } from '../../src/components/EditorialPolicyView.tsx';

const noop = () => {};

/**
 * The text of the About, Privacy, Terms and Contact pages for the first HTML response, rendered from the
 * same React components visitors see so the two cannot drift apart. Controls, icons, styling and the
 * page heading (already added by the server) are removed.
 */
export function staticPageHtml(routeId: string, contactEmail: string | null): string {
  const view =
    routeId === 'privacy' ? <PrivacyView onBackToHome={noop} />
    : routeId === 'terms' ? <TermsView onBackToHome={noop} />
    : routeId === 'contact' ? <ContactView onBackToHome={noop} initialEmail={contactEmail} />
    : routeId === 'about' ? <EditorialPolicyView currentLanguage="en" onBackToHome={noop} />
    : null;
  if (!view) return '';
  return renderToStaticMarkup(view)
    .replace(/<button[\s\S]*?<\/button>/g, '')
    .replace(/<svg[\s\S]*?<\/svg>/g, '')
    .replace(/<h1[\s\S]*?<\/h1>/g, '')
    .replace(/ class="[^"]*"/g, '');
}
