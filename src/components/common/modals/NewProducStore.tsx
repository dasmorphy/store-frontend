import React, { useEffect, useState } from "react";
import { useAlert } from "../../ui/alert/AlertProvider";
import { getAllStores } from "../../../services/store";
import type { Store } from "../../../models/Store";
import { createProductStore, getAllProducts } from "../../../services/product";
import type { Product } from "../../../models/Product";
import Loader from "../../ui/loader/loader";

interface NewProductStoreFormProps {
    onSubmit: (data: any) => void;
    onCancel?: () => void;
}

export const NewProductStoreForm: React.FC<NewProductStoreFormProps> = ({
    onSubmit,
    onCancel,
}) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [stores, setStores] = useState<Store[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [store_id, setStoreId] = useState<number | null>(null);
    const [product_id, setProductId] = useState<number | null>(null);
    const [stock, setStock] = useState("");

    const { alert } = useAlert();


    useEffect(() => {
        fetchAllStores();
        fetchAllProducts();
    }, []);

    const fetchAllStores = async () => {
        try {
            getAllStores()
                .then((data: any) => {
                    setStores(data.data || []);
                })
                .catch((error) => {
                    console.log("Ocurrió un error al obtener los locales:", error);
                });
        } catch (error) {
            console.log("Ocurrió un error:", error);
        }
    };

    const fetchAllProducts = async () => {
        try {
            getAllProducts()
                .then((data: any) => {
                    setProducts(data.data || []);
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

        if (!product_id || !store_id || !stock) {
            await alert({ type: "info", content: <>Por favor completa todos los campos.</>, showCancelButton: false });
            return;
        }

        createProductStore({ storeId: store_id, productId: product_id, stock })
            .then(async () => {
                setLoading(false);
                onCancel;
                await alert({
                    type: "success",
                    content: "Producto en local creado correctamente.",
                });
            })
            .catch(async (error: any) => {
                setLoading(false);
                const message = error?.message || "Error al crear el producto en el local.";
                await alert({ type: "info", content: message, showCancelButton: false });
            });

        // Reset
        setProductId(null);
        setStoreId(null);
        setStock('');
    };


    return (
        <>
            <div className="flex flex-col gap-6 p-4 pt-[0px]">
                {/* Formulario */}
                <form onSubmit={handleSubmit} className="w-full space-y-4">
                    <div className="w-full flex flex-col">
                        <label className="block text-sm font-medium text-[#253CA6] mb-1">
                            Stock <span className="color-red">*</span>
                        </label>
                        <input
                            maxLength={10}
                            name="external"
                            type="text"
                            value={stock}
                            onChange={(e) => setStock(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-1 bg-gray-50 shadow-lg"
                        />

                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#253CA6] mb-1">
                            Productos <span className="color-red">*</span>
                        </label>

                        <select
                            value={product_id ?? ""}
                            onChange={(e) => setProductId(Number(e.target.value))}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 shadow-lg"
                            required
                        >
                            <option value="">Seleccionar el producto</option>
                            {products.map((b) => (
                                <option key={b.idProduct} value={b.idProduct}>
                                    {b.nameProduct}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#253CA6] mb-1">
                            Locales <span className="color-red">*</span>
                        </label>

                        <select
                            value={store_id ?? ""}
                            onChange={(e) => setStoreId(Number(e.target.value))}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 shadow-lg"
                            required
                        >
                            <option value="">Seleccionar el local</option>
                            {stores.map((b) => (
                                <option key={b.idStore} value={b.idStore}>
                                    {b.name}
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