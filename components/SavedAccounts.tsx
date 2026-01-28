/*
 * Vencord, a Discord client mod
 * Copyright (c) 2025 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { useState } from "@webpack/common";
import { authBoxModule, inputModule, marginModule, titleModule, contentModule } from "./UserTokenLogin";

interface SavedAccount {
    id: number;
    name: string;
    token: string;
    createdAt: string;
}

export default function SavedAccounts() {
    const [accounts, setAccounts] = useState<SavedAccount[]>(() => {
        try {
            return JSON.parse(localStorage.getItem("userTokenAccounts") || "[]");
        } catch {
            return [];
        }
    });

    const deleteAccount = (id: number) => {
        const updated = accounts.filter(acc => acc.id !== id);
        setAccounts(updated);
        localStorage.setItem("userTokenAccounts", JSON.stringify(updated));
    };

    const switchAccount = (token: string) => {
        const LoginToken = require("@webpack").findByPropsLazy("loginToken", "login");
        window.sessionStorage.setItem("currentShard", "0");
        LoginToken.loginToken(token);
    };

    if (accounts.length === 0) {
        return (
            <div className={`${authBoxModule.block} ${marginModule.marginTop20}`}>
                <div className={marginModule.marginBottom20}>
                    <h5 className={`${titleModule.h5} ${titleModule.defaultMarginh5}`}>
                        No Saved Accounts
                    </h5>
                    <p style={{ margin: "8px 0", color: "#a0a0a0" }}>
                        Add your first account using the login form above.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className={`${authBoxModule.block} ${marginModule.marginTop20}`}>
            <div className={marginModule.marginBottom20}>
                <h5 className={`${titleModule.h5} ${titleModule.defaultMarginh5}`}>
                    Saved Accounts ({accounts.length})
                </h5>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {accounts.map(account => (
                    <div
                        key={account.id}
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            padding: "12px",
                            backgroundColor: "rgba(255, 255, 255, 0.05)",
                            borderRadius: "4px",
                            marginBottom: "8px",
                        }}
                    >
                        <div>
                            <div style={{ fontWeight: 500 }}>{account.name}</div>
                            <div style={{ fontSize: "12px", color: "#a0a0a0" }}>
                                Added: {new Date(account.createdAt).toLocaleDateString()}
                            </div>
                        </div>
                        <div style={{ display: "flex", gap: "4px" }}>
                            <button
                                onClick={() => switchAccount(account.token)}
                                className={`${contentModule.button} ${contentModule.lookFilled} ${contentModule.colorBrand}`}
                                style={{ padding: "6px 12px", fontSize: "12px" }}
                            >
                                Login
                            </button>
                            <button
                                onClick={() => deleteAccount(account.id)}
                                className={`${contentModule.button} ${contentModule.lookFilled}`}
                                style={{
                                    padding: "6px 12px",
                                    fontSize: "12px",
                                    backgroundColor: "rgba(255, 0, 0, 0.3)",
                                }}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
