/*
 * Vencord, a Discord client mod
 * Copyright (c) 2025 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { UserAccount } from "../typing/index.d.ts";

class AccountStorage {
    private readonly STORAGE_KEY = "userTokenAccounts";

    getAccounts(): UserAccount[] {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error("Failed to get accounts:", error);
            return [];
        }
    }

    addAccount(account: Omit<UserAccount, "id">): UserAccount {
        const accounts = this.getAccounts();
        const newAccount: UserAccount = {
            ...account,
            id: Date.now(),
        };
        accounts.push(newAccount);
        this.saveAccounts(accounts);
        return newAccount;
    }

    deleteAccount(id: number): boolean {
        const accounts = this.getAccounts();
        const filtered = accounts.filter(acc => acc.id !== id);
        if (filtered.length < accounts.length) {
            this.saveAccounts(filtered);
            return true;
        }
        return false;
    }

    updateAccount(id: number, updates: Partial<UserAccount>): boolean {
        const accounts = this.getAccounts();
        const index = accounts.findIndex(acc => acc.id === id);
        if (index !== -1) {
            accounts[index] = { ...accounts[index], ...updates };
            this.saveAccounts(accounts);
            return true;
        }
        return false;
    }

    getAccount(id: number): UserAccount | undefined {
        return this.getAccounts().find(acc => acc.id === id);
    }

    private saveAccounts(accounts: UserAccount[]): void {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(accounts));
        } catch (error) {
            console.error("Failed to save accounts:", error);
        }
    }
}

export const accountStorage = new AccountStorage();
