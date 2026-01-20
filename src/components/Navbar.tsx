"use client";
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

function Navbar() {
    const { userData, handleLogout } = useAuth();

    return (
        <header className="w-full bg-white border-b border-gray-200 shadow-sm">
            <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                            <img 
                                className="h-8 w-auto" 
                                src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" 
                                alt="Logo" 
                            />
                            <span className="text-xl font-bold text-gray-900">Store</span>
                        </Link>
                    </div>
                    <div >
                        {userData?.token ? (
                            <>
                                <Link 
                                    href="/dashboard" 
                                    className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                                >
                                    👤 Dashboard
                                </Link>

                                <Link 
                                    href="/cart" 
                                    className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors relative"
                                >
                                    🛒 Carrito
                                
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                                >
                                    🚪 Cerrar sesión
                                </button>
                            </>
                        ) : (
                            <Link 
                                href="/login"
                                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-all duration-200"
                            >
                                Iniciar sesión
                            </Link>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;