'use client';
import { validateFormLogin } from '@/lib/validate';
import { Login } from '@/service/authService';
import { useAuth } from '@/context/AuthContext';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const LoginView = () => {
    const router = useRouter();
    const { setUserData } = useAuth();
    
    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl">
                <div className="text-center">
                    <div className="flex justify-center mb-4">
                        <img 
                            className="h-12 w-auto" 
                            src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" 
                            alt="Logo" 
                        />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Iniciar sesión
                    </h1>
                    <p className="text-sm text-gray-600">
                        Ingresa tus credenciales para continuar
                    </p>
                </div>
                <Formik
                    initialValues={{ 
                        email: '', 
                        password: ''
                    }}
                    validate={validateFormLogin}
                    onSubmit={async(values) => {
                        try {
                            const response = await Login(values);
                            setUserData(response);
                            alert('¡Bienvenido! Inicio de sesión exitoso');
                            router.push('/');
                        } catch (error) {
                            alert('Error al iniciar sesión. Verifica tus credenciales.');
                        }
                    }}
                >
                    {({ errors, touched, isSubmitting }) => (
                        <Form className="mt-8 space-y-6">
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

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input 
                                        id="remember-me" 
                                        name="remember-me" 
                                        type="checkbox" 
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                    />
                                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                                        Recordarme
                                    </label>
                                </div>

                                <div className="text-sm">
                                    <a href="#" className="font-medium text-blue-600 hover:text-blue-700 transition-colors">
                                        ¿Olvidaste tu contraseña?
                                    </a>
                                </div>
                            </div>
                            <button 
                                type="submit" 
                                disabled={
                                    isSubmitting || 
                                    Boolean(errors.email || errors.password)
                                }
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition duration-150"
                            >
                                {isSubmitting ? 'Iniciando sesión...' : 'Iniciar sesión'}
                            </button>

                            <div className="relative my-6">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-300"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-white text-gray-500">O</span>
                                </div>
                            </div>

                            <div className="text-center">
                                <p className="text-sm text-gray-600">
                                    ¿No tienes cuenta?{'/register '}
                                    <Link 
                                        href="/register" 
                                        className="font-medium text-blue-600 hover:text-blue-700 transition-colors"
                                    >
                                        Regístrate aquí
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

export default LoginView;