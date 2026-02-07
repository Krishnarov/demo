import React from 'react'
import {
    TrendingUp,
    ShoppingCart,
    Users,
    DollarSign,
    ArrowUpRight,
    ArrowDownRight,
    Package
} from 'lucide-react'
import { motion } from 'framer-motion'
import { products } from '../../utils/dummyData'

const Dashboard = () => {
    const stats = [
        { title: 'Total Revenue', value: '$24,560.00', icon: DollarSign, change: '+12.5%', isPositive: true },
        { title: 'Total Orders', value: '356', icon: ShoppingCart, change: '+5.2%', isPositive: true },
        { title: 'Active Customers', value: '1,240', icon: Users, change: '-2.4%', isPositive: false },
        { title: 'Avg. Order Value', value: '$68.90', icon: TrendingUp, change: '+8.1%', isPositive: true },
    ]

    return (
        <div className="space-y-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200 transition-all group"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-slate-50 text-slate-400 rounded-2xl group-hover:bg-primary group-hover:text-white transition-colors">
                                <stat.icon size={24} />
                            </div>
                            <div className={`flex items-center gap-1 text-sm font-bold ${stat.isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
                                {stat.change}
                                {stat.isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                            </div>
                        </div>
                        <p className="text-slate-500 text-sm font-medium mb-1 tracking-wide uppercase">{stat.title}</p>
                        <h3 className="text-3xl font-black text-slate-800 tracking-tight">{stat.value}</h3>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Orders */}
                <div className="lg:col-span-2 bg-white rounded-4xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
                    <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                        <h3 className="text-xl font-bold">Recent Orders</h3>
                        <button className="text-primary font-bold text-sm hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50/50">
                                    <th className="px-8 py-4 text-slate-400 text-xs font-bold uppercase tracking-widest">Order ID</th>
                                    <th className="px-8 py-4 text-slate-400 text-xs font-bold uppercase tracking-widest">Customer</th>
                                    <th className="px-8 py-4 text-slate-400 text-xs font-bold uppercase tracking-widest">Amount</th>
                                    <th className="px-8 py-4 text-slate-400 text-xs font-bold uppercase tracking-widest">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <tr key={i} className="hover:bg-slate-50/30 transition-colors cursor-pointer">
                                        <td className="px-8 py-6 font-bold text-slate-800">#ORD-00{i}293</td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold">JD</div>
                                                <span className="font-medium">John Doe</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 font-bold">$189.00</td>
                                        <td className="px-8 py-6">
                                            <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold ring-1 ring-emerald-600/10 uppercase tracking-tighter">Completed</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Top Products */}
                <div className="bg-white rounded-4xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
                    <div className="p-8 border-b border-slate-50">
                        <h3 className="text-xl font-bold">Top Selling Products</h3>
                    </div>
                    <div className="p-6 space-y-6">
                        {products.slice(0, 4).map((product) => (
                            <div key={product.id} className="flex items-center gap-4 group">
                                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-50 ring-1 ring-slate-100">
                                    <img src={product.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-bold text-slate-800 line-clamp-1">{product.name}</p>
                                    <p className="text-slate-400 text-xs font-medium">42 units sold</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-emerald-500">$5,420</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-auto p-6 bg-slate-50/50">
                        <button className="w-full py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold text-sm shadow-sm hover:bg-slate-50 transition-colors">
                            Inventory Report
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
