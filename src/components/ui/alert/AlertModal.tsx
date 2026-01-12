import { useEffect, useRef } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { CheckIcon, type CircleCheckBigIconHandle } from "../animatedIcons/CheckIcon";
import { InfoIcon } from "../animatedIcons/InfoIcon";
import { XIcon } from "../animatedIcons/EquisIcon";

interface ModalProps {
    typeAlert: "success" | "error" | "info" | "warning";
    onClose?: () => void;
    onAction?: () => void;
    onCancelAction?: () => void;
    children?: React.ReactNode;
    showCancelButton?: boolean;
}

export const AlertModal = ({
    showCancelButton = true,
    typeAlert,
    onClose,
    onAction,
    onCancelAction,
    children,
}: ModalProps) => {
    const iconRef = useRef<CircleCheckBigIconHandle>(null);

    useEffect(() => {
        if (typeAlert === "success" || typeAlert === "warning") {
            iconRef.current?.startAnimation();
        }
    }, [typeAlert]);

    const renderIcon = () => {
        const size = 80;
        switch (typeAlert) {
            case "success":
                return <CheckIcon ref={iconRef} className="text-[#05B93B]" size={size} />;
            case "warning":
                return <InfoIcon ref={iconRef} className="text-[#EB6506]" size={size} />;
            case "error":
                return <XIcon ref={iconRef} className="text-[#900B09]" size={size} />;
            case "info":
                return <InfoIcon ref={iconRef} className="text-[#00206A]" size={size} />;
            default:
                return null;
        }
    };

    const showButtons = typeAlert === "warning" || typeAlert === "info" || typeAlert === "error";

    return (
        <div className="flex justify-center items-center fixed inset-0 z-50 bg-[#547AD1] bg-blue-50/30 md:p-4">
            <div className="bg-white rounded-lg shadow-lg w-[450px] h-auto max-h-[90vh] flex flex-col overflow-hidden p-4 m-4">
                {/* Cerrar */}
                <div className="flex justify-end">
                    <button onClick={onClose} className="text-primary hover:text-gray-700">
                        <AiOutlineClose size={26} />
                    </button>
                </div>

                {/* Ícono central */}
                <div className="flex justify-center py-4">{renderIcon()}</div>

                {/* Contenido */}
                <div className="text-center text-lg text-primary mb-4">
                    {children}
                    </div>

                {/* Botones de acción */}
                <div className="flex justify-center gap-4 mt-4">
                    <button
                        onClick={onAction}
                        className="px-5 cursor-pointer py-2 text-white bg-primary rounded-sm hover:bg-[#BFC8F0] hover:text-primary transition-colors"
                    >
                        Aceptar
                    </button>
                    {showButtons && showCancelButton && (
                        <button
                            onClick={onCancelAction}
                            className="px-5 py-2 text-white bg-secondary rounded-sm cursor-pointer transition-colors"
                        >
                            Cancelar
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
