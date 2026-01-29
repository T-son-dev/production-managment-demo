// Production Management System - Sample Data

export interface ProductionOrder {
  id: string;
  orderNumber: string;
  product: string;
  quantity: number;
  produced: number;
  status: 'pending' | 'in_progress' | 'completed' | 'paused';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  startDate: string;
  dueDate: string;
  machine: string;
  operator: string;
  estimatedTime: number; // hours
  actualTime: number; // hours
}

export interface StockItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  minStock: number;
  maxStock: number;
  unit: string;
  location: string;
  lastUpdated: string;
  status: 'ok' | 'low' | 'critical' | 'overstock';
}

export interface Machine {
  id: string;
  name: string;
  type: string;
  status: 'running' | 'idle' | 'maintenance' | 'offline';
  efficiency: number;
  currentOrder: string | null;
  operatingHours: number;
  lastMaintenance: string;
}

export interface TimeEntry {
  id: string;
  orderId: string;
  operator: string;
  machine: string;
  startTime: string;
  endTime: string | null;
  duration: number; // minutes
  type: 'production' | 'setup' | 'maintenance' | 'break';
}

export interface DashboardStats {
  totalOrders: number;
  completedToday: number;
  inProgress: number;
  efficiency: number;
  productionRate: number;
  defectRate: number;
}

// Sample Production Orders
export const productionOrders: ProductionOrder[] = [
  {
    id: 'PO-001',
    orderNumber: 'ORD-2026-0142',
    product: 'Engranaje de Transmision A-50',
    quantity: 500,
    produced: 342,
    status: 'in_progress',
    priority: 'high',
    startDate: '2026-01-28',
    dueDate: '2026-01-30',
    machine: 'CNC-001',
    operator: 'Carlos Mendez',
    estimatedTime: 24,
    actualTime: 16.5,
  },
  {
    id: 'PO-002',
    orderNumber: 'ORD-2026-0143',
    product: 'Eje de Precision B-25',
    quantity: 200,
    produced: 200,
    status: 'completed',
    priority: 'medium',
    startDate: '2026-01-27',
    dueDate: '2026-01-29',
    machine: 'TORNO-002',
    operator: 'Maria Garcia',
    estimatedTime: 12,
    actualTime: 11.2,
  },
  {
    id: 'PO-003',
    orderNumber: 'ORD-2026-0144',
    product: 'Placa Base C-100',
    quantity: 1000,
    produced: 0,
    status: 'pending',
    priority: 'low',
    startDate: '2026-01-30',
    dueDate: '2026-02-05',
    machine: 'FRESADORA-001',
    operator: 'Sin asignar',
    estimatedTime: 40,
    actualTime: 0,
  },
  {
    id: 'PO-004',
    orderNumber: 'ORD-2026-0145',
    product: 'Componente Hidraulico H-75',
    quantity: 150,
    produced: 89,
    status: 'paused',
    priority: 'urgent',
    startDate: '2026-01-26',
    dueDate: '2026-01-29',
    machine: 'CNC-002',
    operator: 'Juan Rodriguez',
    estimatedTime: 18,
    actualTime: 10.5,
  },
  {
    id: 'PO-005',
    orderNumber: 'ORD-2026-0146',
    product: 'Soporte Estructural S-30',
    quantity: 300,
    produced: 156,
    status: 'in_progress',
    priority: 'medium',
    startDate: '2026-01-28',
    dueDate: '2026-02-01',
    machine: 'SOLDADORA-001',
    operator: 'Ana Martinez',
    estimatedTime: 20,
    actualTime: 9.8,
  },
  {
    id: 'PO-006',
    orderNumber: 'ORD-2026-0147',
    product: 'Valvula Industrial V-40',
    quantity: 250,
    produced: 250,
    status: 'completed',
    priority: 'high',
    startDate: '2026-01-25',
    dueDate: '2026-01-28',
    machine: 'CNC-003',
    operator: 'Roberto Silva',
    estimatedTime: 15,
    actualTime: 14.2,
  },
];

// Sample Stock Items
export const stockItems: StockItem[] = [
  {
    id: 'STK-001',
    sku: 'MAT-ACERO-001',
    name: 'Acero Inoxidable 304',
    category: 'Materia Prima',
    quantity: 2500,
    minStock: 1000,
    maxStock: 5000,
    unit: 'kg',
    location: 'Almacen A-1',
    lastUpdated: '2026-01-29T10:30:00',
    status: 'ok',
  },
  {
    id: 'STK-002',
    sku: 'MAT-ALUM-001',
    name: 'Aluminio 6061',
    category: 'Materia Prima',
    quantity: 350,
    minStock: 500,
    maxStock: 2000,
    unit: 'kg',
    location: 'Almacen A-2',
    lastUpdated: '2026-01-29T09:15:00',
    status: 'low',
  },
  {
    id: 'STK-003',
    sku: 'COMP-ENG-001',
    name: 'Engranaje Estandar 50mm',
    category: 'Componentes',
    quantity: 45,
    minStock: 100,
    maxStock: 500,
    unit: 'unidades',
    location: 'Almacen B-1',
    lastUpdated: '2026-01-29T08:45:00',
    status: 'critical',
  },
  {
    id: 'STK-004',
    sku: 'CONS-ACEITE-001',
    name: 'Aceite Industrial ISO 68',
    category: 'Consumibles',
    quantity: 180,
    minStock: 50,
    maxStock: 200,
    unit: 'litros',
    location: 'Almacen C-1',
    lastUpdated: '2026-01-29T11:00:00',
    status: 'ok',
  },
  {
    id: 'STK-005',
    sku: 'HERR-BROCA-001',
    name: 'Broca HSS 10mm',
    category: 'Herramientas',
    quantity: 25,
    minStock: 20,
    maxStock: 100,
    unit: 'unidades',
    location: 'Taller Principal',
    lastUpdated: '2026-01-28T16:30:00',
    status: 'ok',
  },
  {
    id: 'STK-006',
    sku: 'MAT-COBRE-001',
    name: 'Tubo de Cobre 1/2"',
    category: 'Materia Prima',
    quantity: 850,
    minStock: 200,
    maxStock: 800,
    unit: 'metros',
    location: 'Almacen A-3',
    lastUpdated: '2026-01-29T07:20:00',
    status: 'overstock',
  },
];

// Sample Machines
export const machines: Machine[] = [
  {
    id: 'MCH-001',
    name: 'CNC-001',
    type: 'Centro de Mecanizado CNC',
    status: 'running',
    efficiency: 94.5,
    currentOrder: 'PO-001',
    operatingHours: 12450,
    lastMaintenance: '2026-01-15',
  },
  {
    id: 'MCH-002',
    name: 'CNC-002',
    type: 'Centro de Mecanizado CNC',
    status: 'maintenance',
    efficiency: 0,
    currentOrder: null,
    operatingHours: 8920,
    lastMaintenance: '2026-01-29',
  },
  {
    id: 'MCH-003',
    name: 'TORNO-002',
    type: 'Torno CNC',
    status: 'idle',
    efficiency: 0,
    currentOrder: null,
    operatingHours: 15680,
    lastMaintenance: '2026-01-20',
  },
  {
    id: 'MCH-004',
    name: 'FRESADORA-001',
    type: 'Fresadora Universal',
    status: 'running',
    efficiency: 87.2,
    currentOrder: 'PO-005',
    operatingHours: 22100,
    lastMaintenance: '2026-01-10',
  },
  {
    id: 'MCH-005',
    name: 'SOLDADORA-001',
    type: 'Robot de Soldadura',
    status: 'running',
    efficiency: 91.8,
    currentOrder: 'PO-005',
    operatingHours: 6540,
    lastMaintenance: '2026-01-22',
  },
  {
    id: 'MCH-006',
    name: 'CNC-003',
    type: 'Centro de Mecanizado CNC',
    status: 'idle',
    efficiency: 0,
    currentOrder: null,
    operatingHours: 10230,
    lastMaintenance: '2026-01-18',
  },
];

// Sample Time Entries
export const timeEntries: TimeEntry[] = [
  {
    id: 'TE-001',
    orderId: 'PO-001',
    operator: 'Carlos Mendez',
    machine: 'CNC-001',
    startTime: '2026-01-29T06:00:00',
    endTime: null,
    duration: 240,
    type: 'production',
  },
  {
    id: 'TE-002',
    orderId: 'PO-001',
    operator: 'Carlos Mendez',
    machine: 'CNC-001',
    startTime: '2026-01-28T14:00:00',
    endTime: '2026-01-28T22:00:00',
    duration: 480,
    type: 'production',
  },
  {
    id: 'TE-003',
    orderId: 'PO-005',
    operator: 'Ana Martinez',
    machine: 'SOLDADORA-001',
    startTime: '2026-01-29T07:00:00',
    endTime: null,
    duration: 180,
    type: 'production',
  },
  {
    id: 'TE-004',
    orderId: 'PO-004',
    operator: 'Juan Rodriguez',
    machine: 'CNC-002',
    startTime: '2026-01-28T06:00:00',
    endTime: '2026-01-28T12:30:00',
    duration: 390,
    type: 'production',
  },
  {
    id: 'TE-005',
    orderId: 'PO-002',
    operator: 'Maria Garcia',
    machine: 'TORNO-002',
    startTime: '2026-01-29T06:00:00',
    endTime: '2026-01-29T09:00:00',
    duration: 45,
    type: 'setup',
  },
];

// Production data for charts (last 7 days)
export const productionHistory = [
  { date: '23 Ene', produced: 145, target: 150, defects: 3 },
  { date: '24 Ene', produced: 162, target: 150, defects: 2 },
  { date: '25 Ene', produced: 138, target: 150, defects: 5 },
  { date: '26 Ene', produced: 155, target: 150, defects: 1 },
  { date: '27 Ene', produced: 171, target: 150, defects: 4 },
  { date: '28 Ene', produced: 148, target: 150, defects: 2 },
  { date: '29 Ene', produced: 89, target: 150, defects: 1 },
];

// Efficiency by machine
export const machineEfficiency = [
  { name: 'CNC-001', efficiency: 94.5, target: 90 },
  { name: 'CNC-002', efficiency: 0, target: 90 },
  { name: 'TORNO-002', efficiency: 88.2, target: 85 },
  { name: 'FRESADORA-001', efficiency: 87.2, target: 85 },
  { name: 'SOLDADORA-001', efficiency: 91.8, target: 88 },
  { name: 'CNC-003', efficiency: 92.1, target: 90 },
];

// Dashboard stats
export const dashboardStats: DashboardStats = {
  totalOrders: 24,
  completedToday: 3,
  inProgress: 8,
  efficiency: 91.2,
  productionRate: 156,
  defectRate: 1.8,
};

// Operators
export const operators = [
  { id: 'OP-001', name: 'Carlos Mendez', shift: 'Manana', status: 'active' },
  { id: 'OP-002', name: 'Maria Garcia', shift: 'Manana', status: 'active' },
  { id: 'OP-003', name: 'Juan Rodriguez', shift: 'Tarde', status: 'break' },
  { id: 'OP-004', name: 'Ana Martinez', shift: 'Manana', status: 'active' },
  { id: 'OP-005', name: 'Roberto Silva', shift: 'Noche', status: 'offline' },
];
