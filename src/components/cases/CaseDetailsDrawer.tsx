'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, CheckCircle2, Server, Mail, Send } from 'lucide-react';
import { CaseStudy } from '@/data/cases';
import { CONTACT_EMAIL, TELEGRAM_URL, type Locale } from '@/lib/site';
import { TechBadge } from './TechBadge';

interface CaseDetailsDrawerProps {
    caseData: CaseStudy | null;
    isOpen: boolean;
    locale?: Locale;
    onClose: () => void;
}

const DRAWER_COPY: Record<
    Locale,
    {
        closeLabel: string;
        problem: string;
        solution: string;
        results: string;
        tech: string;
        architecture: string;
        ctaTitle: string;
        ctaText: string;
        telegram: string;
        email: string;
    }
> = {
    ru: {
        closeLabel: 'Закрыть',
        problem: 'Проблема (С чем пришел клиент)',
        solution: 'Что я внедрил',
        results: 'Результаты в цифрах',
        tech: 'Технологический Стек',
        architecture: 'Архитектура и Решения',
        ctaTitle: 'Хотите обсудить этот кейс на собеседовании?',
        ctaText: 'Расскажите о задачах вашей команды — разберём архитектуру решения и покажу, как могу применить этот опыт у вас.',
        telegram: 'Написать в Telegram',
        email: 'Написать на почту',
    },
    en: {
        closeLabel: 'Close',
        problem: 'Problem (Client context)',
        solution: 'What I implemented',
        results: 'Results in numbers',
        tech: 'Technology Stack',
        architecture: 'Architecture and Decisions',
        ctaTitle: 'Want to discuss this case in an interview?',
        ctaText: 'Tell me about your team tasks and I will walk through the architecture and how this experience applies.',
        telegram: 'Message on Telegram',
        email: 'Send an email',
    },
};

export function CaseDetailsDrawer({ caseData, isOpen, locale = 'ru', onClose }: CaseDetailsDrawerProps) {
    const copy = DRAWER_COPY[locale];

    // Блокируем скролл страницы когда дровер открыт
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    if (!caseData) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                    />

                    {/* Drawer Panel */}
                    <motion.div
                        initial={{ x: '100%', opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: '100%', opacity: 0 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 w-full md:w-[600px] lg:w-[700px] h-full bg-neutral-900 flex flex-col border-l border-white/10 z-50 shadow-2xl"
                    >
                        {/* Мобильная шапка с кнопкой закрытия — всегда видна */}
                        <div className="md:hidden flex items-center justify-between px-4 py-3 bg-slate-950/90 backdrop-blur-md border-b border-white/10 shrink-0">
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                                {caseData.category}
                            </span>
                            <button
                                onClick={onClose}
                                aria-label={copy.closeLabel}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/30 text-amber-300 text-sm font-medium transition-colors"
                            >
                                <X className="w-3.5 h-3.5" />
                                {copy.closeLabel}
                            </button>
                        </div>

                        {/* Scrollable content */}
                        <div className="flex-1 overflow-y-auto">

                            {/* Header с фоном и десктопной кнопкой X */}
                            <div className="p-6 sm:p-8 pb-8 relative overflow-hidden min-h-[210px] flex flex-col justify-end">
                                {caseData.bgImage ? (
                                    <>
                                        <div
                                            className="absolute inset-0 bg-cover bg-center"
                                            style={{ backgroundImage: `url(${caseData.bgImage})` }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/80 to-black/85" />
                                    </>
                                ) : (
                                    <>
                                        <div className={`absolute inset-0 bg-gradient-to-br ${caseData.accentColor} opacity-35`} />
                                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/75 to-slate-950/60" />
                                    </>
                                )}

                                {/* Десктопная кнопка закрытия */}
                                <button
                                    onClick={onClose}
                                    className="absolute top-6 right-6 p-2 bg-black/40 hover:bg-black/60 rounded-full text-white transition-colors z-20 backdrop-blur-md border border-white/10 hidden md:flex items-center justify-center"
                                    aria-label={copy.closeLabel}
                                >
                                    <X className="w-5 h-5" />
                                </button>

                                <div className="relative z-10">
                                    <span className="inline-block px-3 py-1 mb-3 rounded-full text-[10px] font-bold uppercase tracking-widest bg-black/45 text-white backdrop-blur-md border border-white/20">
                                        {caseData.category}
                                    </span>
                                    <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight drop-shadow-xl">
                                        {caseData.title}
                                    </h2>
                                </div>
                            </div>

                            {/* Content Body */}
                            <div className="p-8 space-y-12">

                                {/* Problem Section */}
                                <section>
                                    <div className="flex items-center gap-3 mb-4 text-amber-300">
                                        <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                                        <h3 className="text-xl font-semibold">{copy.problem}</h3>
                                    </div>
                                    <p className="text-neutral-200 leading-relaxed text-lg bg-amber-500/8 p-5 rounded-2xl border border-amber-500/20">
                                        {caseData.problem}
                                    </p>
                                </section>

                                {/* Solution Section */}
                                <section>
                                    <div className="flex items-center gap-3 mb-4 text-emerald-400">
                                        <CheckCircle2 className="w-5 h-5" />
                                        <h3 className="text-xl font-semibold">{copy.solution}</h3>
                                    </div>
                                    <ul className="space-y-4">
                                        {caseData.solution.map((item, idx) => {
                                            const [headline, ...rest] = item.split(': ');
                                            return (
                                                <li key={idx} className="flex gap-4 items-start bg-neutral-800/50 p-5 rounded-2xl border border-white/5">
                                                    <ArrowRight className="w-5 h-5 mt-1 shrink-0 text-emerald-500/50" />
                                                    <div>
                                                        <strong className="text-white block mb-1">{headline}</strong>
                                                        <span className="text-neutral-400 leading-relaxed">{rest.join(': ')}</span>
                                                    </div>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </section>

                                {/* Results Section */}
                                <section>
                                    <h3 className="text-xl font-semibold text-white mb-6">{copy.results}</h3>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                        {caseData.results.map((result, idx) => (
                                            <div key={idx} className="bg-neutral-800 p-4 rounded-2xl border border-white/5 text-center flex flex-col justify-center">
                                                <div className={`text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${caseData.accentColor} mb-2 leading-tight break-words`}>
                                                    {result.value}
                                                </div>
                                                <div className="text-neutral-500 text-[10px] md:text-xs uppercase tracking-wider font-semibold">
                                                    {result.label}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <hr className="border-white/5" />

                                {/* Tech Stack & Architecture */}
                                <section className="bg-black/30 p-8 rounded-3xl border border-white/5 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                                        <Server className="w-32 h-32" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                                        <Server className="w-5 h-5 text-neutral-400" />
                                        {copy.tech}
                                    </h3>
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {caseData.technologies.map(tech => (
                                            <TechBadge key={tech} technology={tech} />
                                        ))}
                                    </div>
                                    <h4 className="text-sm uppercase tracking-wider text-neutral-500 font-semibold mb-4">
                                        {copy.architecture}
                                    </h4>
                                    <ul className="space-y-3">
                                        {caseData.architectureOptions.map((opt, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-neutral-300 font-mono text-sm bg-neutral-900/50 p-3 rounded-lg border border-white/5">
                                                <span className="text-neutral-600">{'->'}</span>
                                                {opt}
                                            </li>
                                        ))}
                                    </ul>
                                </section>

                                {/* CTA Section */}
                                <section className="bg-gradient-to-br from-neutral-800/60 to-neutral-900/60 rounded-3xl border border-white/10 p-8">
                                    <h3 className="text-xl font-semibold text-white mb-2">
                                        {copy.ctaTitle}
                                    </h3>
                                    <p className="text-neutral-400 text-sm mb-6 leading-relaxed">
                                        {copy.ctaText}
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <a
                                            href={TELEGRAM_URL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-blue-500 hover:bg-blue-400 text-white font-semibold text-sm transition-colors"
                                        >
                                            <Send className="w-4 h-4" />
                                            {copy.telegram}
                                        </a>
                                        <a
                                            href={`mailto:${CONTACT_EMAIL}`}
                                            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors border border-white/10"
                                        >
                                            <Mail className="w-4 h-4" />
                                            {copy.email}
                                        </a>
                                    </div>
                                </section>

                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
