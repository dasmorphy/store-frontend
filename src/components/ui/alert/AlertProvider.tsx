"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { AlertModal } from "./AlertModal";

type AlertType = "success" | "error" | "info" | "warning";

type ConfirmOptions = {
    type?: AlertType;              // default: "warning"
    content: React.ReactNode;      // lo que pasabas como children
};

type AlertOptions = {
    type?: Extract<AlertType, "success" | "info">; // típicamente sin botón Cancelar
    content: React.ReactNode;
    showCancelButton?: boolean;
};

type InternalState =
    | { open: false }
    | {
        open: true;
        type: AlertType;
        content: React.ReactNode;
        // resolve: boolean para confirm, void para alert
        resolver: (value: boolean | void) => void;
        mode: "confirm" | "alert";
        showCancelButton?: boolean;
    };

const AlertCtx = createContext<{
    alert: (opts: AlertOptions) => Promise<void>;
    confirm: (opts: ConfirmOptions) => Promise<boolean>;
} | null>(null);

export const AlertProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
    const [state, setState] = useState<InternalState>({ open: false });

    const close = useCallback(() => setState({ open: false }), []);

    const alert = useCallback((opts: AlertOptions) => {

        return new Promise<void>((resolve) => {
            setState({
                open: true,
                type: opts.type ?? "success",
                content: opts.content,
                resolver: () => resolve(),
                mode: "alert",
                showCancelButton: opts.showCancelButton ?? true,
            });
        });
    }, []);

    const confirm = useCallback((opts: ConfirmOptions) => {
        return new Promise<boolean>((resolve) => {
            setState({
                open: true,
                type: opts.type ?? "warning",
                content: opts.content,
                resolver: (val) => resolve(Boolean(val)),
                mode: "confirm",
            });
        });
    }, []);

    const value = useMemo(() => ({ alert, confirm }), [alert, confirm]);

    return (
        <AlertCtx.Provider value={value}>
            {children}
            {state.open && (
                <AlertModal
                    typeAlert={state.type}
                    showCancelButton={state.showCancelButton}
                    onClose={() => {
                        // cerrar con “X”: en confirm => false, en alert => void
                        if (state.mode === "confirm") state.resolver(false);
                        else state.resolver();
                        close();
                    }}
                    onAction={() => {
                        // “Aceptar”: en confirm => true, en alert => void
                        if (state.mode === "confirm") state.resolver(true);
                        else state.resolver();
                        close();
                    }}
                    onCancelAction={() => {
                        // “Cancelar” solo aparece para warning/info/error en tu modal
                        if (state.mode === "confirm") state.resolver(false);
                        else state.resolver();
                        close();
                    }}
                >
                    {state.content}
                </AlertModal>
            )}
        </AlertCtx.Provider>
    );
};

export const useAlert = () => {
    const ctx = useContext(AlertCtx);
    if (!ctx) {
        throw new Error("useAlert debe usarse dentro de <AlertProvider>.");
    }
    return ctx;
};
