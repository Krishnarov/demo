import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products } from '../../utils/dummyData'
import { ShoppingCart, Star, Heart, ArrowLeft, Plus, Minus, Share2 } from 'lucide-react'
import { motion } from 'framer-motion'

const ProductDetails = () => {
    const { id } = useParams()
    const product = products.find(p => p.id === parseInt(id))
    const [quantity, setQuantity] = useState(1)

    if (!product) return <div className="p-20 text-center">Product not found</div>

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary mb-8 transition-colors font-medium">
                <ArrowLeft size={18} />
                Back to Products
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Image Gallery */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                >
                    <div className="aspect-square rounded-3xl overflow-hidden border border-slate-100 shadow-xl shadow-slate-200">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="aspect-square rounded-xl overflow-hidden border-2 border-transparent hover:border-primary transition-all cursor-pointer">
                                <img src={product.image} alt="Thumbnail" className="w-full h-full object-cover" />
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Product Info */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col"
                >
                    <div className="flex items-center justify-between mb-4">
                        <span className="px-4 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold tracking-widest uppercase">
                            {product.category}
                        </span>
                        <div className="flex items-center gap-4">
                            <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                                <Heart size={20} />
                            </button>
                            <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                                <Share2 size={20} />
                            </button>
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
                        {product.name}
                    </h1>

                    <div className="flex items-center gap-6 mb-8">
                        <div className="flex items-center gap-1 text-amber-500 font-bold">
                            {[1, 2, 3, 4, 5].map((s) => (
                                <Star key={s} size={20} fill={s <= Math.floor(product.rating) ? "currentColor" : "none"} />
                            ))}
                            <span className="ml-2 text-slate-900">{product.rating}</span>
                        </div>
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                        <span className="text-slate-500 font-medium">{product.reviews} reviews</span>
                    </div>

                    <p className="text-3xl font-black text-primary mb-8 animate-pulse-slow">
                        ${product.price}
                    </p>

                    <p className="text-slate-600 leading-relaxed text-lg mb-10">
                        {product.description}
                        <br /><br />
                        Our signature product designed for those who value both style and functionality. Every detail has been meticulously crafted to provide the best possible experience.
                    </p>

                    <div className="space-y-8 mt-auto">
                        <div className="flex items-center gap-8">
                            <span className="font-bold text-slate-800">Quantity</span>
                            <div className="flex items-center border border-slate-200 rounded-2xl p-1 bg-slate-50 shadow-inner">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-primary transition-colors"
                                >
                                    <Minus size={18} />
                                </button>
                                <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-primary transition-colors"
                                >
                                    <Plus size={18} />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <button className="py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-xl shadow-slate-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                                <ShoppingCart size={22} />
                                Add to Cart
                            </button>
                            <Link to="/cart" className="py-5 bg-primary text-white rounded-2xl font-bold text-lg flex items-center justify-center shadow-xl shadow-primary/30 hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] transition-all">
                                Buy Now
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default ProductDetails
