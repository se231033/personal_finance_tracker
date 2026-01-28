'use server';

import db from '@/lib/db';
import { createSession, deleteSession, getSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import bcrypt from 'bcryptjs';

export async function signup(_prevState: any, formData: FormData) {
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    if (!username || !password) {
        return { error: 'Username and password are required.' };
    }

    // Check if user exists
    const existingUser = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
    if (existingUser) {
        return { error: 'Username already exists.' };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        const insert = db.prepare('INSERT INTO users (username, password) VALUES (?, ?)');
        const result = insert.run(username, hashedPassword);
        await createSession(result.lastInsertRowid.toString());
    } catch (_error) {
        return { error: 'Failed to create user.' };
    }

    redirect('/dashboard');
}

export async function login(_prevState: any, formData: FormData) {
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    if (!username || !password) {
        return { error: 'Username and password are required.' };
    }

    const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username) as any;
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return { error: 'Invalid username or password.' };
    }

    await createSession(user.id.toString());
    redirect('/dashboard');
}

export async function getUser() {
    const session = await getSession();
    if (!session?.userId) return null;

    const user = db.prepare('SELECT username FROM users WHERE id = ?').get(session.userId) as { username: string } | undefined;
    return user || null;
}

export async function logout() {
    await deleteSession();
    redirect('/login');
}
