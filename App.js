```react
import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard, Monitor, Printer, Shirt, Camera, GraduationCap, Scissors,
  Wallet, Package, Users, Megaphone, Sparkles, Bell, Search, Sun, Moon,
  Plus, CheckCircle2, Clock, AlertTriangle, FileText, Download, Trash2,
  Edit3, Eye, Lock, LogOut, Menu, X, ChevronRight, TrendingUp, TrendingDown,
  DollarSign, CreditCard, Smartphone, Calendar, Award, BookOpen, UserCheck,
  ShieldCheck, ExternalLink, RefreshCw, Send, SlidersHorizontal, Building2
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, PieChart, Pie, Cell, Legend
} from 'recharts';

// ============================================================================
// UTILITAIRES & FORMATAGE (CONGO-BRAZZAVILLE / FCFA)
// ============================================================================
const formatFCFA = (amount) => {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('fr-FR').format(Math.round(num)) + ' FCFA';
};

const generateId = (prefix) => {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${new Date().getFullYear().toString().slice(-2)}${rand}`;
};

const todayISO = () => new Date().toISOString().split('T')[0];

// ============================================================================
// DONNÉES INITIALES RÉALISTES (POINTE-NOIRE, CONGO-BRAZZAVILLE)
// ============================================================================
const INITIAL_DATA = {
  orders: [
    {
      id: 'CMD-264102',
      pole: 'imprimerie',
      poleLabel: 'Photocopie & Imprimerie',
      clientName: 'Cabinet Juridique Mavoungou',
      clientPhone: '+242 06 612 34 56',
      description: 'Impression dossier appel d\'offres (140 pages couleur + reliure spirale)',
      pages: 140,
      unitPrice: 250,
      totalAmount: 35000,
      paidAmount: 35000,
      paymentMethod: 'MTN MoMo',
      status: 'Livré',
      date: todayISO(),
      details: { type: 'Couleur + Reliure', format: 'A4' }
    },
    {
      id: 'CMD-264103',
      pole: 'flocage',
      poleLabel: 'Flocage & Personnalisation',
      clientName: 'Association Jeunesse Loandjili',
      clientPhone: '+242 05 543 21 98',
      description: 'Flocage 25 Tee-shirts événement sportif (Logo poitrine + dos)',
      quantity: 25,
      unitPrice: 3500,
      totalAmount: 87500,
      paidAmount: 50000,
      paymentMethod: 'Airtel Money',
      status: 'En production',
      deliveryDate: '2026-12-06',
      date: todayISO(),
      details: { support: 'Tee-shirt Coton Premium', maquette: 'logo_jeunesse_pnr.png' }
    },
    {
      id: 'CMD-264104',
      pole: 'cyber',
      poleLabel: 'Cybercafé & Informatique',
      clientName: 'Jean-Baptiste Makosso',
      clientPhone: '+242 06 889 10 22',
      description: 'Saisie mémoire de fin de cycle + mise en page complète (45 pages)',
      totalAmount: 22500,
      paidAmount: 15000,
      paymentMethod: 'Espèces',
      status: 'Terminé',
      date: todayISO(),
      details: { service: 'Saisie & Mise en page', duree: '3h30' }
    },
    {
      id: 'CMD-264105',
      pole: 'photo',
      poleLabel: 'Photographie & Portraits',
      clientName: 'Mlle Grâce Nkouka',
      clientPhone: '+242 06 901 44 77',
      description: 'Shooting Studio Portrait Pro + 10 photos retouchées HD + Tirage 15x21',
      totalAmount: 30000,
      paidAmount: 30000,
      paymentMethod: 'MTN MoMo',
      status: 'Livré',
      galleryCode: 'GRACE-2026',
      date: '2026-12-02',
      details: { formule: 'Pack Studio VIP', format: 'Numérique HD + 15x21' }
    },
    {
      id: 'CMD-264106',
      pole: 'coiffure',
      poleLabel: 'Salon de Coiffure',
      clientName: 'Patience Babela',
      clientPhone: '+242 05 711 88 33',
      description: 'Tresses américaines + Soin capillaire profond (Coiffeuse: Syntia)',
      totalAmount: 18000,
      paidAmount: 18000,
      paymentMethod: 'Espèces',
      status: 'Livré',
      barber: 'Syntia M.',
      commissionRate: 30,
      appointmentTime: '14:30',
      date: todayISO(),
      details: { prestation: 'Tresses + Soin', coiffeur: 'Syntia M.' }
    },
    {
      id: 'CMD-264107',
      pole: 'coiffure',
      poleLabel: 'Salon de Coiffure',
      clientName: 'Serge Moukoko',
      clientPhone: '+242 06 402 19 80',
      description: 'Coupe Dégradé Américain + Taille Barbe & Contour (Coiffeur: Junior)',
      totalAmount: 4000,
      paidAmount: 4000,
      paymentMethod: 'Airtel Money',
      status: 'En attente',
      barber: 'Junior K.',
      commissionRate: 35,
      appointmentTime: '16:00',
      date: todayISO(),
      details: { prestation: 'Coupe + Barbe', coiffeur: 'Junior K.' }
    }
  ],
  students: [
    {
      id: 'ETU-2026-001',
      name: 'Chancelvie Loubaki',
      phone: '+242 06 677 12 09',
      course: 'Secrétariat Bureautique & Windows/Office',
      trainer: 'M. Rodrigue Malonga',
      enrollmentDate: '2026-10-01',
      duration: '3 mois',
      tuitionTotal: 75000,
      tuitionPaid: 75000,
      attendanceRate: 96,
      grade: 16.5,
      status: 'Actif',
      modules: [
        { name: 'Initiation Informatique & Windows 11', status: 'Validé', grade: 17 },
        { name: 'Microsoft Word Avancé', status: 'Validé', grade: 16 },
        { name: 'Microsoft Excel & Tableaux', status: 'En cours', grade: 16.5 }
      ]
    },
    {
      id: 'ETU-2026-002',
      name: 'Davy Ngoma',
      phone: '+242 05 321 90 44',
      course: 'Infographie & Design Graphique (Photoshop/Illustrator)',
      trainer: 'M. Kevin Tchikaya',
      enrollmentDate: '2026-11-02',
      duration: '4 mois',
      tuitionTotal: 120000,
      tuitionPaid: 80000,
      attendanceRate: 88,
      grade: 14.8,
      status: 'Actif',
      modules: [
        { name: 'Bases du Design & Typographie', status: 'Validé', grade: 15 },
        { name: 'Retouche Photo sous Adobe Photoshop', status: 'En cours', grade: 14.5 }
      ]
    },
    {
      id: 'ETU-2026-003',
      name: 'Merveille Samba',
      phone: '+242 06 519 73 28',
      course: 'Maintenance Informatique & Réseaux',
      trainer: 'M. Rodrigue Malonga',
      enrollmentDate: '2026-09-15',
      duration: '3 mois',
      tuitionTotal: 90000,
      tuitionPaid: 90000,
      attendanceRate: 98,
      grade: 17.8,
      status: 'Certifié',
      modules: [
        { name: 'Architecture PC & Assemblage', status: 'Validé', grade: 18 },
        { name: 'Installation Systèmes & Diagnostic', status: 'Validé', grade: 17.5 }
      ]
    }
  ],
  expenses: [
    {
      id: 'DEP-901',
      label: 'Achat 10 cartons de rames papier A4 Double A',
      category: 'Stock & Fournitures',
      pole: 'imprimerie',
      amount: 32000,
      paymentMethod: 'Espèces',
      date: todayISO()
    },
    {
      id: 'DEP-902',
      label: 'Facture Électricité E2C (Groupe & Climatisation)',
      category: 'Charges Fixes',
      pole: 'general',
      amount: 45000,
      paymentMethod: 'MTN MoMo',
      date: '2026-12-01'
    },
    {
      id: 'DEP-903',
      label: 'Abonnement Fibre Optique Haut Débit (Cyber & Formation)',
      category: 'Internet & Télécoms',
      pole: 'cyber',
      amount: 35000,
      paymentMethod: 'Airtel Money',
      date: '2026-12-01'
    },
    {
      id: 'DEP-904',
      label: 'Produits capillaires & mèches (Réassort Salon)',
      category: 'Stock & Fournitures',
      pole: 'coiffure',
      amount: 18500,
      paymentMethod: 'Espèces',
      date: '2026-12-02'
    }
  ],
  stocks: [
    { id: 'STK-01', name: 'Rames Papier A4 (80g)', category: 'Imprimerie', quantity: 6, alertThreshold: 10, buyPrice: 3200, sellPrice: 4500, unit: 'Rames' },
    { id: 'STK-02', name: 'Encre Epson EcoTank Cyan/Magenta/Jaune', category: 'Imprimerie', quantity: 14, alertThreshold: 5, buyPrice: 6500, sellPrice: 9000, unit: 'Flacons' },
    { id: 'STK-03', name: 'Tee-shirts Coton Blancs (Tailles M/L/XL)', category: 'Flocage', quantity: 8, alertThreshold: 15, buyPrice: 1800, sellPrice: 3500, unit: 'Pièces' },
    { id: 'STK-04', name: 'Papier Photo Glacé 15x21 (Paquet de 50)', category: 'Photographie', quantity: 12, alertThreshold: 4, buyPrice: 4500, sellPrice: 10000, unit: 'Paquets' },
    { id: 'STK-05', name: 'Sérums & Crèmes Capillaires Pro', category: 'Coiffure', quantity: 3, alertThreshold: 5, buyPrice: 3500, sellPrice: 6000, unit: 'Flacons' },
    { id: 'STK-06', name: 'Clés USB 32 Go Haute Vitesse', category: 'Cybercafé', quantity: 19, alertThreshold: 6, buyPrice: 3000, sellPrice: 5000, unit: 'Pièces' }
  ],
  promos: [
    {
      id: 'PRM-01',
      title: 'Pack Rentrée Informatique -20%',
      target: 'Élèves & Étudiants',
      pole: 'formation',
      description: 'Inscrivez-vous en Bureautique ou Infographie avant le 15 décembre et bénéficiez de 20% de réduction sur les frais d\'inscription.',
      discount: '-20%',
      startDate: '2026-12-01',
      endDate: '2026-12-20',
      views: 342,
      active: true
    },
    {
      id: 'PRM-02',
      title: 'Vendredi VIP Salon de Coiffure',
      target: 'Clients Salon',
      pole: 'coiffure',
      description: 'Pour toute coupe ou coiffure dame réalisée le vendredi, un soin vapeur hydratant est offert !',
      discount: 'Soin Offert',
      startDate: '2026-12-01',
      endDate: '2026-12-31',
      views: 218,
      active: true
    }
  ],
  notifications: [
    { id: 'N-1', title: 'Stock critique détecté', message: 'Il ne reste que 6 rames de papier A4 (seuil: 10).', type: 'warning', time: 'Il y a 10 min', read: false },
    { id: 'N-2', title: 'Acompte Mobile Money reçu', message: '50 000 FCFA reçus de Association Jeunesse Loandjili (Flocage).', type: 'success', time: 'Il y a 35 min', read: false },
    { id: 'N-3', title: 'Rendez-vous Coiffure à 16h00', message: 'Serge Moukoko - Coupe + Barbe avec Junior K.', type: 'info', time: 'Il y a 1h', read: true }
  ]
};

const ROLES_CONFIG = [
  { id: 'admin', label: 'Administrateur Principal', user: 'Kévin Goma (PDG)', badge: 'Accès Total', color: 'bg-amber-500 text-slate-950' },
  { id: 'manager', label: 'Gestionnaire', user: 'Nadège Massamba', badge: 'Opérations & Ventes', color: 'bg-blue-600 text-white' },
  { id: 'employee', label: 'Employé Polyvalent', user: 'Junior K.', badge: 'Prestations & Commandes', color: 'bg-emerald-600 text-white' },
  { id: 'trainer', label: 'Formateur', user: 'M. Rodrigue Malonga', badge: 'Centre de Formation', color: 'bg-purple-600 text-white' },
  { id: 'student', label: 'Élève', user: 'Chancelvie Loubaki', badge: 'Espace Étudiant', color: 'bg-cyan-600 text-white' },
  { id: 'client', label: 'Client', user: 'Mlle Grâce Nkouka', badge: 'Espace Client', color: 'bg-slate-600 text-white' }
];

// ============================================================================
// COMPOSANT PRINCIPAL DE L'APPLICATION
// ============================================================================
export default function App() {
  // État global persistant
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem('kg_service_manager_v1');
      return saved ? JSON.parse(saved) : INITIAL_DATA;
    } catch {
      return INITIAL_DATA;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('kg_service_manager_v1', JSON.stringify(data));
    } catch (e) {
      console.error('Erreur sauvegarde locale:', e);
    }
  }, [data]);

  // États UI & Navigation
  const [darkMode, setDarkMode] = useState(true);
  const [role, setRole] = useState('admin');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Assistant IA États
  const [aiMessages, setAiMessages] = useState([
    {
      sender: 'ai',
      text: 'Bonjour ! Je suis l\'assistant administratif intelligent de KG SERVICE MANAGER (Pointe-Noire). Je peux analyser vos recettes en FCFA, détecter les créances clients, surveiller vos stocks critiques ou rédiger vos campagnes promotionnelles. Que souhaitez-vous analyser ?'
    }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Notification toast temporaire
  const notify = (msg, type = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Ajout notification interne
  const pushNotification = (title, message, type = 'info') => {
    setData(prev => ({
      ...prev,
      notifications: [
        { id: generateId('N'), title, message, type, time: 'À l\'instant', read: false },
        ...prev.notifications
      ]
    }));
  };

  // Ajuster l'onglet par défaut quand on change de rôle
  const handleRoleChange = (newRole) => {
    setRole(newRole);
    if (newRole === 'trainer') setActiveTab('formation');
    else if (newRole === 'student') setActiveTab('student_portal');
    else if (newRole === 'client') setActiveTab('client_portal');
    else setActiveTab('dashboard');
    notify(`Mode basculé : ${ROLES_CONFIG.find(r => r.id === newRole)?.label}`);
  };

  // ============================================================================
  // CALCULS FINANCIERS & STATISTIQUES TEMPS RÉEL
  // ============================================================================
  const financialStats = useMemo(() => {
    const ordersCA = data.orders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
    const ordersCollected = data.orders.reduce((sum, o) => sum + Number(o.paidAmount || 0), 0);
    const tuitionCA = data.students.reduce((sum, s) => sum + Number(s.tuitionTotal || 0), 0);
    const tuitionCollected = data.students.reduce((sum, s) => sum + Number(s.tuitionPaid || 0), 0);

    const totalCA = ordersCA + tuitionCA;
    const totalCollected = ordersCollected + tuitionCollected;
    const totalReceivables = totalCA - totalCollected; // Créances clients + soldes élèves
    const totalExpenses = data.expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
    const estimatedProfit = totalCollected - totalExpenses;

    const todayCA = data.orders
      .filter(o => o.date === todayISO())
      .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);

    const pendingOrders = data.orders.filter(o => o.status === 'En attente' || o.status === 'En production').length;
    const lowStockCount = data.stocks.filter(s => s.quantity <= s.alertThreshold).length;

    // Revenus par pôle
    const poleTotals = [
      { name: 'Cybercafé', value: data.orders.filter(o => o.pole === 'cyber').reduce((s, o) => s + o.totalAmount, 0), color: '#3B82F6' },
      { name: 'Imprimerie', value: data.orders.filter(o => o.pole === 'imprimerie').reduce((s, o) => s + o.totalAmount, 0), color: '#D4AF37' },
      { name: 'Flocage', value: data.orders.filter(o => o.pole === 'flocage').reduce((s, o) => s + o.totalAmount, 0), color: '#10B981' },
      { name: 'Photo', value: data.orders.filter(o => o.pole === 'photo').reduce((s, o) => s + o.totalAmount, 0), color: '#8B5CF6' },
      { name: 'Formation', value: tuitionCA, color: '#06B6D4' },
      { name: 'Coiffure', value: data.orders.filter(o => o.pole === 'coiffure').reduce((s, o) => s + o.totalAmount, 0), color: '#F43F5E' }
    ];

    return {
      totalCA,
      totalCollected,
      totalReceivables,
      totalExpenses,
      estimatedProfit,
      todayCA,
      pendingOrders,
      lowStockCount,
      poleTotals
    };
  }, [data]);

  // ============================================================================
  // ACTIONS MÉTIER (AJOUT COMMANDES, DÉPENSES, ÉLÈVES, STOCKS, PROMOS)
  // ============================================================================
  const addOrder = (newOrder) => {
    const orderWithMeta = {
      ...newOrder,
      id: generateId('CMD'),
      date: todayISO()
    };
    setData(prev => ({
      ...prev,
      orders: [orderWithMeta, ...prev.orders]
    }));
    pushNotification(
      `Nouvelle prestation (${orderWithMeta.poleLabel})`,
      `${orderWithMeta.clientName} - ${formatFCFA(orderWithMeta.totalAmount)}`,
      'success'
    );
    notify(`Opération ${orderWithMeta.id} enregistrée avec succès !`);
  };

  const updateOrderStatus = (id, newStatus) => {
    setData(prev => ({
      ...prev,
      orders: prev.orders.map(o => o.id === id ? { ...o, status: newStatus } : o)
    }));
    notify(`Statut mis à jour : ${newStatus}`);
  };

  const settleOrderBalance = (id) => {
    setData(prev => ({
      ...prev,
      orders: prev.orders.map(o => o.id === id ? { ...o, paidAmount: o.totalAmount } : o)
    }));
    pushNotification('Solde client encaissé', `La commande ${id} est désormais soldée à 100%.`, 'success');
    notify(`Commande ${id} soldée !`);
  };

  const addExpense = (expense) => {
    const newExp = {
      ...expense,
      id: generateId('DEP'),
      date: todayISO()
    };
    setData(prev => ({
      ...prev,
      expenses: [newExp, ...prev.expenses]
    }));
    notify(`Dépense de ${formatFCFA(newExp.amount)} enregistrée.`);
  };

  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: `ETU-2026-00${data.students.length + 1}`,
      enrollmentDate: todayISO(),
      attendanceRate: 100,
      grade: 0,
      status: 'Actif',
      modules: [
        { name: 'Module 1 : Fondamentaux & Prise en main', status: 'En cours', grade: 0 }
      ]
    };
    setData(prev => ({
      ...prev,
      students: [newStudent, ...prev.students]
    }));
    pushNotification('Nouvelle inscription élève', `${newStudent.name} inscrit en ${newStudent.course}.`, 'success');
    notify(`Élève ${newStudent.name} inscrit (${newStudent.id}) !`);
  };

  const updateStudentGradeOrPayment = (studentId, updates) => {
    setData(prev => ({
      ...prev,
      students: prev.students.map(s => s.id === studentId ? { ...s, ...updates } : s)
    }));
    notify('Dossier académique mis à jour.');
  };

  const updateStockQty = (stockId, delta) => {
    setData(prev => ({
      ...prev,
      stocks: prev.stocks.map(s => {
        if (s.id !== stockId) return s;
        const nextQty = Math.max(0, s.quantity + delta);
        if (nextQty <= s.alertThreshold && s.quantity > s.alertThreshold) {
          pushNotification('Alerte rupture de stock', `Le stock de "${s.name}" est passé sous le seuil (${nextQty} ${s.unit}).`, 'warning');
        }
        return { ...s, quantity: nextQty };
      })
    }));
    notify(delta > 0 ? 'Entrée en stock enregistrée' : 'Sortie de stock enregistrée');
  };

  const addStockItem = (item) => {
    setData(prev => ({
      ...prev,
      stocks: [{ ...item, id: generateId('STK') }, ...prev.stocks]
    }));
    notify(`Article "${item.name}" ajouté à l'inventaire.`);
  };

  const addPromo = (promo) => {
    setData(prev => ({
      ...prev,
      promos: [{ ...promo, id: generateId('PRM'), views: 1, active: true }, ...prev.promos]
    }));
    notify('Campagne promotionnelle publiée !');
  };

  // ============================================================================
  // ASSISTANT IA ADMINISTRATIF (ANALYSE RÉELLE + GEMINI API AVEC FALLBACK)
  // ============================================================================
  const handleAskAI = async (customPrompt = null) => {
    const query = (customPrompt || aiInput).trim();
    if (!query) return;

    setAiMessages(prev => [...prev, { sender: 'user', text: query }]);
    setAiInput('');
    setAiLoading(true);

    // Contexte réel de KG SERVICE pour l'IA
    const contextSummary = `
      Entreprise: KG SERVICE (Pointe-Noire, Congo-Brazzaville). Devise: FCFA.
      Chiffre d'affaires global engagé: ${formatFCFA(fi
