"use client";
import React, { useState, useRef, useEffect } from "react";
import NotificationsDropdown from "../notifications/Notifications";
import { CiLogout } from "react-icons/ci";
import { Link } from "react-router-dom";
import { IoPerson } from "react-icons/io5";

interface NavbarProps {
    studentName?: string;
    specialty?: string;
    studentPhoto?: string;
    notificationCount?: number;
}

const Navbar: React.FC<NavbarProps> = ({
    studentName = "Daniel",
    specialty = "",
}) => {
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfileDropdown, setShowProfileDropdown] = useState(false);
    const profileDropdownRef = useRef<HTMLDivElement>(null);

    const handleProfileClick = () => {
        setShowProfileDropdown(!showProfileDropdown);
        setShowNotifications(false);
    };

    const handleCloseNotifications = () => {
        setShowNotifications(false);
    };

    const logout = async () => {
        // try {
        //     setUser(null);
        //     setToken(null);
        //     setUserAuthBack(null);

        //     await logoutBack();

        // } catch (err) {
        //     console.error("Error al hacer logout:", err);
        // } finally {
        //     if (userAuthBack?.user_role_info.role === "estudiante") {
        //         router.replace(`${API_SGA_STUDENT}/`);
        //     } else {
        //         router.replace(`${API_SGA}/`);
        //     }
        // }
    };

    const formatSpecialty = (value?: string): string => {
        if (!value) return "";
        return value.replace(/_/g, " ").toUpperCase();
    };

    // Cerrar dropdown al hacer clic fuera
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                profileDropdownRef.current &&
                !profileDropdownRef.current.contains(event.target as Node)
            ) {
                setShowProfileDropdown(false);
            }
        };

        if (showProfileDropdown) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [showProfileDropdown]);

    return (
        <>
            <nav className="fixed top-0 left-0 right-0 shadow-lg z-10">
                {/* Franja azul principal */}
                <div className="bg-primary">
                    <div className="max-w-full px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-[60px]">
                            {/* Logo - Extremo izquierdo */}
                            <div className="flex-shrink-0">
                                <Link className="flex i tems-center" to={"/"}>
                                    {/* <Image
                                        src="/assets/svg/eCampus_blanco.svg"
                                        alt="eCampus Logo"
                                        width={120}
                                        height={40}
                                        className="h-8 w-auto sm:h-10"
                                        priority
                                    /> */}
                                </Link>
                            </div>

                            {/* Centro - Vacío */}
                            <div className="flex-1"></div>

                            {/* Extremo derecho - Notificaciones y perfil de estudiante */}
                            <div className="flex items-center space-x-4">
                                {/* Icono de notificaciones */}
                                {/* <div className="relative">
                                    <button
                                        className="p-2 text-white hover:text-gray-200 focus:outline-none"
                                        onClick={handleNotificationClick}
                                    >
                                        <div className="relative bg-[#303E7E] p-2 rounded-lg">
                                            <FaBell className="text-white h-6 w-6" />
                                            {notificationCount > 0 && (
                                                <span className="absolute -top-2 -right-2 inline-flex items-center justify-center 
                                                min-w-[20px] h-5 text-xs font-bold leading-none text-white bg-[#6980E8] 
                                                rounded-full px-1">
                                                    {notificationCount > 99 ? '99+' : notificationCount}
                                                </span>
                                            )}
                                        </div>
                                    </button>
                                </div> */}

                                {/* Información del estudiante */}
                                <div className="flex items-center space-x-3">
                                    {/* Nombre y especialidad - Solo en desktop */}
                                    <div className="hidden sm:block text-right">
                                        <div className="text-sm font-medium text-white leading-tight">
                                            {studentName}
                                        </div>
                                    </div>

                                    {/* Foto del estudiante / Icono de persona con dropdown */}
                                    <div className="relative" ref={profileDropdownRef}>
                                        <button
                                            className="p-1 text-white hover:text-gray-200 focus:outline-none rounded-full"
                                            onClick={handleProfileClick}
                                        >
                                            <IoPerson className="h-8 w-8" />
                                            {/* <Image
                                                src={imageSrc}
                                                alt={`Foto de ${studentName}`}
                                                width={40}
                                                height={40}
                                                className="h-8 w-8 sm:h-10 sm:w-10 rounded-full object-cover"
                                                onError={handleImageError}
                                            /> */}
                                        </button>

                                        {/* Dropdown del perfil - Todas las pantallas */}
                                        {showProfileDropdown && (
                                            <div className="absolute right-0 top-12 w-[300px] bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                                                {/* Información del usuario en el dropdown */}
                                                <div className="px-4 py-3 border-b border-gray-100">
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {studentName}
                                                    </div>
                                                    <div className="text-xs text-gray-600 mt-1">
                                                        {formatSpecialty(specialty)}
                                                    </div>
                                                </div>

                                                {/* Botón de logout */}
                                                <button
                                                    onClick={() =>logout()}
                                                    className="w-full flex items-center px-4 py-3 text-sm text-gray-900 font-bold hover:bg-gray-50 transition-colors duration-200"
                                                >
                                                    <CiLogout className="h-4 w-4 mr-3 text-gray-900" />
                                                    Cerrar Sesión
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Componente de notificaciones separado */}
            <NotificationsDropdown
                isOpen={showNotifications}
                onClose={handleCloseNotifications}
            />
        </>
    );
};

export default Navbar;
