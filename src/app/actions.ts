'use server';

import db from '@/lib/db';
import { getSession } from '@/lib/session';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export interface Transaction {
    id: number;
    title: string;
    amount: number;
    type: 'income' | 'expense';
    category: string;
    date: string;
}

async function getUserId() {
    const session = await getSession();
    if (!session?.userId) {
        redirect('/login');
    }

    // Verify user still exists in DB (crucial after resets)
    const user = db.prepare('SELECT id FROM users WHERE id = ?').get(session.userId);
    if (!user) {
        redirect('/login');
    }

    return session.userId;
}

export async function getTransactions() {
    const userId = await getUserId();
    const stmt = db.prepare('SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC, created_at DESC');
    return stmt.all(userId) as Transaction[];
}

export async function createTransaction(data: Omit<Transaction, 'id'>) {
    const userId = await getUserId();
    const stmt = db.prepare(`
    INSERT INTO transactions (user_id, title, amount, type, category, date)
    VALUES (@userId, @title, @amount, @type, @category, @date)
  `);
    stmt.run({ ...data, userId });
    revalidatePath('/');
    revalidatePath('/transactions');
    revalidatePath('/dashboard');
}

export async function deleteTransaction(id: number) {
    const userId = await getUserId();
    const stmt = db.prepare('DELETE FROM transactions WHERE id = ? AND user_id = ?');
    stmt.run(id, userId);
    revalidatePath('/');
    revalidatePath('/transactions');
    revalidatePath('/dashboard');
}

export async function resetData() {
    const userId = await getUserId();
    db.prepare('DELETE FROM transactions WHERE user_id = ?').run(userId);
    db.prepare('DELETE FROM budget WHERE user_id = ?').run(userId);
    revalidatePath('/');
    revalidatePath('/dashboard');
    revalidatePath('/transactions');
    revalidatePath('/budget');
}

export async function getBudget(): Promise<number> {
    const userId = await getUserId();
    const stmt = db.prepare('SELECT amount FROM budget WHERE user_id = ?');
    const result = stmt.get(userId) as { amount: number } | undefined;
    return result ? result.amount : 0;
}

export async function exportTransactions() {
    const userId = await getUserId();
    const transactions = db.prepare('SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC').all(userId) as Transaction[];

    const headers = ['Date', 'Title', 'Category', 'Type', 'Amount'];
    const rows = transactions.map(t => [
        t.date,
        `"${t.title.replace(/"/g, '""')}"`,
        t.category,
        t.type,
        t.amount
    ]);

    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
    ].join('\n');

    return csvContent;
}

export async function updateBudget(amount: number) {
    const userId = await getUserId();
    const userIdNum = Number(userId);

    const stmt = db.prepare(`
        INSERT INTO budget (user_id, amount) 
        VALUES (?, ?)
        ON CONFLICT(user_id) DO UPDATE SET 
            amount = excluded.amount,
            updated_at = CURRENT_TIMESTAMP
    `);

    stmt.run(userIdNum, amount);

    revalidatePath('/budget');
    revalidatePath('/dashboard');
}

export async function getCategories() {
    const userId = await getUserId();
    const result = db.prepare('SELECT id, name, type FROM categories WHERE user_id = ?').all(userId);
    return result as { id: number; name: string; type: 'income' | 'expense' }[];
}

export async function createCategory(name: string, type: 'income' | 'expense') {
    const userId = await getUserId();
    try {
        const stmt = db.prepare('INSERT INTO categories (user_id, name, type) VALUES (?, ?, ?)');
        stmt.run(userId, name, type);
        revalidatePath('/settings');
    } catch (_error) {
        // Silently handle duplicates or errors
    }
}

export async function deleteCategory(id: number) {
    const userId = await getUserId();
    const stmt = db.prepare('DELETE FROM categories WHERE id = ? AND user_id = ?');
    stmt.run(id, userId);
    revalidatePath('/settings');
}

export async function initializeDefaultCategories() {
    const userId = await getUserId();
    const defaults = [
        { name: 'Salary', type: 'income' },
        { name: 'Side Hustle', type: 'income' },
        { name: 'Investment', type: 'income' },
        { name: 'Other', type: 'income' },
        { name: 'Food', type: 'expense' },
        { name: 'Housing', type: 'expense' },
        { name: 'Transport', type: 'expense' },
        { name: 'Shopping', type: 'expense' },
        { name: 'Entertainment', type: 'expense' },
        { name: 'Health', type: 'expense' },
        { name: 'Other', type: 'expense' }
    ];

    const stmt = db.prepare('INSERT OR IGNORE INTO categories (user_id, name, type) VALUES (?, ?, ?)');
    const insertMany = db.transaction((cats) => {
        for (const cat of cats) stmt.run(userId, cat.name, cat.type);
    });

    insertMany(defaults);
    revalidatePath('/settings');
}


