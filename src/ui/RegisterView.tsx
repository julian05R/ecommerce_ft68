'use client';
import { validateFormRegister } from '@/lib/validate';
import { register } from '@/service/authService';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const RegisterView = () => {
    const router = useRouter();
    
    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Crear cuenta
                    </h1>
                    <p className="text-sm text-gray-600">
                        Completa el formulario para registrarte
                    </p>
                </div>
                <Formik
                    initialValues={{ 
                        email: '', 
                        password: '', 
                        name: '', 
                        address: '', 
                        phone: '' 
                    }}
                    validate={validateFormRegister}
                    onSubmit={async(values) => {
                        try {
                            await register(values);
                            alert('¡Registro exitoso! Redirigiendo al login...');
                            router.push('/login');
                        } catch (error) {
                            alert('Error al registrarse. Intenta nuevamente.');
                        }
                    }}
                >
                    {({ errors, isSubmitting }) => (
                        <Form className="mt-8 space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                    Nombre completo
                                </label>
                                <Field 
                                    type="text" 
                                    name="name"
                                    id="name"
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150"
                                    placeholder="Juan Pérez"
                                />
                                <ErrorMessage 
                                    name="name" 
                                    component="div" 
                                    className="mt-1 text-sm text-red-600"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                    Email
                                </label>
                                <Field 
                                    type="email" 
                                    name="email"
                                    id="email"
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150"
                                    placeholder="tu@email.com"
                                />
                                <ErrorMessage 
                                    name="email" 
                                    component="div" 
                                    className="mt-1 text-sm text-red-600"
                                />
                            </div>
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                    Contraseña
                                </label>
                                <Field 
                                    type="password" 
                                    name="password"
                                    id="password"
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150"
                                    placeholder="••••••••"
                                />
                                <ErrorMessage 
                                    name="password" 
                                    component="div" 
                                    className="mt-1 text-sm text-red-600"
                                />
                            </div>
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                                    Teléfono
                                </label>
                                <Field 
                                    type="text" 
                                    name="phone"
                                    id="phone"
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150"
                                    placeholder="+57 300 123 4567"
                                />
                                <ErrorMessage 
                                    name="phone" 
                                    component="div" 
                                    className="mt-1 text-sm text-red-600"
                                />
                            </div>
                            <div>
                                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                                    Dirección
                                </label>
                                <Field 
                                    type="text" 
                                    name="address"
                                    id="address"
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150"
                                    placeholder="Calle 123 #45-67"
                                />
                                <ErrorMessage 
                                    name="address" 
                                    component="div" 
                                    className="mt-1 text-sm text-red-600"
                                />
                            </div>
                            <button 
                                type="submit" 
                                disabled={
                                    isSubmitting || 
                                    Boolean(errors.email || errors.password || errors.name || errors.address || errors.phone)
                                }
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition duration-150"
                            >
                                {isSubmitting ? 'Registrando...' : 'Crear cuenta'}
                            </button>
                            <div className="text-center mt-4">
                                <p className="text-sm text-gray-600">
                                    ¿Ya tienes cuenta?{' '}
                                    <Link 
                                        href="/login" 
                                        className="font-medium text-blue-600 hover:text-blue-700 transition-colors"
                                    >
                                        Inicia sesión aquí
                                    </Link>
                                </p>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}

export default RegisterView;