"use client";
import Link from "next/link";
import React from "react";

export default function EducationTimeline({ items }: { items: { title: string; description: string; link?: string }[] }) {
    return (
        <div className="mx-auto max-w-4xl">
            <div className="relative pl-6">
                <div className="absolute left-2 top-0 bottom-0 w-px bg-border/60" />
                <ul className="space-y-8">
                    {items.map((it, idx) => (
                        <li key={idx} className="relative">
                            <div className="absolute -left-3 top-1 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center">
                                <span className="w-2 h-2 rounded-full bg-primary block" />
                            </div>

                            <div className="ml-6">
                                <h3 className="text-lg font-semibold text-foreground">
                                    {it.title}
                                </h3>
                                <p className="mt-1 text-sm text-muted-foreground">{it.description}</p>
                                {it.link && (
                                    <div className="mt-2">
                                        <a
                                            href={it.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-primary hover:underline"
                                        >
                                            Visit
                                        </a>
                                    </div>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
