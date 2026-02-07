import React from 'react'
import { Plus, Search, Filter, MoreVertical, Edit2, Trash2, ExternalLink } from 'lucide-react'
import { products } from '../../utils/dummyData'
import { motion } from 'framer-motion'

const Products = () => {
    return (
        <div className="space-y-8">
            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search products by name, ID or category..."
                        className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                    />
                </div>
                <div className="flex items-center gap-4 w-full sm:w-auto">
                    <button className="flex-1 sm:flex-none px-6 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors shadow-sm">
                        <Filter size={18} />
                        Filter
                    </button>
                    <button className="flex-1 sm:flex-none px-8 py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-primary/30 hover:bg-primary/90 transition-all hover:-translate-y-1">
                        <Plus size={20} />
                        Add Product
                    </button>
                </div>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-4xl border border-slate-100 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50">
                                <th className="px-8 py-5 text-slate-400 text-xs font-bold uppercase tracking-widest">Product</th>
                                <th className="px-8 py-5 text-slate-400 text-xs font-bold uppercase tracking-widest">Category</th>
                                <th className="px-8 py-5 text-slate-400 text-xs font-bold uppercase tracking-widest">Price</th>
                                <th className="px-8 py-5 text-slate-400 text-xs font-bold uppercase tracking-widest">Stock</th>
                                <th className="px-8 py-5 text-slate-400 text-xs font-bold uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {products.map((product, index) => (
                                <motion.tr
                                    key={product.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="hover:bg-slate-50/50 transition-colors group"
                                >
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 group-hover:scale-105 transition-transform">
                                                <img src={product.image} alt="" className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800 line-clamp-1">{product.name}</p>
                                                <p className="text-slate-400 text-xs font-medium uppercase tracking-tighter">SKU: PROD-{product.id}00X</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-black uppercase tracking-widest ring-1 ring-slate-200">
                                            {product.category}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 font-black text-slate-800">${product.price}</td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-sm shadow-emerald-200"></div>
                                            <span className="font-bold text-sm">24 In Stock</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all">
                                                <Edit2 size={18} />
                                            </button>
                                            <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="mt-auto border-t border-slate-50 p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-slate-400">Showing <span className="text-slate-800 font-bold">1 to 6</span> of <span className="text-slate-800 font-bold">24</span> results</p>
                    <div className="flex items-center gap-2">
                        <button className="px-4 py-2 text-slate-400 font-bold text-sm hover:text-primary disabled:opacity-50" disabled>Previous</button>
                        <div className="flex items-center gap-1">
                            <button className="w-10 h-10 bg-primary text-white rounded-xl font-bold text-sm shadow-lg shadow-primary/20">1</button>
                            <button className="w-10 h-10 hover:bg-slate-50 rounded-xl font-bold text-sm text-slate-600">2</button>
                            <button className="w-10 h-10 hover:bg-slate-50 rounded-xl font-bold text-sm text-slate-600">3</button>
                        </div>
                        <button className="px-4 py-2 text-secondary font-bold text-sm hover:underline">Next</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Products
