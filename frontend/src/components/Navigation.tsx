import { Fragment } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Disclosure } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../contexts/AuthContext';

export const Navigation = () => {
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navigation = [
        { name: 'Dashboard', href: '/dashboard', requiresAuth: true },
        { name: 'Login', href: '/login', requiresAuth: false },
        { name: 'Register', href: '/register', requiresAuth: false },
    ];

    const filteredNavigation = navigation.filter(
        (item) => item.requiresAuth === isAuthenticated
    );

    return (
        <Disclosure as="nav" className="bg-indigo-600">
            {({ open }) => (
                <>
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <Link
                                        to="/"
                                        className="text-white font-bold text-xl"
                                    >
                                        Teacher Management
                                    </Link>
                                </div>
                                <div className="hidden md:block">
                                    <div className="ml-10 flex items-baseline space-x-4">
                                        {filteredNavigation.map((item) => (
                                            <Link
                                                key={item.name}
                                                to={item.href}
                                                className="text-white hover:bg-indigo-700 px-3 py-2 rounded-md text-sm font-medium"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                        {isAuthenticated && (
                                            <button
                                                onClick={handleLogout}
                                                className="text-white hover:bg-indigo-700 px-3 py-2 rounded-md text-sm font-medium"
                                            >
                                                Logout
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="-mr-2 flex md:hidden">
                                <Disclosure.Button className="inline-flex items-center justify-center rounded-md bg-indigo-600 p-2 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600">
                                    <span className="sr-only">Open main menu</span>
                                    {open ? (
                                        <XMarkIcon
                                            className="block h-6 w-6"
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        <Bars3Icon
                                            className="block h-6 w-6"
                                            aria-hidden="true"
                                        />
                                    )}
                                </Disclosure.Button>
                            </div>
                        </div>
                    </div>

                    <Disclosure.Panel className="md:hidden">
                        <div className="space-y-1 px-2 pt-2 pb-3 sm:px-3">
                            {filteredNavigation.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className="text-white hover:bg-indigo-700 block px-3 py-2 rounded-md text-base font-medium"
                                >
                                    {item.name}
                                </Link>
                            ))}
                            {isAuthenticated && (
                                <button
                                    onClick={handleLogout}
                                    className="text-white hover:bg-indigo-700 block w-full text-left px-3 py-2 rounded-md text-base font-medium"
                                >
                                    Logout
                                </button>
                            )}
                        </div>
                    </Disclosure.Panel>
                </>
            )}
        </Disclosure>
    );
};
