/*
 * Vencord, a Discord client mod
 * Copyright (c) 2025 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface UserAccount {
    id: number;
    name: string;
    token: string;
    createdAt: string;
}

export interface PluginSettings {
    rememberAccounts: boolean;
    autoLoginLastAccount: boolean;
}
