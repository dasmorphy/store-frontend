import { Routes, Route } from 'react-router-dom';
import { LoginPage } from '../pages/login/Login';
import { Dashboard } from '../pages/dashboard/Dashboard';
import { Product } from '../pages/products/Product';
import { Layout } from '../components/common/layout/Layout';
import { ProductProvider } from '../contexts/productContext';
import { Store } from '../pages/store/Store';
import { StoreProvider } from '../contexts/storeContext';

export function AppRoutes() {
    return (
        <Routes>
            {/* Rutas sin Layout (Login) */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<LoginPage />} />

            {/* Rutas con Layout */}
            <Route
                path="/dashboard"
                element={
                    <Layout>
                        <Dashboard />
                    </Layout>
                }
            />
            <Route
                path="/productos"
                element={
                    <Layout>
                        <ProductProvider>
                            <Product />
                        </ProductProvider>
                    </Layout>
                }
            />
            <Route
                path="/locales"
                element={
                    <Layout>
                        <StoreProvider>
                            <Store />
                        </StoreProvider>
                    </Layout>
                }
            />
        </Routes>
    );
}
