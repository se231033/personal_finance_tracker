'use client';

import React from 'react';
import styles from './Skeleton.module.css';
import clsx from 'clsx';

interface SkeletonProps {
    width?: string;
    height?: string;
    className?: string;
    circle?: boolean;
}

export function Skeleton({ width, height, className, circle }: SkeletonProps) {
    return (
        <div
            className={clsx(styles.skeleton, circle && styles.circle, className)}
            style={{ width, height }}
        />
    );
}

export function CardSkeleton() {
    return (
        <div className={styles.cardSkeleton}>
            <Skeleton width="40%" height="1.5rem" className={styles.mb} />
            <Skeleton width="100%" height="1rem" className={styles.mb} />
            <Skeleton width="100%" height="3rem" />
        </div>
    );
}
