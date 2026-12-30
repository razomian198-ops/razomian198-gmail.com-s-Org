import { NavLink } from './NavLink.tsx';
import { pathForCategoryId } from '../data/routes.ts';
import React from 'react';
import { ShieldCheck, Heart, ExternalLink } from 'lucide-react';
import { SupportedLanguage } from '../i18n/translations.ts';
import { neonlytechFooterHref } from './NeonlytechPromo.tsx';

interface FooterProps {
  currentLanguage: SupportedLanguage;
  onSelectCategory: (catId: string) => void;
  onOpenStatusModal: () => void;
  onOpenAdminDashboard?: () => void;
  onOpenSupporterModal?: () => void;
  onOpenSponsorshipModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenStatusModal,
  onOpenAdminDashboard,
  onOpenSupporterModal,
  onOpenSponsorshipModal,
}) => {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-stone-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-stone-200 dark:border-slate-800">
          {/* Brand & Mission */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                F
              </div>
              <span className="text-lg font-bold font-editorial text-slate-950 dark:text-white">
                FactInfo<span className="text-blue-600 dark:text-blue-400">Live</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-500">
              An independent site with sourced guides, free tools and a news feed from named publishers. Every wire story links to the original publisher; our own articles list their sources.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={onOpenStatusModal}
                className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-semibold hover:underline text-left cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Source Status &amp; Transparency</span>
              </button>
              {onOpenSupporterModal && (
                <button
                  onClick={onOpenSupporterModal}
                  className="inline-flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-semibold hover:underline text-left cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5 fill-rose-500/20" />
                  <span>Support FactInfoLive (Patronage)</span>
                </button>
              )}
            </div>
          </div>

          {/* Editorial Publishing Channels */}
          <div className="space-y-2.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Editorial Publications
            </h2>
            <ul className="space-y-1.5">
              <li>
                <NavLink to={pathForCategoryId('latest-news')}
                  onNavigate={() => onSelectCategory('latest-news')} className="inline-block py-1 hover:text-slate-900 dark:hover:text-white cursor-pointer">
                  Latest News Wire
                </NavLink>
              </li>
              <li>
                <NavLink to={pathForCategoryId('deep-explainers')}
                  onNavigate={() => onSelectCategory('deep-explainers')} className="inline-block py-1 hover:text-slate-900 dark:hover:text-white cursor-pointer">
                  Deep Explainers
                </NavLink>
              </li>
              <li>
                <NavLink to={pathForCategoryId('research-studies')}
                  onNavigate={() => onSelectCategory('research-studies')} className="inline-block py-1 hover:text-slate-900 dark:hover:text-white cursor-pointer">
                  Research &amp; Studies
                </NavLink>
              </li>
              <li>
                <NavLink to={pathForCategoryId('sports-analysis')}
                  onNavigate={() => onSelectCategory('sports-analysis')} className="inline-block py-1 hover:text-slate-900 dark:hover:text-white cursor-pointer">
                  Sports Tactical Analysis
                </NavLink>
              </li>
              <li>
                <NavLink to={pathForCategoryId('fact-checks')}
                  onNavigate={() => onSelectCategory('fact-checks')} className="inline-block py-1 hover:text-slate-900 dark:hover:text-white cursor-pointer">
                  Fact Checks
                </NavLink>
              </li>
              <li>
                <NavLink to={pathForCategoryId('guides-faqs')}
                  onNavigate={() => onSelectCategory('guides-faqs')} className="inline-block py-1 hover:text-slate-900 dark:hover:text-white cursor-pointer">
                  Guides &amp; FAQs
                </NavLink>
              </li>
              <li>
                <NavLink to={pathForCategoryId('tools')}
                  onNavigate={() => onSelectCategory('tools')} className="inline-block py-1 hover:text-slate-900 dark:hover:text-white cursor-pointer">
                  Free Tools
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Sports & Science */}
          <div className="space-y-2.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Coverage &amp; Feeds
            </h2>
            <ul className="space-y-1.5">
              <li>
                <NavLink to={pathForCategoryId('sports')}
                  onNavigate={() => onSelectCategory('sports')} className="inline-block py-1 hover:text-slate-900 dark:hover:text-white cursor-pointer">
                  Live Sports Center
                </NavLink>
              </li>
              <li>
                <NavLink to={pathForCategoryId('science')}
                  onNavigate={() => onSelectCategory('science')} className="inline-block py-1 hover:text-slate-900 dark:hover:text-white cursor-pointer">
                  Astrophysics &amp; Space Lab
                </NavLink>
              </li>
              <li>
                <NavLink to={pathForCategoryId('health')}
                  onNavigate={() => onSelectCategory('health')} className="inline-block py-1 hover:text-slate-900 dark:hover:text-white cursor-pointer">
                  Health &amp; Clinical Trials
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Standards, Governance & Admin Portal */}
          <div className="space-y-2.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Governance &amp; Studio
            </h2>
            <ul className="space-y-1.5">
              <li>
                <NavLink to={pathForCategoryId('about')}
                  onNavigate={() => onSelectCategory('about')} className="inline-block py-1 hover:text-slate-900 dark:hover:text-white cursor-pointer">
                  Editorial Independence Policy
                </NavLink>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory('contact');
                  }}
                  className="inline-block py-1 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  Contact &amp; Corrections
                </a>
              </li>
              <li>
                <a href={neonlytechFooterHref} target="_blank" rel="noopener" className="inline-block py-1 hover:text-slate-900 dark:hover:text-white">
                  Developed by NEONLYTECH ↗
                </a>
              </li>
              {/* The admin dashboard is deliberately not linked publicly; editors open /admin directly. */}
              {onOpenSponsorshipModal && (
                <li>
                  <button
                    onClick={onOpenSponsorshipModal}
                    className="inline-block py-1 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                  >
                    Ethical Sponsorship Inquiries
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} FactInfoLive. News headlines link to their original publishers, who hold the rights to their reporting.{' '}
            <a href={neonlytechFooterHref} target="_blank" rel="noopener" className="font-semibold text-slate-700 dark:text-slate-300 hover:underline">FactInfoLive developed by NEONLYTECH</a>.
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <NavLink to={pathForCategoryId('about')}
              onNavigate={() => onSelectCategory('about')} className="inline-block py-1 hover:underline cursor-pointer">
              About &amp; Ethics
            </NavLink>
            <span aria-hidden="true">·</span>
            <a href="/privacy" onClick={(e) => { e.preventDefault(); onSelectCategory('privacy'); }} className="inline-block py-1 hover:underline cursor-pointer">
              Privacy Policy
            </a>
            <span aria-hidden="true">·</span>
            <a href="/terms" onClick={(e) => { e.preventDefault(); onSelectCategory('terms'); }} className="inline-block py-1 hover:underline cursor-pointer">
              Terms of Use
            </a>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('fil_open_cookie_preferences'))}
              className="hover:underline text-blue-600 dark:text-blue-400 font-medium cursor-pointer"
            >
              Privacy &amp; Cookie Preferences
            </button>
            <span aria-hidden="true">·</span>
            <button onClick={() => onSelectCategory('all-topics')} className="inline-block py-1 hover:underline cursor-pointer">
              All Topics
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
