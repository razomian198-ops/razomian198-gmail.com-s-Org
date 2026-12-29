import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface Props {
  onBackToHome: () => void;
}

const PRIVACY_UPDATED = 'December 29, 2026';
const TERMS_UPDATED = 'December 24, 2026';

function useContactEmail(): string | null {
  const [email, setEmail] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    fetch('/api/site-info')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => alive && setEmail(d?.contactEmail || null))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return email;
}

const Shell: React.FC<{ updated: string; title: string; onBackToHome: () => void; children: React.ReactNode }> = ({ updated, title, onBackToHome, children }) => (
  <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6 space-y-8">
    <button
      onClick={onBackToHome}
      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
    >
      <ArrowLeft className="w-4 h-4" />
      <span>Back to front page</span>
    </button>
    <header className="space-y-2 border-b border-stone-200 dark:border-slate-800 pb-6">
      <h1 className="text-3xl sm:text-4xl font-bold font-editorial text-slate-950 dark:text-white">{title}</h1>
      <p className="text-xs text-slate-500">Last updated: {updated}</p>
    </header>
    <div className="space-y-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{children}</div>
  </div>
);

const H: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-lg font-bold font-editorial text-slate-950 dark:text-white pt-2">{children}</h2>
);

const ContactLine: React.FC<{ email: string | null }> = ({ email }) => (
  <p>
    Questions about this page can be sent through our{' '}
    <a href="/contact" className="text-blue-600 dark:text-blue-400 hover:underline">contact page</a>
    {email ? (
      <>
        {' '}or by email to <a href={`mailto:${email}`} className="text-blue-600 dark:text-blue-400 hover:underline">{email}</a>
      </>
    ) : null}
    .
  </p>
);

export const PrivacyView: React.FC<Props> = ({ onBackToHome }) => {
  const email = useContactEmail();
  return (
    <Shell updated={PRIVACY_UPDATED} title="Privacy Policy" onBackToHome={onBackToHome}>
      <p>
        FactInfoLive (factinfolive.com) is a small independent news-context and guides site. This page explains, in plain language, what
        information the site handles and why. We collect as little as we can.
      </p>

      <H>What we do not do</H>
      <p>
        We do not require an account to read the site, we do not sell personal data, and we do not build advertising profiles of
        individual readers.
      </p>

      <H>Information you send us</H>
      <ul className="list-disc pl-5 space-y-1.5">
        <li><strong>Contact and corrections:</strong> if you write to us, we receive the details you choose to include (for example your email address and message) and use them only to read and answer your message.</li>
        <li><strong>Newsletter:</strong> if you subscribe, we store your email address to send the newsletter. Every email includes an unsubscribe link, and you can also ask us to remove you at any time.</li>
        <li><strong>Sponsorship enquiries:</strong> company name, contact email and message are used only to reply to the enquiry.</li>
      </ul>

      <H>Information stored in your browser</H>
      <p>The site uses your browser's local storage for these purposes:</p>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>remembering your cookie and privacy choice;</li>
        <li>remembering reading preferences such as language and theme;</li>
        <li>remembering stories you follow in FactTrail on your own device.</li>
      </ul>
      <p>You can clear this data at any time in your browser settings, and you can change your choice using "Privacy &amp; Cookie Preferences" in the footer.</p>

      <H>Analytics (only with your consent)</H>
      <p>
        We use Google Analytics 4 to understand which pages are read and how visitors find the site. It is switched off by default:
        Google Analytics does not store cookies or identifiers in your browser unless you choose "Accept all" in the consent banner.
        If you accept, Google sets cookies (named _ga and _ga_ followed by an ID) and receives usage data such as pages viewed and an
        approximate location, under Google's own privacy policy. If you choose "Essential only", analytics storage stays denied. You can
        change your choice at any time with "Privacy &amp; Cookie Preferences" in the footer, and you can delete the cookies in your
        browser settings.
      </p>

      <H>Server logs and hosting</H>
      <p>
        Like any website, our hosting provider and server receive technical information with each request, such as IP address, browser type,
        pages requested and time. This is used to keep the site running, to limit abuse and to understand overall usage. We also count
        article views in an aggregated, anonymous way.
      </p>

      <H>Advertising</H>
      <p>
        The pages load Google AdSense's script, and the site may show Google ads. We tell Google's tags not to use advertising storage
        until you accept it in the consent banner.
      </p>
      <p>
        Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other
        websites. Google's use of advertising cookies enables it and its partners to serve ads based on visits to this site and other
        sites on the Internet. You can opt out of personalised advertising in Google's{' '}
        <a href="https://www.google.com/settings/ads" className="text-blue-600 dark:text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">Ads Settings</a>, or opt out of some third-party vendors' cookies at{' '}
        <a href="http://www.aboutads.info/choices/" className="text-blue-600 dark:text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
      </p>

      <H>Service providers</H>
      <p>
        The site is hosted on Render. Editorial content (articles and editor accounts) is backed up to a Supabase database. These
        providers process data on our behalf to operate the site; reader browsing activity is not stored in that backup.
      </p>

      <H>Links to other sites</H>
      <p>
        Our pages link to original publishers, sources and other websites. We are not responsible for their privacy practices, and we
        suggest reading their own policies.
      </p>

      <H>Your rights</H>
      <p>
        Depending on where you live (for example under the EU GDPR), you may have the right to ask what data we hold about you, to have it
        corrected or deleted, and to object to its use. Write to us and we will respond within a reasonable time.
      </p>

      <H>Children</H>
      <p>The site is a general-audience news and information site and is not directed at children under 13.</p>

      <H>Changes</H>
      <p>If we change how the site handles information, we will update this page and its date.</p>

      <ContactLine email={email} />
    </Shell>
  );
};

export const TermsView: React.FC<Props> = ({ onBackToHome }) => {
  const email = useContactEmail();
  return (
    <Shell updated={TERMS_UPDATED} title="Terms of Use" onBackToHome={onBackToHome}>
      <p>By using factinfolive.com ("FactInfoLive", "the site") you agree to these terms. If you do not agree, please do not use the site.</p>

      <H>What the site is</H>
      <p>
        FactInfoLive publishes news context, source-linked fact checks, explainers and guides, and links to original reporting from other
        publishers. It is provided for general information only.
      </p>

      <H>Not professional advice</H>
      <p>
        Nothing on the site is medical, legal, financial or other professional advice. Articles summarise public sources and may be
        incomplete or become out of date. Check the linked sources and speak to a qualified professional before making important decisions.
      </p>

      <H>Accuracy and corrections</H>
      <p>
        We aim to link every claim to its source and to fix mistakes quickly. If you find an error, tell us through the{' '}
        <a href="/contact" className="text-blue-600 dark:text-blue-400 hover:underline">contact page</a>. See also our{' '}
        <a href="/about-editorial-policy" className="text-blue-600 dark:text-blue-400 hover:underline">editorial policy</a>.
      </p>

      <H>Third-party content and links</H>
      <p>
        Headlines and excerpts from other publishers belong to those publishers and link to the original. We do not control and are not
        responsible for third-party websites, and a link is not an endorsement.
      </p>

      <H>Our content</H>
      <p>
        Original text and design on the site belong to FactInfoLive. You may quote short excerpts with a clear credit and a link back to
        the article. Please do not copy whole articles or republish the site's content in bulk without permission.
      </p>

      <H>Acceptable use</H>
      <p>
        Do not attempt to disrupt the site, overload it with automated requests, probe it for vulnerabilities, or use it for anything
        unlawful.
      </p>

      <H>No warranty and limit of liability</H>
      <p>
        The site is provided "as is" and "as available", without warranties of any kind. To the extent allowed by law, FactInfoLive is not
        liable for losses arising from your use of the site or reliance on its content, or from interruptions to the service.
      </p>

      <H>Changes</H>
      <p>We may update these terms and the site itself from time to time. Continued use after a change means you accept the updated terms.</p>

      <ContactLine email={email} />
    </Shell>
  );
};
