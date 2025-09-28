// Componente de header para la aplicaci n

import { Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";

// Utiliza el hook useState para controlar el estado del men  mobil
export default function Header() {
    // Estado del men  mobil, inicialmente es falso
    const [isOpen, setIsOpen] = useState(false);

    return (
        // Contenedor del header
        <header className="border-b shadow-sm">

            <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
                {/* Logo de la aplicaci n */}
                <div className="text-2xl font-bold">VueltaStore</div>

                {/* Men  desplegado para dispositivos de escritorio */}
                <nav className="hidden md:flex space-x-6">
                    {/* Enlace a la p gina de inicio */}
                    <a href="#" className="hover:text-blue-600">Inicio</a>
                    {/* Enlace a la p gina de productos */}
                    <a href="#" className="hover:text-blue-600">Productos</a>
                    {/* Enlace a la p gina de categor as */}
                    <a href="#" className="hover:text-blue-600">Categor as</a>
                    {/* Enlace a la p gina de contacto */}
                    <a href="#" className="hover:text-blue-600">Contacto</a>
                </nav>

                {/* Contenedor de iconos */}
                <div className="flex items-center space-x-4">
                    {/* Icono de carrito de compras */}
                    <ShoppingCart className="w-6 h-6 cursor-pointer" />
                    {/* Bot n para mostrar/ocultar el men  mobil */}
                    <button
                        className="md:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {/* Icono de cierre si el men  est  abierto, de lo contrario, icono de men */}
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Men  mobil, solo se muestra si el estado isOpen es verdadero */}
            {isOpen && (
                <div className="md:hidden bg-gray-50 border-t">
                    {/* Contenedor del men  mobil */}
                    <nav className="flex flex-col p-4 space-y-3">
                        {/* Enlace a la p gina de inicio */}
                        <a href="#" className="hover:text-blue-600">Inicio</a>
                        {/* Enlace a la p gina de productos */}
                        <a href="#" className="hover:text-blue-600">Productos</a>
                        {/* Enlace a la p gina de categor as */}
                        <a href="#" className="hover:text-blue-600">Categor as</a>
                        {/* Enlace a la p gina de contacto */}
                        <a href="#" className="hover:text-blue-600">Contacto</a>
                    </nav>
                </div>
            )}
        </header>
    );
}
