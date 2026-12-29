import React from 'react';
import { ShieldCheck, CheckCircle2, AlertCircle, FileText, ArrowLeft, ExternalLink, HelpCircle, Layers } from 'lucide-react';
import { SupportedLanguage, TRANSLATIONS } from '../i18n/translations.ts';

interface EditorialPolicyViewProps {
  currentLanguage: SupportedLanguage;
  onBackToHome: () => void;
}

export const EditorialPolicyView: React.FC<EditorialPolicyViewProps> = ({
  currentLanguage,
  onBackToHome,
}) => {
  const t = TRANSLATIONS[currentLanguage];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 space-y-10 animate-fade-in">
      {/* Back button */}
      <div>
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Live Intelligence Center</span>
        </button>
      </div>

      {/* Hero Header */}
      <div className="space-y-3 border-b border-stone-200 dark:border-slate-800 pb-8">
        <div className="inline-flex items-center gap-1.5 text-xs uppercase font-semibold tracking-wider text-blue-600 dark:text-blue-400">
          <ShieldCheck className="w-4 h-4" />
          <span>About & Editorial Policy</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold font-editorial text-slate-950 dark:text-white leading-tight">
          FactInfoLive Editorial Standards & Sources
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
            FactInfoLive is a small independent site run by Ali Raza. It links to news from named publishers, publishes its own AI-assisted guides with their sources listed, and offers free browser tools. This page explains where content comes from and how to report a mistake.
          </p>
      </div>

      {/* Key Tenets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Sourcing */}
        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 space-y-3">
          <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold font-editorial text-slate-900 dark:text-white">
            1. Sourcing Hierarchy & Attribution
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
            News headlines come from the public feeds of publishers such as BBC News, The Guardian, Al Jazeera, Sky News, Deutsche Welle, France 24, NASA and the World Health Organization. Each news card names its publisher and links to the original report. Our own guides list the sources used for them. Opinion pieces are labelled as opinion.
          </p>
        </div>

        {/* Breaking News Discipline */}
        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 space-y-3">
          <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-amber-600 dark:text-amber-400">
            <AlertCircle className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold font-editorial text-slate-900 dark:text-white">
            2. Breaking News vs. Developing Reports
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
            &ldquo;Breaking&rdquo; and &ldquo;Developing&rdquo; labels are applied automatically to publisher feed items. They are not an independent confirmation by FactInfoLive, and details may change. Check the original report.
          </p>
        </div>

        {/* Science & Health Rigor */}
        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 space-y-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <FileText className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold font-editorial text-slate-900 dark:text-white">
            3. Health & Science Information
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
            Health and science headlines come from the publisher named on each card, and FactInfoLive does not review the underlying studies. Our own articles list their sources and are AI-assisted. Nothing on this site is medical advice.
          </p>
        </div>

        {/* Multi-Source Coverage & Original Reporting Integrity */}
        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 space-y-3">
          <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <Layers className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold font-editorial text-slate-900 dark:text-white">
            4. Compare Coverage
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
            The &ldquo;Compare Coverage&rdquo; feature groups headlines from different publishers that appear to be about the same story, with publication times and links to each original. The grouping is automatic and can be wrong. When only one publisher in our feeds carries a story, we label it a single-source report.
          </p>
        </div>
      </div>

      {/* Corrections Procedure */}
      <div className="p-6 sm:p-8 rounded-xl bg-stone-100 dark:bg-slate-900/60 border border-stone-200 dark:border-slate-800 space-y-4">
        <h2 className="text-xl font-bold font-editorial text-slate-950 dark:text-white">
          Corrections & Retractions Policy
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
          Feed headlines update from the publisher&apos;s feed. If you find a mistake in one of our own articles, tell us through the contact page and we will check it against the sources and update the article.
        </p>
        <div className="text-xs text-slate-500 pt-2 flex items-center gap-2">
          <span>Feedback or corrections inquiries:</span>
          <a href="/contact" className="font-semibold text-blue-600 dark:text-blue-400 underline">Contact page</a>
        </div>
      </div>
    </div>
  );
};
