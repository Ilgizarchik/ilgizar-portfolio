'use client';

import React, { useEffect, useRef } from 'react';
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
        problem: 'Задача и контекст',
        solution: 'Что реализовано',
        results: 'Ключевые показатели',
        tech: 'Технологический стек',
        architecture: 'Архитектура и инженерные решения',
        ctaTitle: 'Хотите разобрать этот кейс на собеседовании?',
        ctaText:
            'Покажу схемы архитектуры, структуру БД и ключевые узлы кода на встрече — при необходимости разверну рабочее демо на стенде к созвону.',
        telegram: 'Написать в Telegram',
        email: 'Написать на почту',
    },
    en: {
        closeLabel: 'Close',
        problem: 'Problem & context',
        solution: 'What was implemented',
        results: 'Key metrics',
        tech: 'Technology Stack',
        architecture: 'Architecture and Engineering Decisions',
        ctaTitle: 'Want to discuss this case in an interview?',
        ctaText:
            'I can walk through the architecture, database schema, and code on a call, and spin up a live demo environment if needed.',
        telegram: 'Message on Telegram',
        email: 'Send an email',
    },
};

export function CaseDetailsDrawer({ caseData, isOpen, locale = 'ru', onClose }: CaseDetailsDrawerProps) {
    const copy = DRAWER_COPY[locale];
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    // Блокируем скролл и на <html>, и на <body>, удерживаем фокус внутри диалога и возвращаем фокус при закрытии
    useEffect(() => {
        if (!isOpen) return;

        const previouslyFocused = document.activeElement as HTMLElement | null;
        const html = document.documentElement;
        const body = document.body;
        const prevHtmlOverflow = html.style.overflow;
        const prevBodyOverflow = body.style.overflow;
        const prevBodyPaddingRight = body.style.paddingRight;

        const scrollbarWidth = window.innerWidth - html.clientWidth;
        html.style.overflow = 'hidden';
        body.style.overflow = 'hidden';
        if (scrollbarWidth > 0) {
            body.style.paddingRight = `${scrollbarWidth}px`;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                onCloseRef.current();
                return;
            }
            if (event.key === 'Tab' && dialogRef.current) {
                const focusables = Array.from(
                    dialogRef.current.querySelectorAll<HTMLElement>(
                        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
                    )
                ).filter((el) => el.offsetParent !== null);

                if (focusables.length === 0) return;

                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                const active = document.activeElement as HTMLElement | null;

                if (event.shiftKey) {
                    if (!active || active === first || !dialogRef.current.contains(active)) {
                        event.preventDefault();
                        last.focus();
                    }
                } else if (!active || active === last || !dialogRef.current.contains(active)) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        const focusFrame = window.requestAnimationFrame(() => {
            closeButtonRef.current?.focus();
        });

        return () => {
            window.cancelAnimationFrame(focusFrame);
            html.style.overflow = prevHtmlOverflow;
            body.style.overflow = prevBodyOverflow;
            body.style.paddingRight = prevBodyPaddingRight;
            window.removeEventListener('keydown', handleKeyDown);
            if (previouslyFocused && previouslyFocused.isConnected && typeof previouslyFocused.focus === 'function') {
                previouslyFocused.focus();
            }
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && caseData && (
                <motion.div
                    key="case-drawer-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    aria-hidden="true"
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
                />
            )}
            {isOpen && caseData && (
                <motion.div
                    key="case-drawer-panel"
                    ref={dialogRef}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="case-drawer-title"
                    initial={{ x: '100%', opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: '100%', opacity: 0 }}
                    transition={{ type: 'spring', damping: 28, stiffness: 240 }}
                    className="fixed top-0 right-0 w-full md:w-[620px] lg:w-[720px] h-full bg-neutral-900 flex flex-col border-l border-white/10 z-[60] shadow-2xl"
                >
                        {/* Постоянная липкая верхняя панель с кнопкой закрытия (desktop + mobile) */}
                        <div className="sticky top-0 z-30 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-slate-950/95 backdrop-blur-md border-b border-white/10 shrink-0">
                            <span className="min-w-0 truncate text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300">
                                {caseData.shortTitle}
                            </span>
                            <button
                                ref={closeButtonRef}
                                type="button"
                                onClick={onClose}
                                aria-label={copy.closeLabel}
                                className="inline-flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-amber-400/20 border border-white/15 hover:border-amber-400/40 text-white hover:text-amber-300 text-xs font-semibold transition-colors cursor-pointer"
                            >
                                <X className="w-4 h-4" />
                                <span>{copy.closeLabel}</span>
                            </button>
                        </div>

                        {/* Scrollable content */}
                        <div className="flex-1 overflow-y-auto overscroll-contain">
                            {/* Header с фоном */}
                            <div className="p-6 sm:p-8 pb-8 relative overflow-hidden min-h-[200px] flex flex-col justify-end">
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

                                <div className="relative z-10">
                                    <span className="inline-block px-3 py-1 mb-3 rounded-full text-[10px] font-bold uppercase tracking-widest bg-black/50 text-white backdrop-blur-md border border-white/20">
                                        {caseData.category}
                                    </span>
                                    <h2
                                        id="case-drawer-title"
                                        className="text-2xl md:text-3xl font-extrabold text-white leading-tight drop-shadow-xl"
                                    >
                                        {caseData.title}
                                    </h2>
                                </div>
                            </div>

                            {/* Content Body */}
                            <div className="p-6 sm:p-8 space-y-10">
                                {/* Problem Section */}
                                <section>
                                    <div className="flex items-center gap-3 mb-4 text-amber-300">
                                        <div className="w-2 h-2 rounded-full bg-amber-400" />
                                        <h3 className="text-lg sm:text-xl font-semibold">{copy.problem}</h3>
                                    </div>
                                    <p className="text-neutral-200 leading-relaxed text-sm sm:text-base bg-amber-500/8 p-5 rounded-2xl border border-amber-500/20">
                                        {caseData.problem}
                                    </p>
                                </section>

                                {/* Solution Section */}
                                <section>
                                    <div className="flex items-center gap-3 mb-4 text-emerald-400">
                                        <CheckCircle2 className="w-5 h-5" />
                                        <h3 className="text-lg sm:text-xl font-semibold">{copy.solution}</h3>
                                    </div>
                                    <ul className="space-y-4">
                                        {caseData.solution.map((item, idx) => {
                                            const [headline, ...rest] = item.split(': ');
                                            return (
                                                <li
                                                    key={idx}
                                                    className="flex gap-3.5 items-start bg-neutral-800/50 p-4 sm:p-5 rounded-2xl border border-white/5"
                                                >
                                                    <ArrowRight className="w-4 h-4 mt-1 shrink-0 text-emerald-400/70" />
                                                    <div className="text-sm leading-relaxed">
                                                        <strong className="text-white block mb-1">{headline}</strong>
                                                        <span className="text-neutral-300">{rest.join(': ')}</span>
                                                    </div>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </section>

                                {/* Results Section */}
                                <section>
                                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-5">{copy.results}</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                                        {caseData.results.map((result, idx) => (
                                            <div
                                                key={idx}
                                                className="bg-neutral-800 p-4 rounded-2xl border border-white/5 text-center flex flex-col justify-center"
                                            >
                                                <div
                                                    className={`text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${caseData.accentColor} mb-1.5 leading-tight break-words`}
                                                >
                                                    {result.value}
                                                </div>
                                                <div className="text-neutral-400 text-[10px] md:text-xs uppercase tracking-wider font-semibold">
                                                    {result.label}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <hr className="border-white/5" />

                                {/* Tech Stack & Architecture */}
                                <section className="bg-black/30 p-6 sm:p-8 rounded-3xl border border-white/5 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                                        <Server className="w-32 h-32" />
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-5 flex items-center gap-2">
                                        <Server className="w-5 h-5 text-neutral-400" />
                                        {copy.tech}
                                    </h3>
                                    <div className="flex flex-wrap gap-2 mb-7">
                                        {caseData.technologies.map((tech) => (
                                            <TechBadge key={tech} technology={tech} />
                                        ))}
                                    </div>
                                    <h4 className="text-xs uppercase tracking-wider text-neutral-400 font-semibold mb-4">
                                        {copy.architecture}
                                    </h4>
                                    <ul className="space-y-3">
                                        {caseData.architectureOptions.map((opt, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-3 text-neutral-200 font-mono text-xs sm:text-sm bg-neutral-900/60 p-3 rounded-lg border border-white/5"
                                            >
                                                <span className="text-amber-400/70 shrink-0">{'->'}</span>
                                                <span>{opt}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>

                                {/* CTA Section */}
                                <section className="bg-gradient-to-br from-neutral-800/60 to-neutral-900/60 rounded-3xl border border-white/10 p-6 sm:p-8">
                                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">
                                        {copy.ctaTitle}
                                    </h3>
                                    <p className="text-neutral-300 text-sm mb-6 leading-relaxed">
                                        {copy.ctaText}
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <a
                                            href={TELEGRAM_URL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors"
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
            )}
        </AnimatePresence>
    );
}
