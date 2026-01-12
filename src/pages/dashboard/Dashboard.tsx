import { FiTrendingUp, FiShoppingCart, FiUsers, FiEye } from 'react-icons/fi';
import { StatCard } from '../../components/dashboard';
import { TiPlus } from 'react-icons/ti';
import { useEffect, useState } from 'react';
import { BasicModal } from '../../components/common/modals/BasicModal';
import { NewProductStoreForm } from '../../components/common/modals/NewProducStore';
import { StockForm } from '../../components/common/modals/UpdateStock';
import { SellForm } from '../../components/common/modals/UpdateSell';
import { getAllProducts, getAllProductStore } from '../../services/product';
import { getAllStores } from '../../services/store';
import type { Store } from '../../models/Store';

export function Dashboard() {
    const [showNewProductStore, setShowNewProductStore] = useState<boolean>(false);
    const [showStockUpdate, setShowStockUpdate] = useState<boolean>(false);
    const [showSell, setShowSell] = useState<boolean>(false);
    const [products, setProducts] = useState<any[]>([]);
    const [stores, setStores] = useState<Store[]>([]);
    const [productStores, setProductStores] = useState<any[]>([]);

    useEffect(() => {
        fetchAllProducts()
        fetchAllStores()
        fetchAllProductsStores()
    }, []);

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

    const fetchAllProductsStores = async () => {
        try {
          getAllProductStore()
            .then((data: any) => {
                setProductStores(data.data || []);
            })
            .catch((error) => {
              console.log("Ocurrió un error al obtener los locales:", error);
            });
        } catch (error) {
          console.log("Ocurrió un error:", error);
        }
    };

    const getTotalStock = (items: any[]): number => {
  return items.reduce((total, item) => {
    return total + (item.stock || 0);
  }, 0);
};
    const totalStock = getTotalStock(productStores);

    const statsData = [
        {
            title: 'Productos Totales',
            value: products?.length?.toString(),
            change: 12.5,
            icon: <FiTrendingUp className="text-xl" />,
            color: 'blue' as const,
        },
        {
            title: 'Locales Totales',
            value: stores?.length?.toString(),
            change: 8.2,
            icon: <FiShoppingCart className="text-xl" />,
            color: 'green' as const,
        },
        {
            title: 'Stock Totales',
            value: totalStock?.toString(),
            change: 8.2,
            icon: <FiShoppingCart className="text-xl" />,
            color: 'green' as const,
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-2">Bienvenido de vuelta, administrador</p>
            </div>

            <div className="flex w-full gap-3 pb-4 items-center justify-end">
                <button
                    onClick={() => setShowNewProductStore(true)}
                    className="flex cursor-pointer px-3 items-center gap-1 py-1 font-bold text-white bg-primary rounded-sm hover:bg-[#BFC8F0] hover:text-primary transition-colors"
                >
                    <TiPlus />
                    Agregar Producto en local
                </button>

                <button
                    onClick={() => setShowStockUpdate(true)}
                    className="flex cursor-pointer px-3 items-center gap-1 py-1 font-bold text-white bg-primary rounded-sm hover:bg-[#BFC8F0] hover:text-primary transition-colors"
                >
                    Actualizacion de stock
                </button>

                <button
                    onClick={() => setShowSell(true)}
                    className="flex cursor-pointer px-3 items-center gap-1 py-1 font-bold text-white bg-primary rounded-sm hover:bg-[#BFC8F0] hover:text-primary transition-colors"
                >
                    Generar venta
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statsData.map((stat, index) => (
                    <StatCard
                        key={index}
                        title={stat.title}
                        value={stat.value}
                        change={stat.change}
                        icon={stat.icon}
                        color={stat.color}
                    />
                ))}
            </div>

            {showNewProductStore && (
                <BasicModal
                    onClose={() => setShowNewProductStore(false)}
                    mTitle={'Agregar Producto en local'}
                    sTitle={'Crea un nuevo producto en local'}
                    mWeight="max-w-6xl"
                >
                    <NewProductStoreForm
                        onSubmit={() => setShowNewProductStore(false)}
                        onCancel={() => setShowNewProductStore(false)}
                    />
                </BasicModal>
            )}

            {showStockUpdate && (
                <BasicModal
                    onClose={() => setShowStockUpdate(false)}
                    mTitle={'Actualizar Stock'}
                    sTitle={'Actualiza el stock de productos'}
                    mWeight="max-w-6xl"
                >
                    <StockForm
                        onSubmit={() => setShowStockUpdate(false)}
                        onCancel={() => setShowStockUpdate(false)}
                    />
                </BasicModal>
            )}

            {showSell && (
                <BasicModal
                    onClose={() => setShowSell(false)}
                    mTitle={'Generar venta'}
                    sTitle={'Nueva venta de productos'}
                    mWeight="max-w-6xl"
                >
                    <SellForm
                        onSubmit={() => setShowSell(false)}
                        onCancel={() => setShowSell(false)}
                    />
                </BasicModal>
            )}
        </div>
    );
}