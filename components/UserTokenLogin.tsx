/*
 * Vencord, a Discord client mod
 * Copyright (c) 2025 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { findByPropsLazy } from "@webpack";
import { useState } from "@webpack/common";

export const marginModule = findByPropsLazy("marginBottom8", "marginTop20", "marginBottom20");
export const authBoxModule = findByPropsLazy("authBox", "authBoxExpanded", "block", "button");
export const titleModule = findByPropsLazy(
    "h5",
    "errorMessage",
    "defaultMarginh5",
    "error",
    "errorMessage",
    "errorSeparator",
);
export const inputModule = findByPropsLazy("inputWrapper", "inputDefault", "inputError");

export const contentModule = findByPropsLazy(
    "button",
    "lookFilled",
    "colorBrand",
    "sizeLarge",
    "fullWidth",
    "grow",
    "contents",
);

const LoginToken = findByPropsLazy("loginToken", "login");

export default function UserTokenLogin() {
    const [token, setToken] = useState<string>("");
    const [accountName, setAccountName] = useState<string>("");
    const [error, setError] = useState<string>();
    const [mode, setMode] = useState<"login" | "save">("login");

    const handleLogin = (ev: React.MouseEvent) => {
        ev.preventDefault();
        if (!token || token.trim().length === 0) {
            setError("Token cannot be empty");
            return;
        }
        setError(undefined);
        window.sessionStorage.setItem("currentShard", "0");
        LoginToken.loginToken(token);
    };

    const handleSaveAccount = (ev: React.MouseEvent) => {
        ev.preventDefault();
        if (!token || token.trim().length === 0) {
            setError("Token cannot be empty");
            return;
        }
        if (!accountName || accountName.trim().length === 0) {
            setError("Account name cannot be empty");
            return;
        }
        
        // Save account to localStorage
        const accounts = JSON.parse(localStorage.getItem("userTokenAccounts") || "[]");
        const account = {
            id: Date.now(),
            name: accountName.trim(),
            token: token.trim(),
            createdAt: new Date().toISOString(),
        };
        accounts.push(account);
        localStorage.setItem("userTokenAccounts", JSON.stringify(accounts));

        setError(undefined);
        setToken("");
        setAccountName("");
        setMode("login");
    };

    return (
        <>
            <div className={`${authBoxModule.block} ${marginModule.marginTop20}`}>
                <div className={marginModule.marginBottom20}>
                    <h5
                        className={`${titleModule.h5} ${titleModule.defaultMarginh5}${
                            error ? " " + titleModule.error : ""
                        }`}
                    >
                        {mode === "login" ? "User Token Login" : "Save Account"}
                        {error ? (
                            <span className={titleModule.errorMessage}>
                                <span className={titleModule.errorSeparator}>-</span>
                                {error}
                            </span>
                        ) : null}
                    </h5>
                    <div className={inputModule.inputWrapper}>
                        <input
                            className={`${inputModule.inputDefault}${error ? " " + inputModule.inputError : ""}`}
                            name="token"
                            type="password"
                            placeholder="Enter your user token"
                            aria-label="User Token"
                            autoComplete="off"
                            maxLength={200}
                            spellCheck="false"
                            value={token}
                            onChange={ev => {
                                setToken(ev.target.value);
                            }}
                        />
                    </div>
                    {mode === "save" && (
                        <div className={inputModule.inputWrapper}>
                            <input
                                className={`${inputModule.inputDefault}${error ? " " + inputModule.inputError : ""}`}
                                name="accountName"
                                type="text"
                                placeholder="Account name (e.g., Main Account)"
                                aria-label="Account Name"
                                autoComplete="off"
                                maxLength={50}
                                spellCheck="false"
                                value={accountName}
                                onChange={ev => {
                                    setAccountName(ev.target.value);
                                }}
                            />
                        </div>
                    )}
                </div>
                <div style={{ display: "flex", gap: "8px", flexDirection: "column" }}>
                    <button
                        type="submit"
                        className={`${marginModule.marginBottom8} ${authBoxModule.button} ${contentModule.button} ${contentModule.lookFilled} ${contentModule.colorBrand} ${contentModule.sizeLarge} ${contentModule.fullWidth} ${contentModule.grow}`}
                        onClick={mode === "login" ? handleLogin : handleSaveAccount}
                    >
                        <div className={contentModule.contents}>
                            {mode === "login" ? "Login" : "Save Account"}
                        </div>
                    </button>
                    <button
                        type="button"
                        className={`${marginModule.marginBottom8} ${authBoxModule.button} ${contentModule.button} ${contentModule.lookFilled} ${contentModule.colorBrand} ${contentModule.sizeLarge} ${contentModule.fullWidth} ${contentModule.grow}`}
                        onClick={() => {
                            setMode(mode === "login" ? "save" : "login");
                            setToken("");
                            setAccountName("");
                            setError(undefined);
                        }}
                    >
                        <div className={contentModule.contents}>
                            {mode === "login" ? "Save New Account" : "Back to Login"}
                        </div>
                    </button>
                </div>
            </div>
        </>
    );
}
