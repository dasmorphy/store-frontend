import React, { useState } from "react";
import { useAlert } from "../../ui/alert/AlertProvider";
import { createProduct } from "../../../services/product";
import Loader from "../../ui/loader/loader";

interface NewProductFormProps {
    onSubmit: (data: any) => void;
    onCancel?: () => void;
}

export const NewProductForm: React.FC<NewProductFormProps> = ({
    onSubmit,
    onCancel,
}) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [description, setDescription] = useState<string>('');
    const [name, setName] = useState<string>('');
    const [price, setPrice] = useState<any>();

    const { alert } = useAlert();

    const handleSubmit = async (e?: React.FormEvent) => {
        e?.preventDefault();

        if (!name || !description || !price) {
            await alert({ type: "info", content: <>Por favor completa todos los campos.</>, showCancelButton: false });
            return;
        }

        createProduct({ description, name, price: Number(price) })
            .then(async () => {
                setLoading(false);
                onCancel;
                await alert({
                    type: "success",
                    content: "Producto creado correctamente.",
                });
            })
            .catch(async (error: any) => {
                setLoading(false);
                const message = error?.message || "Error al crear el producto.";
                await alert({ type: "info", content: message, showCancelButton: false });
            });

        // Reset
        setName('');
        setDescription('');
        setPrice('');
    };


    return (
        <>
            <div className="flex flex-col gap-6 p-4 pt-[0px]">
                {/* Formulario */}
                <form onSubmit={handleSubmit} className="w-full space-y-4">
                    <div className="w-full flex flex-col">
                        <label className="block text-sm font-medium text-[#253CA6] mb-1">
                            Nombre <span className="color-red">*</span>
                        </label>
                        <input
                            maxLength={10}
                            name="external"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-1 bg-gray-50 shadow-lg"
                        />

                    </div>

                     <div className="w-full flex flex-col">
                        <label className="block text-sm font-medium text-[#253CA6] mb-1">
                            Descripcion <span className="color-red">*</span>
                        </label>
                        <input
                            maxLength={10}
                            name="external"
                            type="text"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-1 bg-gray-50 shadow-lg"
                        />

                    </div>

                    <div className="w-full flex flex-col">
                        <label className="block text-sm font-medium text-[#253CA6] mb-1">
                            Precio <span className="color-red">*</span>
                        </label>
                        <input
                            maxLength={10}
                            name="external"
                            type="text"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-1 bg-gray-50 shadow-lg"
                        />

                    </div>


                </form>
            </div>

            <div className="flex gap-4 justify-center mt-2 ">
                <button
                    onClick={handleSubmit}
                    className="bg-primary cursor-pointer text-white px-6 py-3 rounded-lg font-bold h-[40px] flex justify-center items-center
         hover:bg-[#BFC8F0] hover:text-primary transition-all duration-200 shadow-md transform"
                >
                    Guardar
                </button>

                <button
                    onClick={onCancel}
                    className="bg-secondary cursor-pointer text-white px-6 py-3 rounded-lg font-bold h-[40px] flex justify-center items-center
                     transition-all duration-200 shadow-md transform"
                >
                    Cancelar
                </button>
            </div>

            {loading && <Loader />}

        </>
    );
};