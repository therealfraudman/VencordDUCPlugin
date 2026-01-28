<<<<<<< HEAD
/*
 * Vencord, a Discord client mod
 * Copyright (c) 2025 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { Paragraph } from "@components/Paragraph";
import { Logger } from "@utils/Logger";
import definePlugin, { OptionType } from "@utils/types";
import { findByPropsLazy } from "@webpack";
import { Alerts, React, showToast, Toasts } from "@webpack/common";

import SavedAccounts from "./components/SavedAccounts";
import UserTokenLogin from "./components/UserTokenLogin";
import type { PluginSettings } from "./typing/index.d.ts";
import { accountStorage } from "./utils/accountStorage";
import { UserTokenLogger } from "./utils/logger";

const GetToken = findByPropsLazy("getToken", "setToken");
const LoginToken = findByPropsLazy("loginToken", "login");

export default definePlugin({
    name: "UserTokenLogin",
    description: "Login with user account tokens and manage multiple accounts",
    authors: [
        {
            name: "User",
            id: 1n,
        },
    ],
    enabledByDefault: true,
    settings: definePluginSettings({
        rememberAccounts: {
            description: "Remember and display saved accounts for quick switching",
            type: OptionType.BOOLEAN,
            default: true,
            restartNeeded: false,
        },
        autoLoginLastAccount: {
            description: "Automatically login to the last used account on startup",
            type: OptionType.BOOLEAN,
            default: false,
            restartNeeded: false,
        },
    }),

    patches: [
        {
            find: "AuthBox",
            replacement: {
                match: /(<AuthBox[^>]*>.*?<\/AuthBox>)/,
                replace: "$1",
            },
        },
    ],

    start() {
        UserTokenLogger.log("User Token Login plugin started");

        // Check for auto-login preference
        const settings = this.settings as any;
        if (settings?.store?.autoLoginLastAccount) {
            const lastAccount = localStorage.getItem("userTokenLastAccount");
            if (lastAccount) {
                try {
                    const account = JSON.parse(lastAccount);
                    setTimeout(() => {
                        window.sessionStorage.setItem("currentShard", "0");
                        LoginToken.loginToken(account.token);
                        UserTokenLogger.log(`Auto-logging in to account: ${account.name}`);
                    }, 1000);
                } catch (error) {
                    UserTokenLogger.error("Failed to auto-login:", error);
                }
            }
        }
    },

    stop() {
        UserTokenLogger.log("User Token Login plugin stopped");
    },

    settingsAboutComponent() {
        return (
            <Paragraph>
                <div style={{ marginBottom: "16px" }}>
                    <h3 style={{ marginBottom: "8px" }}>User Token Login Plugin</h3>
                    <p style={{ color: "#a0a0a0", fontSize: "14px" }}>
                        This plugin allows you to login with user account tokens and manage multiple accounts.
                    </p>
                </div>
                <div style={{ marginBottom: "16px" }}>
                    <h4 style={{ marginBottom: "8px" }}>Features:</h4>
                    <ul style={{ color: "#a0a0a0", fontSize: "14px", paddingLeft: "20px" }}>
                        <li>Login with user tokens</li>
                        <li>Save and manage multiple accounts</li>
                        <li>Quick account switching</li>
                        <li>Secure local storage</li>
                    </ul>
                </div>
                <div style={{ marginBottom: "16px", padding: "12px", backgroundColor: "rgba(255, 0, 0, 0.1)", borderRadius: "4px" }}>
                    <h4 style={{ marginBottom: "8px", color: "#ff6b6b" }}>⚠️ Security Notice</h4>
                    <p style={{ color: "#a0a0a0", fontSize: "14px" }}>
                        Never share your user tokens with anyone. Tokens are sensitive authentication credentials that grant access to your account.
                    </p>
                </div>
            </Paragraph>
        );
    },

    loginWithToken(token: string, accountName?: string) {
        try {
            if (!token || token.trim().length === 0) {
                showToast("Token cannot be empty", Toasts.Type.FAILURE);
                return;
            }

            // Save account if name provided
            if (accountName) {
                const account = accountStorage.addAccount({
                    name: accountName,
                    token: token.trim(),
                    createdAt: new Date().toISOString(),
                });
                UserTokenLogger.log(`Account saved: ${account.name}`);
                showToast(`Account "${accountName}" saved successfully`, Toasts.Type.SUCCESS);
            }

            // Store last used account
            localStorage.setItem("userTokenLastAccount", JSON.stringify({
                token: token.trim(),
                name: accountName || "Unknown",
                lastLogin: new Date().toISOString(),
            }));

            window.sessionStorage.setItem("currentShard", "0");
            LoginToken.loginToken(token.trim());
            UserTokenLogger.log("User logged in successfully");
        } catch (error) {
            UserTokenLogger.error("Login failed:", error);
            showToast("Login failed: " + String(error), Toasts.Type.FAILURE);
        }
    },

    getLoginComponent() {
        return React.createElement(React.Fragment, null,
            React.createElement(UserTokenLogin, null),
            React.createElement(SavedAccounts, null)
        );
    },

    getSavedAccounts() {
        return accountStorage.getAccounts();
    },

    deleteAccount(id: number) {
        try {
            if (accountStorage.deleteAccount(id)) {
                UserTokenLogger.log(`Account deleted: ${id}`);
                showToast("Account deleted", Toasts.Type.SUCCESS);
                return true;
            }
            return false;
        } catch (error) {
            UserTokenLogger.error("Failed to delete account:", error);
            showToast("Failed to delete account", Toasts.Type.FAILURE);
            return false;
        }
    },

    getLogger() {
        return UserTokenLogger;
    },
});
=======
/*
 * Vencord, a Discord client mod
 * Copyright (c) 2025 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { Paragraph } from "@components/Paragraph";
import { Logger } from "@utils/Logger";
import definePlugin, { OptionType } from "@utils/types";
import { findByPropsLazy } from "@webpack";
import { Alerts, React, showToast, Toasts } from "@webpack/common";

import SavedAccounts from "./components/SavedAccounts";
import UserTokenLogin from "./components/UserTokenLogin";
import type { PluginSettings } from "./typing/index.d.ts";
import { accountStorage } from "./utils/accountStorage";
import { UserTokenLogger } from "./utils/logger";

const GetToken = findByPropsLazy("getToken", "setToken");
const LoginToken = findByPropsLazy("loginToken", "login");

export default definePlugin({
    name: "UserTokenLogin",
    description: "Login with user account tokens and manage multiple accounts",
    authors: [
        {
            name: "User",
            id: 1n,
        },
    ],
    enabledByDefault: true,
    settings: definePluginSettings({
        rememberAccounts: {
            description: "Remember and display saved accounts for quick switching",
            type: OptionType.BOOLEAN,
            default: true,
            restartNeeded: false,
        },
        autoLoginLastAccount: {
            description: "Automatically login to the last used account on startup",
            type: OptionType.BOOLEAN,
            default: false,
            restartNeeded: false,
        },
    }),

    patches: [
        {
            find: "AuthBox",
            replacement: {
                match: /(<AuthBox[^>]*>.*?<\/AuthBox>)/,
                replace: "$1",
            },
        },
    ],

    start() {
        UserTokenLogger.log("User Token Login plugin started");

        // Check for auto-login preference
        const settings = this.settings as any;
        if (settings?.store?.autoLoginLastAccount) {
            const lastAccount = localStorage.getItem("userTokenLastAccount");
            if (lastAccount) {
                try {
                    const account = JSON.parse(lastAccount);
                    setTimeout(() => {
                        window.sessionStorage.setItem("currentShard", "0");
                        LoginToken.loginToken(account.token);
                        UserTokenLogger.log(`Auto-logging in to account: ${account.name}`);
                    }, 1000);
                } catch (error) {
                    UserTokenLogger.error("Failed to auto-login:", error);
                }
            }
        }
    },

    stop() {
        UserTokenLogger.log("User Token Login plugin stopped");
    },

    settingsAboutComponent() {
        return (
            <Paragraph>
                <div style={{ marginBottom: "16px" }}>
                    <h3 style={{ marginBottom: "8px" }}>User Token Login Plugin</h3>
                    <p style={{ color: "#a0a0a0", fontSize: "14px" }}>
                        This plugin allows you to login with user account tokens and manage multiple accounts.
                    </p>
                </div>
                <div style={{ marginBottom: "16px" }}>
                    <h4 style={{ marginBottom: "8px" }}>Features:</h4>
                    <ul style={{ color: "#a0a0a0", fontSize: "14px", paddingLeft: "20px" }}>
                        <li>Login with user tokens</li>
                        <li>Save and manage multiple accounts</li>
                        <li>Quick account switching</li>
                        <li>Secure local storage</li>
                    </ul>
                </div>
                <div style={{ marginBottom: "16px", padding: "12px", backgroundColor: "rgba(255, 0, 0, 0.1)", borderRadius: "4px" }}>
                    <h4 style={{ marginBottom: "8px", color: "#ff6b6b" }}>⚠️ Security Notice</h4>
                    <p style={{ color: "#a0a0a0", fontSize: "14px" }}>
                        Never share your user tokens with anyone. Tokens are sensitive authentication credentials that grant access to your account.
                    </p>
                </div>
            </Paragraph>
        );
    },

    loginWithToken(token: string, accountName?: string) {
        try {
            if (!token || token.trim().length === 0) {
                showToast("Token cannot be empty", Toasts.Type.FAILURE);
                return;
            }

            // Save account if name provided
            if (accountName) {
                const account = accountStorage.addAccount({
                    name: accountName,
                    token: token.trim(),
                    createdAt: new Date().toISOString(),
                });
                UserTokenLogger.log(`Account saved: ${account.name}`);
                showToast(`Account "${accountName}" saved successfully`, Toasts.Type.SUCCESS);
            }

            // Store last used account
            localStorage.setItem("userTokenLastAccount", JSON.stringify({
                token: token.trim(),
                name: accountName || "Unknown",
                lastLogin: new Date().toISOString(),
            }));

            window.sessionStorage.setItem("currentShard", "0");
            LoginToken.loginToken(token.trim());
            UserTokenLogger.log("User logged in successfully");
        } catch (error) {
            UserTokenLogger.error("Login failed:", error);
            showToast("Login failed: " + String(error), Toasts.Type.FAILURE);
        }
    },

    getLoginComponent() {
        return React.createElement(React.Fragment, null,
            React.createElement(UserTokenLogin, null),
            React.createElement(SavedAccounts, null)
        );
    },

    getSavedAccounts() {
        return accountStorage.getAccounts();
    },

    deleteAccount(id: number) {
        try {
            if (accountStorage.deleteAccount(id)) {
                UserTokenLogger.log(`Account deleted: ${id}`);
                showToast("Account deleted", Toasts.Type.SUCCESS);
                return true;
            }
            return false;
        } catch (error) {
            UserTokenLogger.error("Failed to delete account:", error);
            showToast("Failed to delete account", Toasts.Type.FAILURE);
            return false;
        }
    },

    getLogger() {
        return UserTokenLogger;
    },
});
>>>>>>> 7333379a0dd1ba37d2fc3472892b367185ab87bd
