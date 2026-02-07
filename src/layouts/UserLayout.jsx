import React from 'react'
import { Outlet, Link } from 'react-router-dom'
import { ShoppingCart, User, Search, Menu } from 'lucide-react'

const UserLayout = () => {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Navbar */}
            <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-8">
                            <Link to="/" className="text-2xl font-bold bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                                E-SHOP
                            </Link>
                            <div className="hidden md:flex items-center gap-6">
                                <Link to="/" className="text-slate-600 hover:text-primary transition-colors font-medium">Home</Link>
                                <Link to="/categories" className="text-slate-600 hover:text-primary transition-colors font-medium">Categories</Link>
                                <Link to="/deals" className="text-slate-600 hover:text-primary transition-colors font-medium">Deals</Link>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="hidden sm:flex items-center bg-slate-100 rounded-full px-4 py-2 gap-2">
                                <Search size={18} className="text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    className="bg-transparent border-none outline-none text-sm w-48"
                                />
                            </div>
                            <Link to="/cart" className="relative p-2 text-slate-600 hover:text-primary transition-colors">
                                <ShoppingCart size={24} />
                                <span className="absolute top-0 right-0 bg-secondary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                                    0
                                </span>
                            </Link>
                            <Link to="/admin" className="p-2 text-slate-600 hover:text-primary transition-colors">
                                <User size={24} />
                            </Link>
                            <button className="md:hidden p-2 text-slate-600">
                                <Menu size={24} />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="flex-1">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-300 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="col-span-1 md:col-span-2">
                            <h3 className="text-2xl font-bold text-white mb-4">E-SHOP</h3>
                            <p className="text-slate-400 max-w-sm">
                                Discover the best products at unbeatable prices. Quality and customer satisfaction are our top priorities.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
                            <ul className="space-y-2">
                                <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
                                <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                                <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-white mb-4">Support</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-primary transition-colors">Shipping Policy</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Return & Refund</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm">
                        &copy; {new Date().getFullYear()} E-SHOP. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default UserLayout
