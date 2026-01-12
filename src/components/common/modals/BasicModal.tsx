import { AiOutlineClose } from "react-icons/ai";

interface ModalProps {
    mTitle?: string | null;
    sTitle?: string | null;
    mDescription?: string | null;
    mWeight?: string;
    backGround?: string;
    onClose?: () => void;
    onAction?: () => void;
    vAction?: boolean;
    children?: React.ReactNode;
    elementHeader?: React.ReactNode;
}

export const BasicModal = ({
    mTitle,
    sTitle,
    mDescription,
    mWeight = "max-w-2xl",
    backGround = "bg-[#547AD1]",
    onClose,
    onAction,
    vAction,
    children,
    elementHeader,
}: ModalProps) => {
    return (
        <div className="flex justify-center items-center fixed inset-0 z-50 bg-[#547AD1]-50 bg-blue-50/30 md:p-4 px-0 py-4">
            <div className={`bg-white rounded-lg shadow-lg ${mWeight} max-h-[90vh] w-[28%] flex flex-col overflow-x-hidden p-1 lg:p-1`}>
                {/* Título y Botón cerrar - Fixed header */}
                <div className="flex justify-between px-4 py-3">
                    <div className="flex items-start">
                        {/* Rayita naranja*/}
                        <div
                            className="w-1 mr-4 flex-shrink-0 self-stretch"
                            style={{ backgroundColor: '#FF6F1D' }}
                        >
                        </div>

                        <div className="flex"
                            style={{ flexDirection: 'column' }}
                        >
                            <h2 className="w-full text-xl font-bold text-[#253CA6] font-bold">{mTitle}</h2>
                            <p className="text-sm text-[#5D6CB4]">{sTitle}</p>
                        </div>
                    </div>

                </div>

                {/* Cuerpo del Modal - Scrollable content */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden p-4">
                    {children}
                </div>
            </div>
        </div>
    );
};
