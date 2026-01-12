import { FiTrendingUp, FiShoppingCart, FiUsers, FiEye } from 'react-icons/fi';
import { StatCard, RecentSales, SimpleChart } from '../../components/dashboard';
import { TiPlus } from 'react-icons/ti';
import { useState } from 'react';
import { BasicModal } from '../../components/common/modals/BasicModal';
import { NewProductForm } from '../../components/common/modals/NewProduct';
import { NewProductStoreForm } from '../../components/common/modals/NewProducStore';
import { StockForm } from '../../components/common/modals/UpdateStock';
import { SellForm } from '../../components/common/modals/UpdateSell';

export function Dashboard() {
    const [showNewProductStore, setShowNewProductStore] = useState<boolean>(false);
    const [showStockUpdate, setShowStockUpdate] = useState<boolean>(false);
    const [showSell, setShowSell] = useState<boolean>(false);
    
    // Datos de ejemplo
    const statsData = [
        {
            title: 'Ingresos Totales',
            value: '$12,450',
            change: 12.5,
            icon: <FiTrendingUp className="text-xl" />,
            color: 'blue' as const,
        },
        {
            title: 'Órdenes',
            value: '384',
            change: 8.2,
            icon: <FiShoppingCart className="text-xl" />,
            color: 'green' as const,
        },
        {
            title: 'Clientes',
            value: '1,240',
            change: 5.1,
            icon: <FiUsers className="text-xl" />,
            color: 'purple' as const,
        },
        {
            title: 'Vistas',
            value: '8,932',
            change: 15.3,
            icon: <FiEye className="text-xl" />,
            color: 'orange' as const,
        },
    ];

    const recentSalesData = [
        { product: 'Laptop Pro 15', revenue: 1200, units: 2, trend: 12 },
        { product: 'Mouse Inalámbrico', revenue: 180, units: 15, trend: -3 },
        { product: 'Teclado Mecánico', revenue: 450, units: 9, trend: 8 },
        { product: 'Monitor 4K', revenue: 800, units: 1, trend: 5 },
        { product: 'USB-C Hub', revenue: 240, units: 8, trend: -2 },
    ];

    const chartData = [
        { label: 'Enero', value: 85, maxValue: 100, color: 'bg-blue-500' },
        { label: 'Febrero', value: 72, maxValue: 100, color: 'bg-blue-500' },
        { label: 'Marzo', value: 95, maxValue: 100, color: 'bg-blue-500' },
        { label: 'Abril', value: 68, maxValue: 100, color: 'bg-blue-500' },
        { label: 'Mayo', value: 88, maxValue: 100, color: 'bg-blue-500' },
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

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Sales - Takes 2 columns on large screens */}
                <div className="lg:col-span-2">
                    <RecentSales data={recentSalesData} />
                </div>

                {/* Chart - Takes 1 column */}
                <div>
                    <SimpleChart title="Rendimiento" data={chartData} />
                </div>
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
                        onSubmit={() => setShowStockUpdate(false)}
                        onCancel={() => setShowStockUpdate(false)}
                    />
                </BasicModal>
            )}
        </div>
    );
}