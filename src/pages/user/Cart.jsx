import React from 'react'
import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react'
import { motion } from 'framer-motion'
import { products } from '../../utils/dummyData'

const Cart = () => {
    // Simplified cart logic using dummy data
    const cartItems = products.slice(0, 2).map(p => ({ ...p, quantity: 1 }))
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0)
    const shipping = 15.00
    const total = subtotal + shipping

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-4xl font-black mb-12">Your Shopping Bag</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                    {cartItems.length > 0 ? (
                        cartItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-6 items-center"
                            >
                                <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 text-center sm:text-left">
                                    <h3 className="text-xl font-bold mb-1">{item.name}</h3>
                                    <p className="text-slate-500 text-sm mb-4">{item.category}</p>
                                    <div className="flex items-center justify-center sm:justify-start gap-4">
                                        <div className="flex items-center border border-slate-200 rounded-xl p-0.5 bg-slate-50">
                                            <button className="p-1.5 text-slate-400 hover:text-primary transition-colors"><Minus size={16} /></button>
                                            <span className="w-8 text-center font-bold">{item.quantity}</span>
                                            <button className="p-1.5 text-slate-400 hover:text-primary transition-colors"><Plus size={16} /></button>
                                        </div>
                                        <button className="text-slate-400 hover:text-red-500 transition-colors">
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-black text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
                                    <p className="text-slate-400 text-sm">${item.price} each</p>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                            <ShoppingBag size={48} className="mx-auto text-slate-300 mb-4" />
                            <p className="text-xl font-bold text-slate-500">Your bag is empty</p>
                            <Link to="/" className="text-primary font-bold mt-4 inline-block hover:underline">Start Shopping</Link>
                        </div>
                    )}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-slate-900 text-white p-8 rounded-4xl sticky top-24 shadow-2xl shadow-slate-900/40">
                        <h2 className="text-2xl font-bold mb-8">Order Summary</h2>
                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-slate-400 uppercase tracking-widest text-xs font-bold">
                                <span>Subtotal</span>
                                <span className="text-white">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-slate-400 uppercase tracking-widest text-xs font-bold">
                                <span>Shipping Cost</span>
                                <span className="text-white">${shipping.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-slate-400 uppercase tracking-widest text-xs font-bold">
                                <span>Tax Estimate</span>
                                <span className="text-white">$0.00</span>
                            </div>
                            <div className="h-px bg-slate-800 my-4"></div>
                            <div className="flex justify-between items-end">
                                <span className="text-lg font-bold">Total Payable</span>
                                <span className="text-3xl font-black text-primary">${total.toFixed(2)}</span>
                            </div>
                        </div>

                        <button className="w-full py-5 bg-primary text-white rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all hover:-translate-y-1">
                            Checkout Now
                            <ArrowRight size={22} />
                        </button>
                        <p className="text-center text-slate-500 text-xs mt-6">
                            Secure payments powered by Stripe. Multi-currency support available.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart
