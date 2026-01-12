import { useEffect, useState } from "react";
import { BreadCrumb } from "../../components/common/breadCumb/BreadCumb";
import { PageTitle } from "../../components/common/pageTitle/PageTitle";
import { useProductContext } from "../../contexts/productContext";
import { useTable } from "react-table";
import { TiPlus } from "react-icons/ti";
import { BasicModal } from "../../components/common/modals/BasicModal";
import { NewProductForm } from "../../components/common/modals/NewProduct";

export function Product() {
    const breacumbItems = [
        { label: "Inicio", href: "/" },
        { label: "Productos", href: "#" },
    ];

    const { columns, products, fetchAllProducts } = useProductContext();
    const [showNewProduct, setShowNewProduct] = useState<boolean>(false);

    useEffect(() => {
        fetchAllProducts()
    }, []);

    const tableInstance = useTable({ columns, data: products || [] });

    const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
        tableInstance;


    return (
        <>
            <BreadCrumb items={breacumbItems} />
            <PageTitle
                title="Productos"
                description="Visualiza la información de los productos"
            />

            <div className="mt-4 px-4 sm:px-0">
                <div
                    className="flex w-full sm:w-11/12 lg:w-5/6 xl:w-[95%] mx-auto mt-9 rounded-lg"
                    style={{ flexDirection: "column" }}
                >
                    <div className="flex w-full gap-3 py-4 items-center justify-end">
                        <button
                            onClick={() => setShowNewProduct(true)}
                            className="flex px-3 items-center gap-1 py-1 font-bold text-white bg-primary rounded-sm hover:bg-[#BFC8F0] hover:text-primary transition-colors"
                        >
                            <TiPlus />
                            Agregar
                        </button>
                    </div>
                    <div className="relative flex flex-col w-full h-auto overflow-auto text-gray-700 bg-white shadow-lg shadow-[#B3C5DB80] rounded-lg">
                        <table
                            {...getTableProps()}
                            className="w-full text-left table-auto min-w-max"
                        >
                            <thead>
                                {headerGroups.map((headerGroup) => {
                                    const { key: hgKey, ...hgRest } =
                                        headerGroup.getHeaderGroupProps();
                                    return (
                                        <tr
                                            key={hgKey}
                                            {...hgRest}
                                            className="hover:bg-slate-50 border-slate-200"
                                        >
                                            {headerGroup.headers.map((column) => {
                                                const { key: thKey, ...thRest } =
                                                    column.getHeaderProps();
                                                return (
                                                    <th
                                                        key={thKey}
                                                        {...thRest}
                                                        className="p-4 px-6 border-slate-200 bg-slate-50 text-left"
                                                        style={{ color: "#051B7E" }}
                                                    >
                                                        {column.render("Header")}
                                                    </th>
                                                );
                                            })}
                                        </tr>
                                    );
                                })}
                            </thead>

                            <tbody {...getTableBodyProps()}>
                                {rows.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={columns.length}
                                            className="text-center p-4 text-primary"
                                        >
                                            No hay registros disponibles
                                        </td>
                                    </tr>
                                ) : (
                                    rows.map((row, i) => {
                                        prepareRow(row);
                                        const { key: rowKey, ...rowRest } = row.getRowProps();
                                        return (
                                            <tr
                                                key={rowKey}
                                                {...rowRest}
                                                className={i % 2 === 0 ? "bg-white" : "bg-[#E4E8FC]"} // alterna colores
                                            >
                                                {row.cells.map((cell) => {
                                                    const { key: cellKey, ...cellRest } =
                                                        cell.getCellProps();

                                                    return (
                                                        <td
                                                            key={cellKey}
                                                            {...cellRest}
                                                            className="font-light  text-left p-3 px-6"
                                                            style={{ color: "#051B7E" }}
                                                        >
                                                            {cell.render("Cell")}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {showNewProduct && (
                <BasicModal
                    onClose={() => setShowNewProduct(false)}
                    mTitle={'Agregar Producto'}
                    sTitle={'Crea un nuevo producto'}
                    mWeight="max-w-6xl"
                >
                    <NewProductForm
                        onSubmit={() => setShowNewProduct(false)}
                        onCancel={() => setShowNewProduct(false)}
                    />
                </BasicModal>
            )}
        </>
    );
}