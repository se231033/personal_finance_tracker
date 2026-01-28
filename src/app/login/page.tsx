'use client';

import React, { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { login } from '@/app/auth-actions';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import Link from 'next/link';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" className="w-full" isLoading={pending}>
            Sign In
        </Button>
    );
}

export default function LoginPage() {
    const [state, formAction] = useActionState(login, { error: '' });

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '1rem' }}>
            <Card className="w-full max-w-md p-8 animate-fade-in glass-panel">
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }} className="text-gradient">Welcome Back</h2>
                    <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Enter your credentials to access your account</p>
                </div>
                <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <Input name="username" label="Username" placeholder="Enter your username" required />
                    <Input name="password" label="Password" type="password" placeholder="••••••••" required />
                    {state?.error && (
                        <div style={{
                            padding: '0.75rem',
                            backgroundColor: 'rgba(244, 63, 94, 0.1)',
                            border: '1px solid rgba(244, 63, 94, 0.2)',
                            borderRadius: 'var(--radius)',
                            color: 'var(--danger)',
                            fontSize: '0.8125rem'
                        }}>
                            {state.error}
                        </div>
                    )}
                    <SubmitButton />
                </form>
                <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.875rem', color: '#94a3b8' }}>
                    Don't have an account? <Link href="/signup" style={{ color: 'var(--primary)' }}>Sign up</Link>
                </p>
            </Card>
        </div>
    );
}
