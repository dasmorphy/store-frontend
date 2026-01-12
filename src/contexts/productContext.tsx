import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";
import type { Column } from "react-table";
import { getAllProducts } from "../services/product";

const ProductContext = createContext<any>(null);

export function ProductProvider({ children }: any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [followupSearch, setFollowupSearch] = useState<string>("");
  const [statusSearch, setStatusSearch] = useState<number | null>();
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<
    number | null
  >();

  const [isOpenTutoringModal, setIsOpenTutoringModal] =
    useState<boolean>(false);

    const [products, setProducts] = useState<any[]>([]);

  const fetchAllProducts = async () => {
    try {
      setLoading(true);
      getAllProducts()
        .then((data: any) => {
            setProducts(data.data || []);
            setLoading(false);
        })
        .catch((error) => {
          console.log("Ocurrió un error al obtener los productos:", error);
          setLoading(false);
        });
    } catch (error) {
      console.log("Ocurrió un error:", error);
    }
  };

  const breadcrumbItems = [
    { label: "Inicio", href: "/" },
    { label: "Analistas", href: "/" },
    { label: "Adaptaciones Curriculares", href: "#" },
  ];

  const columns: Column<any>[] = useMemo(
    () => [
      {
        Header: "Producto",
        accessor: "product_name",
        Cell: ({ row }) => {
          const nameProduct = row.original.nameProduct || null;

          if (!nameProduct) {
            return "Sin registro";
          }

          return (
            <>
              <div className="flex flex-col">
                <span
                  style={{ color: "#253CA6" }}
                  className="font-bold text-lg"
                >
                  {nameProduct}
                </span>
              </div>
            </>
          );
        },
      },
      {
        Header: "Descripción",
        accessor: "description",
        Cell: ({ row }) => {
          const description = row.original.description || null;

          if (!description) {
            return "Sin registro";
          }

          return `${description}`;
        },
      },
      {
        Header: "Precio",
        accessor: "price",
        Cell: ({ row }) => {
          const price = row.original.price || null;

          if (!price) {
            return "Sin registro";
          }

          return `${price}`;
        },
      }
    ],
    []
  );

  return (
    <ProductContext.Provider
      value={{
        breadcrumbItems,

        //Table
        columns,

        products,
        followupSearch,
        selectedStatusFilter,
        statusSearch,
        isOpenTutoringModal,
        loading,

        setSelectedStatusFilter,
        setStatusSearch,
        setFollowupSearch,
        setIsOpenTutoringModal,

        fetchAllProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export const useProductContext = () => useContext(ProductContext);