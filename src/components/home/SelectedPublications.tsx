'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { Publication } from '@/types/publication';
import { useMessages } from '@/lib/i18n/useMessages';
import FormattedBibTeXText from '@/components/publications/FormattedBibTeXText';

interface SelectedPublicationsProps {
    publications: Publication[];
    title?: string;
    enableOnePageMode?: boolean;
}

export default function SelectedPublications({ publications, title, enableOnePageMode = false }: SelectedPublicationsProps) {
    const messages = useMessages();
    const resolvedTitle = title || messages.home.selectedPublications;
    const [zoomedImage, setZoomedImage] = useState<{ src: string; alt: string } | null>(null);

    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
        >
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-serif font-bold text-primary">{resolvedTitle}</h2>
                <Link
                    href={enableOnePageMode ? "/#publications" : "/publications"}
                    prefetch={true}
                    className="text-accent hover:text-accent-dark text-sm font-medium transition-all duration-200 rounded hover:bg-accent/10 hover:shadow-sm px-2 py-1"
                >
                    {messages.home.viewAll} →
                </Link>
            </div>
            <div className="space-y-4">
                {publications.map((pub, index) => (
                    <motion.div
                        key={pub.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.06 * index }}
                        className="bg-neutral-50 dark:bg-neutral-800 p-4 rounded-xl shadow-sm border border-neutral-200 dark:border-[rgba(148,163,184,0.24)] hover:shadow-md transition-all duration-200"
                    >
                        <div className="flex flex-col sm:flex-row gap-4 items-start">
                            {pub.preview && (
                                <button
                                    type="button"
                                    onClick={() => setZoomedImage({ src: `/papers/${pub.preview}`, alt: pub.title })}
                                    className="w-full sm:w-48 flex-shrink-0 group cursor-zoom-in text-left"
                                    title="Click to enlarge figure"
                                >
                                    <div className="aspect-[16/10] relative rounded-lg overflow-hidden bg-white border border-neutral-200/80 dark:border-neutral-700 p-1.5 shadow-xs group-hover:border-accent/60 transition-colors">
                                        <Image
                                            src={`/papers/${pub.preview}`}
                                            alt={pub.title}
                                            fill
                                            className="object-contain p-1 group-hover:scale-[1.03] transition-transform duration-200"
                                            sizes="(max-width: 640px) 100vw, 192px"
                                        />
                                    </div>
                                </button>
                            )}
                            <div className="flex-grow min-w-0">
                                <h3 className="font-semibold text-primary mb-1.5 leading-snug">
                                    <FormattedBibTeXText nodes={pub.titleNodes} fallback={pub.title} />
                                </h3>
                                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mb-1.5 leading-relaxed">
                                    {pub.authors.map((author, idx) => (
                                        <span key={idx}>
                                            <span className={`${author.isHighlighted ? 'font-semibold text-accent' : ''} ${author.isCoAuthor ? `underline underline-offset-4 ${author.isHighlighted ? 'decoration-accent' : 'decoration-neutral-400'}` : ''}`}>
                                                {author.name}
                                            </span>
                                            {author.isCorresponding && (
                                                <sup className={`ml-0 ${author.isHighlighted ? 'text-accent' : 'text-neutral-600 dark:text-neutral-400'}`}>†</sup>
                                            )}
                                            {idx < pub.authors.length - 1 && ', '}
                                        </span>
                                    ))}
                                </p>
                                <p className="text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                                    {pub.journal || pub.conference}
                                </p>
                                {pub.description && (
                                    <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 line-clamp-2 mb-3">
                                        {pub.description}
                                    </p>
                                )}
                                <div className="flex flex-wrap gap-2">
                                    {pub.url && (
                                        <a
                                            href={pub.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-accent hover:text-white hover:border-accent transition-colors"
                                        >
                                            Paper
                                        </a>
                                    )}
                                    {pub.doi && (
                                        <a
                                            href={`https://doi.org/${pub.doi}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-accent hover:text-white hover:border-accent transition-colors"
                                        >
                                            DOI
                                        </a>
                                    )}
                                    {pub.code && (
                                        <a
                                            href={pub.code}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-accent hover:text-white hover:border-accent transition-colors"
                                        >
                                            {messages.publications.code}
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {zoomedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setZoomedImage(null)}
                        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out"
                    >
                        <motion.div
                            initial={{ scale: 0.94, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.94, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-5xl w-full bg-white rounded-xl p-4 shadow-2xl cursor-default"
                        >
                            <button
                                type="button"
                                onClick={() => setZoomedImage(null)}
                                className="absolute -top-3 -right-3 p-1.5 rounded-full bg-neutral-900 text-white hover:bg-accent transition-colors shadow-lg cursor-pointer"
                                aria-label="Close preview"
                            >
                                <XMarkIcon className="h-5 w-5" />
                            </button>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={zoomedImage.src}
                                alt={zoomedImage.alt}
                                className="w-full max-h-[80vh] object-contain rounded-lg"
                            />
                            <p className="mt-3 text-center text-xs sm:text-sm text-neutral-600 font-medium">
                                {zoomedImage.alt}
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.section>
    );
}
