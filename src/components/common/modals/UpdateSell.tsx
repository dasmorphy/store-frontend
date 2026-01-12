import React, { useEffect, useState } from "react";
import { useAlert } from "../../ui/alert/AlertProvider";
import { getAllProducts, getAllProductStore, sellProductStore, stockProductStore } from "../../../services/product";
import type { Product } from "../../../models/Product";
import Loader from "../../ui/loader/loader";

interface NewProductStoreFormProps {
    onSubmit: (data: any) => void;
    onCancel?: () => void;
}

export const SellForm: React.FC<NewProductStoreFormProps> = ({
    onSubmit,
    onCancel,
}) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [productsStore, setProductsStore] = useState<any[]>([]);
    const [product_id, setProductId] = useState<number | null>(null);
    const [cantidad, setCantidad] = useState<number | null>(null);

    const { alert } = useAlert();


    useEffect(() => {
        fetchAllProducts();
    }, []);

    const fetchAllProducts = async () => {
        try {
            getAllProductStore()
                .then((data: any) => {
                    setProductsStore(data.data || []);
                })
                .catch((error) => {
                    console.log("Ocurrió un error al obtener los productos:", error);
                });
        } catch (error) {
            console.log("Ocurrió un error:", error);
        }
    };

    const handleSubmit = async (e?: React.FormEvent) => {
        e?.preventDefault();

        if (!product_id || !cantidad) {
            await alert({ type: "info", content: <>Por favor completa todos los campos.</>, showCancelButton: false });
            return;
        }

        sellProductStore({ productStoreId: product_id, quantity: cantidad })
            .then(async () => {
                setLoading(false);
                onCancel?.();
                await alert({
                    type: "success",
                    content: "Venta generada correctamente.",
                });
            })
            .catch(async (error: any) => {
                setLoading(false);
                const message = error?.message || "Error al actualizar el producto.";
                await alert({ type: "info", content: message, showCancelButton: false });
            });

        // Reset
        setProductId(null);
        setCantidad(null);
    };


    return (
        <>
            <div className="flex flex-col gap-6 p-4 pt-[0px]">
                {/* Formulario */}
                <form onSubmit={handleSubmit} className="w-full space-y-4">
                    <div className="w-full flex flex-col">
                        <label className="block text-sm font-medium text-[#253CA6] mb-1">
                            Cantidad vendida <span className="color-red">*</span>
                        </label>
                        <input
                            name="cantidad"
                            type="number"
                            value={cantidad ?? ""}
                            onChange={(e) => setCantidad(e.target.value ? Number(e.target.value) : null)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-1 bg-gray-50 shadow-lg"
                            min="0"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#253CA6] mb-1">
                            Producto <span className="color-red">*</span>
                        </label>

                        <select
                            value={product_id ?? ""}
                            onChange={(e) => setProductId(Number(e.target.value))}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 shadow-lg"
                            required
                        >
                            <option value="">Seleccionar el producto</option>
                            {productsStore.map((b) => (
                                <option key={b.idProductStore} value={b.idProductStore}>
                                    {b.product.nameProduct} - Stock Actual: {b.stock}
                                </option>
                            ))}
                        </select>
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