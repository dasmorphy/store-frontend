import React from 'react';
import { useNavigate } from 'react-router-dom';

type BackButtonProps = React.PropsWithChildren<{
    className?: string;
    to?: string;
    fallback?: string;
    onBeforeNavigate?: () => Promise<boolean> | boolean;
}>;

export default function BackButton({
    className,
    children,
    to,
    fallback = '/',
    onBeforeNavigate,
}: BackButtonProps) {
    const navigate = useNavigate();

    const handleClick = async () => {
        // Ejecutar confirmación previa si existe
        if (onBeforeNavigate) {
            const shouldContinue = await onBeforeNavigate();
            if (!shouldContinue) return;
        }

        if (to) {
            navigate(to);
            return;
        }

        // React Router no expone el history directamente,
        // así que usamos window.history como fallback
        if (window.history.length > 1) {
            navigate(-1);
            return;
        }

        navigate(fallback, { replace: true });
    };

    return (
        <button className={className} onClick={handleClick} type="button">
            {children}
        </button>
    );
}
