export const CATEGORY_EMOJIS: Record<string, string> = {
    'Food': '🍔',
    'Dining': '🍕',
    'Housing': '🏠',
    'Rent': '🗝️',
    'Transport': '🚗',
    'Taxi': '🚕',
    'Utilities': '⚡',
    'Entertainment': '🎬',
    'Leisure': '🎮',
    'Salary': '💰',
    'Project': '💼',
    'Side Hustle': '🚀',
    'Other': '📦',
    'Other Income': '✨',
    'Health': '🏥',
    'Shopping': '🛍️',
    'Education': '📚',
    'Investment': '📈',
    'Gift': '🎁'
};

export function getEmoji(category: string): string {
    return CATEGORY_EMOJIS[category] || '📁';
}
