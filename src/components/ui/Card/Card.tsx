'use client';

import React from 'react';
import styles from './Card.module.css';
import clsx from 'clsx';

interface CardProps {
    children: React.ReactNode;
    glass?: boolean;
    className?: string;
    style?: React.CSSProperties;
}

export function Card({ children, glass = true, className, style }: CardProps) {
    return (
        <div
            className={clsx(
                styles.card,
                glass && styles.glass,
                'tilt-card',
                className
            )}
            style={style}
        >
            <div className="tilt-content">
                {children}
            </div>
        </div>
    );
}
