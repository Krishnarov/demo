import React from 'react'
import { Link } from 'react-router-dom'
import { products } from '../../utils/dummyData'
import { ShoppingCart, Star, Heart } from 'lucide-react'
import { motion } from 'framer-motion'

const Home = () => {
    return (
        <div className="pb-20">
            {/* Hero Section */}
            <section className="relative h-[500px] flex items-center overflow-hidden bg-slate-900 text-white">
                <div className="absolute inset-0 opacity-40">
                    <img
                        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80"
                        alt="Hero"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-2xl"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary font-bold text-sm mb-6 border border-primary/30">
                            NEW SEASON ARRIVAL
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
                            Upgrade Your <span className="text-primary italic">Lifestyle</span> Today.
                        </h1>
                        <p className="text-xl text-slate-300 mb-10 leading-relaxed">
                            Experience the convergence of luxury and technology. Shop our curated collection of premium essentials.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="px-8 py-4 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/30 hover:bg-primary/90 transition-all hover:-translate-y-1">
                                Shop Collection
                            </button>
                            <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-2xl font-bold hover:bg-white/20 transition-all">
                                Learn More
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Editor's Choice</h2>
                        <p className="text-slate-500">Handpicked products based on performance and design.</p>
                    </div>
                    <Link to="/products" className="text-primary font-bold hover:underline">View All Products →</Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xs hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500"
                        >
                            <div className="relative aspect-square overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-md rounded-full text-slate-400 hover:text-red-500 transition-colors shadow-lg">
                                    <Heart size={20} />
                                </button>
                                <div className="absolute inset-x-4 bottom-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-black/20">
                                        <ShoppingCart size={18} />
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">{product.category}</span>
                                    <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                                        <Star size={14} fill="currentColor" />
                                        {product.rating}
                                    </div>
                                </div>
                                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-1">
                                    <Link to={`/product/${product.id}`}>{product.name}</Link>
                                </h3>
                                <p className="text-slate-500 text-sm mb-4 line-clamp-2">{product.description}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-2xl font-black text-slate-900">${product.price}</span>
                                    <span className="text-xs text-slate-400 font-medium">{product.reviews} reviews</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Trust Badges */}
            <section className="bg-slate-100 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="p-8">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-slate-200 text-primary">
                                <ShoppingCart size={32} />
                            </div>
                            <h4 className="text-xl font-bold mb-2">Free Delivery</h4>
                            <p className="text-slate-500">On all orders over $99. Fast and secure shipping.</p>
                        </div>
                        <div className="p-8">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-slate-200 text-primary">
                                <Star size={32} />
                            </div>
                            <h4 className="text-xl font-bold mb-2">Premium Quality</h4>
                            <p className="text-slate-500">Only the finest materials and high-tier production.</p>
                        </div>
                        <div className="p-8">
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-slate-200 text-primary">
                                <Heart size={32} />
                            </div>
                            <h4 className="text-xl font-bold mb-2">24/7 Support</h4>
                            <p className="text-slate-500">We're here to help you anytime you need assistance.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
