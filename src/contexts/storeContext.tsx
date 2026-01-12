import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";
import type { Column } from "react-table";
import { getAllStores } from "../services/store";
import type { Store } from "../models/Store";

const StoreContext = createContext<any>(null);

export function StoreProvider({ children }: any) {
  const [loading, setLoading] = useState<boolean>(false);
  const [followupSearch, setFollowupSearch] = useState<string>("");
  const [statusSearch, setStatusSearch] = useState<number | null>();
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<
    number | null
  >();

  const [isOpenTutoringModal, setIsOpenTutoringModal] =
    useState<boolean>(false);

    const [stores, setStores] = useState<Store[]>([]);

  const fetchAllStores = async () => {
    try {
      setLoading(true);
      getAllStores()
        .then((data: any) => {
            setStores(data.data || []);
            setLoading(false);
        })
        .catch((error) => {
          console.log("Ocurrió un error al obtener los locales:", error);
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
        Header: "Local",
        accessor: "name",
        Cell: ({ row }) => {
          const name = row.original.name || null;

          if (!name) {
            return "Sin registro";
          }

          return (
            <>
              <div className="flex flex-col">
                <span
                  style={{ color: "#253CA6" }}
                  className="font-bold text-lg"
                >
                  {name}
                </span>
              </div>
            </>
          );
        },
      },
      {
        Header: "Dirección",
        accessor: "address",
        Cell: ({ row }) => {
          const address = row.original.address || null;

          if (!address) {
            return "Sin registro";
          }

          return `${address}`;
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
    <StoreContext.Provider
      value={{
        breadcrumbItems,

        //Table
        columns,

        stores,
        followupSearch,
        selectedStatusFilter,
        statusSearch,
        isOpenTutoringModal,
        loading,

        setSelectedStatusFilter,
        setStatusSearch,
        setFollowupSearch,
        setIsOpenTutoringModal,

        fetchAllStores,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStoreContext = () => useContext(StoreContext);