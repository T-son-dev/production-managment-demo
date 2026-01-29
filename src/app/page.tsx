"use client";

import { useState } from "react";
import {
  Factory,
  Package,
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Pause,
  Play,
  Settings,
  BarChart3,
  Boxes,
  Timer,
  Activity,
  ChevronRight,
  Users,
  Wrench,
  Zap,
  Target,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  dashboardStats,
  productionOrders,
  machines,
  stockItems,
  productionHistory,
  machineEfficiency,
  operators,
} from "@/lib/data";

const statusColors = {
  running: "bg-green-500",
  idle: "bg-yellow-500",
  maintenance: "bg-blue-500",
  offline: "bg-gray-500",
};

const priorityColors = {
  low: "bg-gray-100 text-gray-600",
  medium: "bg-blue-100 text-blue-600",
  high: "bg-orange-100 text-orange-600",
  urgent: "bg-red-100 text-red-600",
};

const orderStatusColors = {
  pending: "bg-gray-100 text-gray-600",
  in_progress: "bg-blue-100 text-blue-600",
  completed: "bg-green-100 text-green-600",
  paused: "bg-yellow-100 text-yellow-600",
};

const stockStatusColors = {
  ok: "text-green-600 bg-green-50",
  low: "text-yellow-600 bg-yellow-50",
  critical: "text-red-600 bg-red-50",
  overstock: "text-blue-600 bg-blue-50",
};

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444"];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "orders" | "stock" | "time" | "machines">("dashboard");

  const activeOrders = productionOrders.filter(o => o.status === "in_progress" || o.status === "paused");
  const lowStockItems = stockItems.filter(s => s.status === "low" || s.status === "critical");
  const runningMachines = machines.filter(m => m.status === "running").length;

  const orderStatusData = [
    { name: "Completadas", value: productionOrders.filter(o => o.status === "completed").length },
    { name: "En Progreso", value: productionOrders.filter(o => o.status === "in_progress").length },
    { name: "Pendientes", value: productionOrders.filter(o => o.status === "pending").length },
    { name: "Pausadas", value: productionOrders.filter(o => o.status === "paused").length },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
                <Factory className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">ProduccionPro</h1>
                <p className="text-xs text-gray-500">Sistema de Gestion Industrial</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-green-700">Sistema Activo</span>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-2">
            {[
              { id: "dashboard", label: "Dashboard", icon: BarChart3 },
              { id: "orders", label: "Ordenes", icon: Package },
              { id: "stock", label: "Inventario", icon: Boxes },
              { id: "time", label: "Tiempos", icon: Timer },
              { id: "machines", label: "Maquinas", icon: Settings },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <KPICard
                title="Ordenes Activas"
                value={dashboardStats.inProgress}
                subtitle={`${dashboardStats.completedToday} completadas hoy`}
                icon={Package}
                color="blue"
                trend={{ value: 12, positive: true }}
              />
              <KPICard
                title="Eficiencia Global"
                value={`${dashboardStats.efficiency}%`}
                subtitle="Promedio todas las maquinas"
                icon={TrendingUp}
                color="green"
                trend={{ value: 3.2, positive: true }}
              />
              <KPICard
                title="Tasa Produccion"
                value={dashboardStats.productionRate}
                subtitle="Unidades/hora"
                icon={Zap}
                color="purple"
                trend={{ value: 5, positive: true }}
              />
              <KPICard
                title="Tasa Defectos"
                value={`${dashboardStats.defectRate}%`}
                subtitle="Ultimo mes"
                icon={AlertTriangle}
                color="orange"
                trend={{ value: 0.3, positive: false }}
              />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Production History Chart */}
              <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-semibold text-gray-900">Produccion Semanal</h3>
                    <p className="text-sm text-gray-500">Unidades producidas vs objetivo</p>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full" />
                      <span className="text-gray-600">Producido</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-gray-300 rounded-full" />
                      <span className="text-gray-600">Objetivo</span>
                    </div>
                  </div>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={productionHistory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
                      <YAxis stroke="#9ca3af" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="produced"
                        stroke="#3B82F6"
                        strokeWidth={2}
                        dot={{ fill: "#3B82F6" }}
                      />
                      <Line
                        type="monotone"
                        dataKey="target"
                        stroke="#D1D5DB"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Order Status Pie Chart */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">Estado de Ordenes</h3>
                <p className="text-sm text-gray-500 mb-4">Distribucion actual</p>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={orderStatusData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {orderStatusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {orderStatusData.map((item, index) => (
                    <div key={item.name} className="flex items-center gap-2 text-sm">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[index] }}
                      />
                      <span className="text-gray-600">{item.name}</span>
                      <span className="font-medium text-gray-900">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Active Orders */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Ordenes Activas</h3>
                  <button
                    onClick={() => setActiveTab("orders")}
                    className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    Ver todas <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  {activeOrders.slice(0, 4).map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          order.status === "in_progress" ? "bg-blue-500 animate-pulse" : "bg-yellow-500"
                        }`} />
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{order.product}</p>
                          <p className="text-xs text-gray-500">{order.orderNumber}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {order.produced}/{order.quantity}
                        </p>
                        <div className="w-20 h-1.5 bg-gray-200 rounded-full mt-1">
                          <div
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${(order.produced / order.quantity) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Machine Status */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Estado Maquinas</h3>
                  <div className="text-sm text-gray-500">
                    {runningMachines}/{machines.length} operativas
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {machines.slice(0, 6).map((machine) => (
                    <div
                      key={machine.id}
                      className="p-3 bg-gray-50 rounded-xl"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900 text-sm">{machine.name}</span>
                        <span className={`w-2 h-2 rounded-full ${statusColors[machine.status]}`} />
                      </div>
                      <p className="text-xs text-gray-500 mb-2">{machine.type}</p>
                      {machine.efficiency > 0 && (
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-gray-200 rounded-full">
                            <div
                              className={`h-full rounded-full ${
                                machine.efficiency >= 90 ? "bg-green-500" :
                                machine.efficiency >= 80 ? "bg-yellow-500" : "bg-red-500"
                              }`}
                              style={{ width: `${machine.efficiency}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium text-gray-600">
                            {machine.efficiency}%
                          </span>
                        </div>
                      )}
                      {machine.status === "maintenance" && (
                        <span className="text-xs text-blue-600 flex items-center gap-1">
                          <Wrench className="w-3 h-3" /> En mantenimiento
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Alerts Section */}
            {lowStockItems.length > 0 && (
              <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  <h3 className="font-semibold text-orange-900">Alertas de Inventario</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {lowStockItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between bg-white p-3 rounded-xl"
                    >
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.sku}</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.status === "critical" ? "bg-red-100 text-red-600" : "bg-yellow-100 text-yellow-600"
                        }`}>
                          {item.quantity} {item.unit}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "orders" && <OrdersModule />}
        {activeTab === "stock" && <StockModule />}
        {activeTab === "time" && <TimeTrackingModule />}
        {activeTab === "machines" && <MachinesModule />}
      </main>
    </div>
  );
}

function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
  trend,
}: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ElementType;
  color: "blue" | "green" | "purple" | "orange";
  trend?: { value: number; positive: boolean };
}) {
  const colorStyles = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 ${colorStyles[color]} rounded-xl flex items-center justify-center`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-medium ${
            trend.positive ? "text-green-600" : "text-red-600"
          }`}>
            {trend.positive ? (
              <ArrowUpRight className="w-3 h-3" />
            ) : (
              <ArrowDownRight className="w-3 h-3" />
            )}
            {trend.value}%
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-gray-900 mb-1">{value}</p>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
    </div>
  );
}

function OrdersModule() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Gestion de Ordenes</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Package className="w-4 h-4" />
          Nueva Orden
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">Orden</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">Producto</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">Progreso</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">Estado</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">Prioridad</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">Maquina</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">Operador</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">Fecha Entrega</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {productionOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900">{order.orderNumber}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-700">{order.product}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 bg-gray-100 rounded-full">
                        <div
                          className={`h-full rounded-full ${
                            order.produced === order.quantity ? "bg-green-500" : "bg-blue-500"
                          }`}
                          style={{ width: `${(order.produced / order.quantity) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">
                        {order.produced}/{order.quantity}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${orderStatusColors[order.status]}`}>
                      {order.status === "in_progress" ? "En Progreso" :
                       order.status === "completed" ? "Completada" :
                       order.status === "pending" ? "Pendiente" : "Pausada"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${priorityColors[order.priority]}`}>
                      {order.priority === "urgent" ? "Urgente" :
                       order.priority === "high" ? "Alta" :
                       order.priority === "medium" ? "Media" : "Baja"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{order.machine}</td>
                  <td className="px-6 py-4 text-gray-700">{order.operator}</td>
                  <td className="px-6 py-4 text-gray-700">{order.dueDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StockModule() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Control de Inventario</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Boxes className="w-4 h-4" />
          Agregar Item
        </button>
      </div>

      {/* Stock Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Items", value: stockItems.length, color: "blue" },
          { label: "Stock OK", value: stockItems.filter(s => s.status === "ok").length, color: "green" },
          { label: "Stock Bajo", value: stockItems.filter(s => s.status === "low").length, color: "yellow" },
          { label: "Critico", value: stockItems.filter(s => s.status === "critical").length, color: "red" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">SKU</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">Nombre</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">Categoria</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">Cantidad</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">Min/Max</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">Ubicacion</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-600">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {stockItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-gray-900">{item.sku}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900">{item.name}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{item.category}</td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900">{item.quantity} {item.unit}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-sm">
                    {item.minStock} - {item.maxStock}
                  </td>
                  <td className="px-6 py-4 text-gray-700">{item.location}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${stockStatusColors[item.status]}`}>
                      {item.status === "ok" ? "OK" :
                       item.status === "low" ? "Bajo" :
                       item.status === "critical" ? "Critico" : "Exceso"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function TimeTrackingModule() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Control de Tiempos</h2>
        <button className="px-4 py-2 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-colors flex items-center gap-2">
          <Play className="w-4 h-4" />
          Iniciar Registro
        </button>
      </div>

      {/* Active Time Entries */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {operators.filter(op => op.status === "active").map((operator) => (
          <div key={operator.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{operator.name}</p>
                  <p className="text-xs text-gray-500">Turno {operator.shift}</p>
                </div>
              </div>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Tiempo activo</span>
              <span className="font-mono font-medium text-gray-900">04:32:15</span>
            </div>
          </div>
        ))}
      </div>

      {/* Efficiency Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-4">Eficiencia por Maquina</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={machineEfficiency} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" domain={[0, 100]} stroke="#9ca3af" fontSize={12} />
              <YAxis dataKey="name" type="category" stroke="#9ca3af" fontSize={12} width={100} />
              <Tooltip />
              <Bar dataKey="efficiency" fill="#3B82F6" radius={[0, 4, 4, 0]} />
              <Bar dataKey="target" fill="#E5E7EB" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Time Summary Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Historial de Tiempos</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-sm text-blue-600 mb-1">Tiempo Produccion</p>
              <p className="text-2xl font-bold text-blue-900">1,290 min</p>
              <p className="text-xs text-blue-600 mt-1">Hoy</p>
            </div>
            <div className="bg-yellow-50 rounded-xl p-4">
              <p className="text-sm text-yellow-600 mb-1">Tiempo Setup</p>
              <p className="text-2xl font-bold text-yellow-900">45 min</p>
              <p className="text-xs text-yellow-600 mt-1">Hoy</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-600 mb-1">Tiempo Inactivo</p>
              <p className="text-2xl font-bold text-gray-900">85 min</p>
              <p className="text-xs text-gray-600 mt-1">Hoy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MachinesModule() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Monitoreo de Maquinas</h2>
        <div className="flex gap-2">
          {[
            { status: "running", label: "Operativa", color: "bg-green-500" },
            { status: "idle", label: "Inactiva", color: "bg-yellow-500" },
            { status: "maintenance", label: "Mant.", color: "bg-blue-500" },
            { status: "offline", label: "Offline", color: "bg-gray-500" },
          ].map((item) => (
            <div key={item.status} className="flex items-center gap-1.5 text-sm text-gray-600">
              <div className={`w-2 h-2 rounded-full ${item.color}`} />
              {item.label}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {machines.map((machine) => (
          <div key={machine.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">{machine.name}</h3>
                <p className="text-sm text-gray-500">{machine.type}</p>
              </div>
              <div className={`w-3 h-3 rounded-full ${statusColors[machine.status]}`} />
            </div>

            {machine.status === "running" && (
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-500">Eficiencia</span>
                  <span className="font-medium text-gray-900">{machine.efficiency}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full">
                  <div
                    className={`h-full rounded-full ${
                      machine.efficiency >= 90 ? "bg-green-500" :
                      machine.efficiency >= 80 ? "bg-yellow-500" : "bg-red-500"
                    }`}
                    style={{ width: `${machine.efficiency}%` }}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Orden Actual</span>
                <span className="font-medium text-gray-900">
                  {machine.currentOrder || "-"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Horas Operacion</span>
                <span className="font-medium text-gray-900">
                  {machine.operatingHours.toLocaleString()}h
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Ult. Mantenimiento</span>
                <span className="font-medium text-gray-900">{machine.lastMaintenance}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
              {machine.status === "running" ? (
                <button className="flex-1 px-3 py-2 bg-yellow-50 text-yellow-600 rounded-lg text-sm font-medium hover:bg-yellow-100 transition-colors flex items-center justify-center gap-1">
                  <Pause className="w-4 h-4" /> Pausar
                </button>
              ) : machine.status === "idle" ? (
                <button className="flex-1 px-3 py-2 bg-green-50 text-green-600 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors flex items-center justify-center gap-1">
                  <Play className="w-4 h-4" /> Iniciar
                </button>
              ) : null}
              <button className="px-3 py-2 bg-gray-50 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                <Wrench className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
