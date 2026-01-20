"use client";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
const DashboardView = () => {

    const {userData} = useAuth();
    

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Mi Dashboard
                </h1>
                <p className="text-gray-600 mt-2">
                    Bienvenido de nuevo, {userData?.user.name}
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-md p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">
                                Información Personal
                            </h2>
                        </div>
                        <div className="flex items-center space-x-4 mb-8 pb-8 border-b border-gray-200">
                            <div className="w-20 h-20 bg-linear-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                                {userData?.user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900">
                                    {userData?.user.name}
                                </h3>
                                <p className="text-gray-500">
                                    Cliente desde 2024
                                </p>
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="flex items-start">
                                <div className="shrink-0">
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <span className="text-xl">📧</span>
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-500">Email</p>
                                    <p className="text-gray-900 font-medium">{userData?.user.email}</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="shrink-0">
                                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                        <span className="text-xl">📱</span>
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-500">Teléfono</p>
                                    <p className="text-gray-900 font-medium">{userData?.user.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="shrink-0">
                                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                        <span className="text-xl">📍</span>
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-500">Dirección</p>
                                    <p className="text-gray-900 font-medium">{userData?.user.address}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                            ¿Necesitas ayuda?
                        </h3>
                        <p className="text-gray-600 text-sm mb-4">
                            Nuestro equipo está listo para asistirte
                        </p>
                        <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200">
                            Contactar soporte
                        </button>
                    </div>
                </div>
            </div>
        
    )
}

export default DashboardView;