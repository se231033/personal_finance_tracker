'use client';

import React, { useState, useEffect } from 'react';
import { logout, getUser } from '@/app/auth-actions';
import { LogOut, UserCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import styles from './Header.module.css';

interface HeaderProps {
    title?: string;
}

export function Header({ title }: HeaderProps) {
    const [username, setUsername] = useState<string>('');

    useEffect(() => {
        getUser().then((user) => {
            if (user) setUsername(user.username);
        });
    }, []);

    return (
        <header className={styles.header}>
            <h1 className={styles.title}>{title || 'Overview'}</h1>

            <div className={styles.actions}>
                <div className={styles.divider}></div>
                <div className={styles.profile}>
                    {username && (
                        <span style={{ fontSize: '0.875rem', fontWeight: 500, color: '#94a3b8' }}>
                            {username}
                        </span>
                    )}
                    <UserCircle size={28} className={styles.avatar} />
                    <form action={logout}>
                        <Button variant="ghost" size="sm" style={{ color: '#94a3b8' }}>
                            <LogOut size={16} />
                            Logout
                        </Button>
                    </form>
                </div>
            </div>
        </header>
    );
}
