'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
    getTransactions,
    createTransaction,
    deleteTransaction as deleteTransactionAction,
    getBudget,
    updateBudget,
    getCategories,
    createCategory,
    deleteCategory as deleteCategoryAction,
    initializeDefaultCategories
} from '@/app/actions';
import { useToast } from '@/components/ui/Toast/Toast';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
    id: number;
    title: string;
    amount: number;
    type: TransactionType;
    category: string;
    date: string;
}

interface TransactionContextType {
    transactions: Transaction[];
    categories: { id: number; name: string; type: 'income' | 'expense' }[];
    addTransaction: (transaction: Omit<Transaction, 'id'>) => Promise<void>;
    deleteTransaction: (id: number) => Promise<void>;
    addCategory: (name: string, type: 'income' | 'expense') => Promise<void>;
    removeCategory: (id: number) => Promise<void>;
    balance: number;
    income: number;
    expenses: number;
    budget: number;
    setBudget: (amount: number) => Promise<void>;
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export function TransactionProvider({ children }: { children: React.ReactNode }) {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [categories, setCategories] = useState<{ id: number; name: string; type: 'income' | 'expense' }[]>([]);
    const [budget, setBudgetState] = useState<number>(0);
    const { showToast } = useToast();

    const fetchData = useCallback(async () => {
        try {
            const dbTransactions = await getTransactions();
            const dbBudget = await getBudget();
            const dbCategories = await getCategories();

            const typedTransactions = dbTransactions
                .map(t => ({
                    ...t,
                    type: t.type as TransactionType
                }))
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

            // Atomic default category creation
            if (dbCategories.length === 0) {
                await initializeDefaultCategories();
                const updatedCats = await getCategories();
                setCategories(updatedCats);
            } else {
                setCategories(dbCategories);
            }

            setTransactions(typedTransactions);
            setBudgetState(dbBudget);
        } catch (error) {
            console.error("Failed to fetch data:", error);
            showToast('Connection error. Failed to sync with database.', 'error');
        }
    }, [showToast]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const addTransaction = async (t: Omit<Transaction, 'id'>) => {
        try {
            await createTransaction(t);
            await fetchData();
            showToast('Success! Transaction added.', 'success');
        } catch (err) {
            showToast('Oops! Failed to add transaction.', 'error');
        }
    };

    const deleteTransaction = async (id: number) => {
        try {
            await deleteTransactionAction(id);
            await fetchData();
            showToast('Transaction removed permanently.', 'success');
        } catch (err) {
            showToast('Process failed. Could not delete transaction.', 'error');
        }
    };

    const addCategory = async (name: string, type: 'income' | 'expense') => {
        try {
            await createCategory(name, type);
            const updated = await getCategories();
            setCategories(updated);
            showToast(`Category "${name}" added.`, 'success');
        } catch (_err) {
            showToast('Failed to add category.', 'error');
        }
    };

    const removeCategory = async (id: number) => {
        try {
            await deleteCategoryAction(id);
            const updated = await getCategories();
            setCategories(updated);
            showToast('Category removed.', 'success');
        } catch (_err) {
            showToast('Failed to remove category.', 'error');
        }
    };

    const setBudget = async (amount: number) => {
        try {
            await updateBudget(amount);
            setBudgetState(amount);
            showToast('Budget goal updated!', 'success');
        } catch (_err) {
            showToast('Error saving budget.', 'error');
        }
    };

    const income = transactions
        .filter((t) => t.type === 'income')
        .reduce((acc, curr) => acc + curr.amount, 0);

    const expenses = transactions
        .filter((t) => t.type === 'expense')
        .reduce((acc, curr) => acc + curr.amount, 0);

    const balance = income - expenses;

    return (
        <TransactionContext.Provider
            value={{ transactions, categories, addTransaction, deleteTransaction, addCategory, removeCategory, balance, income, expenses, budget, setBudget }}
        >
            {children}
        </TransactionContext.Provider>
    );
}

export function useTransactions() {
    const context = useContext(TransactionContext);
    if (context === undefined) {
        throw new Error('useTransactions must be used within a TransactionProvider');
    }
    return context;
}
