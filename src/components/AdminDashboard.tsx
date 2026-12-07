import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ClipboardList,
  Database,
  FolderTree,
  Globe,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Pencil,
  Plus,
  ShieldAlert,
  Stethoscope,
  Trash2,
  Upload,
  Wrench,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/kenyanCatalogueSeed';
import { IMAGE_INVENTORY } from '../data/imageInventory';
import {
  deleteCategoryInFirestore,
  deleteEquipmentInFirestore,
  deleteQuotationInFirestore,
  deleteServiceInFirestore,
  initializeCloudCatalogueFromBaseline,
  saveCategoryInFirestore,
  saveEquipmentInFirestore,
  saveServiceInFirestore,
  saveSiteSettingsInFirestore,
  signInWithGoogleAdmin,
  signOutAdmin,
  subscribeAdminQuotations,
  updateQuotationInFirestore,
  uploadAdminImage,
} from '../lib/firebase';
import {
  BiomedicalService,
  EquipmentCategory,
  EquipmentCondition,
  MedicalEquipment,
  QuotationRequest,
  QuotationStatus,
  WebsiteSettings,
} from '../types';

interface AdminDashboardProps {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  categories: EquipmentCategory[];
  equipment: MedicalEquipment[];
  services: BiomedicalService[];
  settings: WebsiteSettings;
  onRefreshPublicData: () => Promise<void>;
}

type AdminTab = 'quotations' | 'products' | 'categories' | 'services' | 'website';

const STATUS_LABELS: Record<QuotationStatus, string> = {
  new: 'New',
  reviewed: 'Reviewed',
  quoted: 'Quoted',
  follow_up: 'Follow-Up',
  completed: 'Completed',
  archived: 'Archived',
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  user,
  authReady,
  isAdmin,
  categories,
  equipment,
  services,
  settings,
  onRefreshPublicData,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('quotations');
  const [quotations, setQuotations] = useState<QuotationRequest[]>([]);
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [seedingCloud, setSeedingCloud] = useState(false);

  // Subscribe to quotations only when authenticated as verified admin
  useEffect(() => {
    if (!authReady || !isAdmin) {
      setQuotations([]);
      return;
    }
    const unsub = subscribeAdminQuotations(true, setQuotations);
    return unsub;
  }, [authReady, isAdmin]);

  const showNotice = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4500);
  };

  const handleGoogleLogin = async () => {
    setAuthError('');
    setAuthBusy(true);
    try {
      await signInWithGoogleAdmin();
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to sign in with Google.'
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const handleInitializeCloud = async () => {
    setSeedingCloud(true);
    try {
      await initializeCloudCatalogueFromBaseline();
      await onRefreshPublicData();
      showNotice('Cloud catalogue, categories, services, and website settings synchronized.');
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Failed to initialize cloud catalogue.'
      );
    } finally {
      setSeedingCloud(false);
    }
  };

  if (!authReady) {
    return (
      <div className="relative z-10 min-h-[60vh] flex items-center justify-center p-6">
        <p className="text-sm text-slate-600">Verifying administrator session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="relative z-10 min-h-[70vh] flex items-center justify-center p-4 sm:p-6 bg-[#E9F5F7]/50">
        <div className="w-full max-w-md bg-white border border-[#073B4C]/15 rounded-2xl p-8 shadow-lg space-y-6 text-center">
          <div className="w-12 h-12 rounded-xl bg-[#073B4C] text-[#35B6C8] flex items-center justify-center mx-auto border border-[#B9975B]/50">
            <Lock className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-2xl font-bold text-[#073B4C]">
              Administrator Dashboard
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sign in with an authorised administrator Google account to manage medical equipment, categories, services, quotations, and website content.
            </p>
          </div>
          {authError && (
            <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
              {authError}
            </p>
          )}
          <button
            type="button"
            disabled={authBusy}
            onClick={handleGoogleLogin}
            className="w-full py-3 px-5 rounded-xl bg-[#087E8B] hover:bg-[#073B4C] disabled:opacity-60 text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            {authBusy ? 'Signing In...' : 'Sign In with Google (Admin)'}
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="relative z-10 min-h-[70vh] flex items-center justify-center p-4 sm:p-6 bg-[#E9F5F7]/50">
        <div className="w-full max-w-md bg-white border border-rose-200 rounded-2xl p-8 shadow-lg space-y-5 text-center">
          <ShieldAlert className="w-10 h-10 text-rose-600 mx-auto" />
          <div className="space-y-2">
            <h1 className="font-display text-xl font-bold text-[#073B4C]">
              Access Restricted
            </h1>
            <p className="text-sm text-slate-600">
              Signed in as <strong className="text-[#073B4C]">{user.email}</strong>. This account does not have administrator privileges for ARJAY TECHNOLOGIES.
            </p>
          </div>
          <button
            type="button"
            onClick={() => signOutAdmin()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#073B4C] text-white text-sm font-semibold hover:bg-[#087E8B] cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    );
  }

  const isBaselineOnly = categories.some((c) => c.createdBy === 'system');

  return (
    <div className="relative z-10 min-h-screen bg-[#E9F5F7]/40 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Admin Header */}
        <div className="bg-[#073B4C] text-white rounded-2xl border border-[#B9975B]/50 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#B9975B]">
              Authorised Administrator · {user.email}
            </p>
            <h1 className="font-display text-2xl font-bold text-white">
              ARJAY TECHNOLOGIES — Biomedical Management Console
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isBaselineOnly && (
              <button
                type="button"
                disabled={seedingCloud}
                onClick={handleInitializeCloud}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#35B6C8] hover:bg-[#087E8B] text-[#073B4C] hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <Database className="w-4 h-4" />
                <span>
                  {seedingCloud ? 'Syncing Cloud...' : 'Sync Baseline Catalogue to Cloud'}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => signOutAdmin()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {toastMsg && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl px-4 py-3 text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {authError && (
          <div className="bg-rose-50 border border-rose-200 text-rose-900 rounded-xl px-4 py-3 text-sm">
            {authError}
          </div>
        )}

        {/* Admin Navigation Tabs */}
        <div className="flex flex-wrap gap-2 bg-white border border-[#073B4C]/12 rounded-xl p-1.5">
          {[
            { id: 'quotations' as AdminTab, label: `Quotations (${quotations.length})`, icon: ClipboardList },
            { id: 'products' as AdminTab, label: `Products (${equipment.length})`, icon: Stethoscope },
            { id: 'categories' as AdminTab, label: `Categories (${categories.length})`, icon: FolderTree },
            { id: 'services' as AdminTab, label: `Services (${services.length})`, icon: Wrench },
            { id: 'website' as AdminTab, label: 'Website Management', icon: Globe },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#073B4C] text-white'
                    : 'text-[#073B4C]/75 hover:bg-[#E9F5F7]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Workspace */}
        {activeTab === 'quotations' && (
          <QuotationsAdminTab quotations={quotations} onNotify={showNotice} />
        )}

        {activeTab === 'products' && (
          <ProductsAdminTab
            categories={categories}
            equipment={equipment}
            onRefresh={onRefreshPublicData}
            onNotify={showNotice}
          />
        )}

        {activeTab === 'categories' && (
          <CategoriesAdminTab
            categories={categories}
            onRefresh={onRefreshPublicData}
            onNotify={showNotice}
          />
        )}

        {activeTab === 'services' && (
          <ServicesAdminTab
            services={services}
            onRefresh={onRefreshPublicData}
            onNotify={showNotice}
          />
        )}

        {activeTab === 'website' && (
          <WebsiteAdminTab
            settings={settings}
            onRefresh={onRefreshPublicData}
            onNotify={showNotice}
          />
        )}
      </div>
    </div>
  );
};

// ================= QUOTATIONS MANAGEMENT TAB =================

const QuotationsAdminTab: React.FC<{
  quotations: QuotationRequest[];
  onNotify: (msg: string) => void;
}> = ({ quotations, onNotify }) => {
  const [statusFilter, setStatusFilter] = useState<'all' | QuotationStatus>('all');
  const [selected, setSelected] = useState<QuotationRequest | null>(null);
  const [editStatus, setEditStatus] = useState<QuotationStatus>('new');
  const [editFollowUp, setEditFollowUp] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const filtered = quotations.filter(
    (q) => statusFilter === 'all' || q.status === statusFilter
  );

  const openEditor = (q: QuotationRequest) => {
    setSelected(q);
    setEditStatus(q.status);
    setEditFollowUp(q.followUpDate);
    setEditNotes(q.adminNotes);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      await updateQuotationInFirestore(selected.id, {
        status: editStatus,
        followUpDate: editFollowUp,
        adminNotes: editNotes,
      });
      onNotify(`Quotation ${selected.id} updated (${STATUS_LABELS[editStatus]}).`);
      setSelected(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteQuotationInFirestore(id);
    if (selected?.id === id) setSelected(null);
    onNotify('Quotation enquiry removed.');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(['all', 'new', 'reviewed', 'quoted', 'follow_up', 'completed', 'archived'] as const).map(
            (st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#087E8B] text-white'
                    : 'bg-white border border-[#073B4C]/15 text-[#073B4C]'
                }`}
              >
                {st === 'all' ? 'All Enquiries' : STATUS_LABELS[st]}
              </button>
            )
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-[#073B4C]/12 rounded-xl overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No quotation requests match this filter yet.
            </div>
          ) : (
            <div className="divide-y divide-[#073B4C]/10">
              {filtered.map((q) => (
                <div
                  key={q.id}
                  onClick={() => openEditor(q)}
                  className={`p-4 hover:bg-[#E9F5F7]/60 transition-colors cursor-pointer space-y-1.5 ${
                    selected?.id === q.id ? 'bg-[#E9F5F7]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-display font-bold text-sm text-[#073B4C]">
                      {q.fullName} — {q.institution}
                    </p>
                    <span className="font-mono text-xs font-semibold text-[#087E8B]">
                      {STATUS_LABELS[q.status]}
                    </span>
                  </div>
                  <p className="text-xs text-[#073B4C]/80">
                    {q.selectedEquipment} ({q.manufacturerAndModel || 'Model TBD'}) · Qty{' '}
                    <span className="font-mono tabular-nums">{q.quantity}</span>
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 tabular-nums">
                    {new Date(q.createdAtIso).toLocaleString('en-KE')} · {q.phoneNumber} · {q.email}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-white border border-[#073B4C]/12 rounded-xl p-5">
          {selected ? (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="flex items-start justify-between gap-2 border-b border-[#073B4C]/10 pb-3">
                <div>
                  <h2 className="font-display font-bold text-base text-[#073B4C]">
                    {selected.fullName}
                  </h2>
                  <p className="text-xs text-slate-600">{selected.institution}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(selected.id)}
                  aria-label="Delete quotation"
                  className="text-rose-600 hover:text-rose-800 p-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs space-y-1.5 text-slate-700 bg-[#E9F5F7]/50 p-3.5 rounded-lg">
                <p>
                  <strong>Equipment / Service:</strong> {selected.selectedEquipment}
                </p>
                <p>
                  <strong>Manufacturer &amp; Model:</strong> {selected.manufacturerAndModel}
                </p>
                <p>
                  <strong>Quantity:</strong>{' '}
                  <span className="font-mono tabular-nums">{selected.quantity}</span>
                </p>
                <p>
                  <strong>Phone:</strong> {selected.phoneNumber}
                </p>
                <p>
                  <strong>Email:</strong> {selected.email}
                </p>
                {selected.additionalRequirements && (
                  <p>
                    <strong>Requirements:</strong> {selected.additionalRequirements}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${selected.fullName}, regarding your quotation request for ${selected.selectedEquipment} (${selected.institution}):`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#128C7E] text-white text-xs font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Reply WhatsApp</span>
                </a>
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(
                    `Quotation: ${selected.selectedEquipment} — ARJAY TECHNOLOGIES`
                  )}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#073B4C] text-white text-xs font-semibold"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Reply Email</span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#073B4C] mb-1">
                    Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as QuotationStatus)}
                    className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
                  >
                    {Object.entries(STATUS_LABELS).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#073B4C] mb-1">
                    Follow-Up Date
                  </label>
                  <input
                    type="date"
                    value={editFollowUp}
                    onChange={(e) => setEditFollowUp(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#073B4C] mb-1">
                  Follow-Up &amp; Quotation Notes
                </label>
                <textarea
                  rows={3}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Record quote reference, pricing sent, delivery timeline, or call notes..."
                  className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#073B4C] text-white text-xs font-semibold cursor-pointer"
              >
                {saving ? 'Saving Follow-Up...' : 'Save Status & Notes'}
              </button>
            </form>
          ) : (
            <p className="text-sm text-slate-500 py-8 text-center">
              Select a quotation request from the left to view full customer details and update follow-up status.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

// ================= PRODUCTS MANAGEMENT TAB =================

const ProductsAdminTab: React.FC<{
  categories: EquipmentCategory[];
  equipment: MedicalEquipment[];
  onRefresh: () => Promise<void>;
  onNotify: (msg: string) => void;
}> = ({ categories, equipment, onRefresh, onNotify }) => {
  const [editingId, setEditingId] = useState<string>('');
  const [isExistingCloud, setIsExistingCloud] = useState(false);
  const [name, setName] = useState('');
  const [manufacturer, setManufacturer] = useState('');
  const [modelNumber, setModelNumber] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [condition, setCondition] = useState<EquipmentCondition>('New / Configured to Order');
  const [description, setDescription] = useState('');
  const [specsText, setSpecsText] = useState('');
  const [imageUrl, setImageUrl] = useState<string>(IMAGE_INVENTORY.products.eq_mindray_umec12);
  const [featured, setFeatured] = useState(false);
  const [availabilityNote, setAvailabilityNote] = useState(
    'Availability, shipping & lead time confirmed upon enquiry'
  );
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errMsg, setErrMsg] = useState('');

  const resetForm = () => {
    setEditingId('');
    setIsExistingCloud(false);
    setName('');
    setManufacturer('');
    setModelNumber('');
    setCategoryId(categories[0]?.id || '');
    setCondition('New / Configured to Order');
    setDescription('');
    setSpecsText('');
    setImageUrl(IMAGE_INVENTORY.products.eq_mindray_umec12);
    setFeatured(false);
    setAvailabilityNote('Availability, shipping & lead time confirmed upon enquiry');
    setErrMsg('');
  };

  const loadForEdit = (item: MedicalEquipment) => {
    setEditingId(item.id);
    setIsExistingCloud(item.createdBy !== 'system');
    setName(item.name);
    setManufacturer(item.manufacturer);
    setModelNumber(item.modelNumber);
    setCategoryId(item.categoryId);
    setCondition(item.condition);
    setDescription(item.description);
    setSpecsText(item.specifications.join('\n'));
    setImageUrl(item.imageUrl);
    setFeatured(item.featured);
    setAvailabilityNote(item.availabilityNote);
    setErrMsg('');
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrMsg('');
    try {
      const url = await uploadAdminImage(file);
      setImageUrl(url);
      onNotify('Genuine product photograph uploaded.');
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : 'Photo upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrMsg('');
    const cat = categories.find((c) => c.id === categoryId);
    if (!cat) {
      setErrMsg('Please select a valid category.');
      return;
    }
    setSaving(true);
    try {
      await saveEquipmentInFirestore(
        {
          id: editingId,
          name,
          manufacturer,
          modelNumber,
          categoryId: cat.id,
          categoryName: cat.name,
          condition,
          description,
          specifications: specsText.split('\n').map((s) => s.trim()).filter(Boolean),
          imageUrl,
          featured,
          availabilityNote,
        },
        isExistingCloud
      );
      await onRefresh();
      onNotify(`Saved product "${name}" (${manufacturer} ${modelNumber}).`);
      resetForm();
    } catch (err) {
      setErrMsg(
        err instanceof Error
          ? err.message
          : 'Failed to save product. If this is your first cloud edit, click "Sync Baseline Catalogue to Cloud" first.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    await deleteEquipmentInFirestore(id);
    await onRefresh();
    if (editingId === id) resetForm();
    onNotify(`Deleted product "${title}".`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-white border border-[#073B4C]/12 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-base text-[#073B4C]">
            {editingId ? 'Edit Medical Equipment' : 'Add Genuine Medical Equipment'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-[#087E8B] hover:underline cursor-pointer"
            >
              + New Product
            </button>
          )}
        </div>

        {errMsg && (
          <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
            {errMsg}
          </p>
        )}

        <form onSubmit={handleSave} className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-[#073B4C] mb-1">
              Product Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. uMEC12 Multiparameter Patient Monitor"
              className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#073B4C] mb-1">
                Manufacturer *
              </label>
              <input
                type="text"
                required
                value={manufacturer}
                onChange={(e) => setManufacturer(e.target.value)}
                placeholder="e.g. Mindray"
                className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#073B4C] mb-1">
                Model Number *
              </label>
              <input
                type="text"
                required
                value={modelNumber}
                onChange={(e) => setModelNumber(e.target.value)}
                placeholder="e.g. uMEC12"
                className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#073B4C] mb-1">
                Category *
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code}. {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#073B4C] mb-1">
                Condition
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as EquipmentCondition)}
                className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
              >
                <option value="New">New</option>
                <option value="New / Configured to Order">New / Configured to Order</option>
                <option value="Refurbished (Verified)">Refurbished (Verified)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#073B4C] mb-1">
              Product Photograph (Upload or Verified URL)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="/uploads/... or https://..."
                className="flex-1 px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#E9F5F7] hover:bg-[#35B6C8]/25 text-[#073B4C] text-xs font-semibold cursor-pointer whitespace-nowrap">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#073B4C] mb-1">
              Product Description *
            </label>
            <textarea
              rows={2}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#073B4C] mb-1">
              Verified Technical Specifications (one per line)
            </label>
            <textarea
              rows={4}
              value={specsText}
              onChange={(e) => setSpecsText(e.target.value)}
              placeholder="Display: 12.1-inch TFT LCD&#10;Parameters: 3/5-lead ECG, SpO2, NIBP, Resp, Temp"
              className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-[#073B4C] cursor-pointer">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
            <span>Feature on Homepage</span>
          </label>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#073B4C] text-white text-xs font-semibold cursor-pointer"
          >
            {saving ? 'Saving Product...' : editingId ? 'Update Product' : 'Add Product to Catalogue'}
          </button>
        </form>
      </div>

      <div className="lg:col-span-7 bg-white border border-[#073B4C]/12 rounded-xl divide-y divide-[#073B4C]/10">
        {equipment.map((item) => (
          <div key={item.id} className="p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={item.imageUrl || IMAGE_INVENTORY.products.eq_mindray_umec12}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="w-14 h-11 rounded-lg object-cover bg-[#E9F5F7] shrink-0"
              />
              <div className="min-w-0">
                <p className="font-display font-bold text-sm text-[#073B4C] truncate">
                  {item.name}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {item.categoryName} · {item.manufacturer} ·{' '}
                  <span className="font-mono">{item.modelNumber}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => loadForEdit(item)}
                className="p-2 rounded-lg border border-[#073B4C]/15 text-[#073B4C] hover:bg-[#E9F5F7] cursor-pointer"
                aria-label={`Edit ${item.name}`}
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item.id, item.name)}
                className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                aria-label={`Delete ${item.name}`}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ================= CATEGORIES MANAGEMENT TAB =================

const CategoriesAdminTab: React.FC<{
  categories: EquipmentCategory[];
  onRefresh: () => Promise<void>;
  onNotify: (msg: string) => void;
}> = ({ categories, onRefresh, onNotify }) => {
  const [editingId, setEditingId] = useState('');
  const [isExistingCloud, setIsExistingCloud] = useState(false);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [sortOrder, setSortOrder] = useState(categories.length + 1);
  const [heroImageUrl, setHeroImageUrl] = useState<string>(
    IMAGE_INVENTORY.categories.cat_patient_monitoring
  );
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setEditingId('');
    setIsExistingCloud(false);
    setCode('');
    setName('');
    setDescription('');
    setSortOrder(categories.length + 1);
    setHeroImageUrl(IMAGE_INVENTORY.categories.cat_patient_monitoring);
  };

  const loadForEdit = (cat: EquipmentCategory) => {
    setEditingId(cat.id);
    setIsExistingCloud(cat.createdBy !== 'system');
    setCode(cat.code);
    setName(cat.name);
    setDescription(cat.description);
    setSortOrder(cat.sortOrder);
    setHeroImageUrl(cat.heroImageUrl);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveCategoryInFirestore(
        { id: editingId, code, name, description, sortOrder, heroImageUrl },
        isExistingCloud
      );
      await onRefresh();
      onNotify(`Saved category "${code}. ${name}".`);
      resetForm();
    } finally {
      setSaving(false);
    }
  };

  const handleMove = async (index: number, dir: -1 | 1) => {
    const target = categories[index + dir];
    const current = categories[index];
    if (!target || !current) return;
    await saveCategoryInFirestore({ ...current, sortOrder: target.sortOrder }, current.createdBy !== 'system');
    await saveCategoryInFirestore({ ...target, sortOrder: current.sortOrder }, target.createdBy !== 'system');
    await onRefresh();
    onNotify('Updated category display order.');
  };

  const handleDelete = async (id: string, catName: string) => {
    await deleteCategoryInFirestore(id);
    await onRefresh();
    onNotify(`Removed category "${catName}".`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-white border border-[#073B4C]/12 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-base text-[#073B4C]">
            {editingId ? 'Edit Category' : 'Create Category'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-[#087E8B] hover:underline cursor-pointer"
            >
              + New Category
            </button>
          )}
        </div>

        <form onSubmit={handleSave} className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#073B4C] mb-1">Code *</label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="O"
                className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs font-mono"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-[#073B4C] mb-1">
                Category Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Neonatal Care"
                className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#073B4C] mb-1">
              Description *
            </label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#073B4C] mb-1">
                Sort Order
              </label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#073B4C] mb-1">
                Hero Image URL
              </label>
              <input
                type="text"
                value={heroImageUrl}
                onChange={(e) => setHeroImageUrl(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#073B4C] text-white text-xs font-semibold cursor-pointer"
          >
            {saving ? 'Saving Category...' : editingId ? 'Update Category' : 'Create Category'}
          </button>
        </form>
      </div>

      <div className="lg:col-span-7 bg-white border border-[#073B4C]/12 rounded-xl divide-y divide-[#073B4C]/10">
        {categories.map((cat, idx) => (
          <div key={cat.id} className="p-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-display font-bold text-sm text-[#073B4C]">
                {cat.code}. {cat.name}
              </p>
              <p className="text-xs text-slate-500 line-clamp-1">{cat.description}</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => handleMove(idx, -1)}
                className="p-1.5 rounded border border-[#073B4C]/15 disabled:opacity-30 cursor-pointer"
                aria-label="Move category up"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === categories.length - 1}
                onClick={() => handleMove(idx, 1)}
                className="p-1.5 rounded border border-[#073B4C]/15 disabled:opacity-30 cursor-pointer"
                aria-label="Move category down"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => loadForEdit(cat)}
                className="p-1.5 rounded border border-[#073B4C]/15 text-[#073B4C] cursor-pointer"
                aria-label={`Edit ${cat.name}`}
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(cat.id, cat.name)}
                className="p-1.5 rounded border border-rose-200 text-rose-600 cursor-pointer"
                aria-label={`Delete ${cat.name}`}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ================= SERVICES MANAGEMENT TAB =================

const ServicesAdminTab: React.FC<{
  services: BiomedicalService[];
  onRefresh: () => Promise<void>;
  onNotify: (msg: string) => void;
}> = ({ services, onRefresh, onNotify }) => {
  const [editingId, setEditingId] = useState('');
  const [isExistingCloud, setIsExistingCloud] = useState(false);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [categoryTag, setCategoryTag] = useState('Clinical Engineering');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [deliverablesText, setDeliverablesText] = useState('');
  const [imageUrl, setImageUrl] = useState<string>(IMAGE_INVENTORY.services.srv_supply);
  const [sortOrder, setSortOrder] = useState(services.length + 1);
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setEditingId('');
    setIsExistingCloud(false);
    setTitle('');
    setSlug('');
    setCategoryTag('Clinical Engineering');
    setSummary('');
    setDescription('');
    setDeliverablesText('');
    setImageUrl(IMAGE_INVENTORY.services.srv_supply);
    setSortOrder(services.length + 1);
  };

  const loadForEdit = (srv: BiomedicalService) => {
    setEditingId(srv.id);
    setIsExistingCloud(srv.createdBy !== 'system');
    setTitle(srv.title);
    setSlug(srv.slug);
    setCategoryTag(srv.categoryTag);
    setSummary(srv.summary);
    setDescription(srv.description);
    setDeliverablesText(srv.deliverables.join('\n'));
    setImageUrl(srv.imageUrl);
    setSortOrder(srv.sortOrder);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadAdminImage(file);
    setImageUrl(url);
    onNotify('Service photograph uploaded.');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveServiceInFirestore(
        {
          id: editingId,
          title,
          slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          categoryTag,
          summary,
          description,
          deliverables: deliverablesText.split('\n').map((d) => d.trim()).filter(Boolean),
          imageUrl,
          sortOrder,
        },
        isExistingCloud
      );
      await onRefresh();
      onNotify(`Saved service "${title}".`);
      resetForm();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, srvTitle: string) => {
    await deleteServiceInFirestore(id);
    await onRefresh();
    onNotify(`Removed service "${srvTitle}".`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-white border border-[#073B4C]/12 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-base text-[#073B4C]">
            {editingId ? 'Edit Biomedical Service' : 'Add Biomedical Service'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-[#087E8B] hover:underline cursor-pointer"
            >
              + New Service
            </button>
          )}
        </div>

        <form onSubmit={handleSave} className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-[#073B4C] mb-1">
              Service Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#073B4C] mb-1">
                Category Label
              </label>
              <input
                type="text"
                required
                value={categoryTag}
                onChange={(e) => setCategoryTag(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#073B4C] mb-1">
                Sort Order
              </label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#073B4C] mb-1">
              Service Photograph
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#E9F5F7] text-[#073B4C] text-xs font-semibold cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#073B4C] mb-1">Summary *</label>
            <textarea
              rows={2}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#073B4C] mb-1">
              Full Description *
            </label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#073B4C] mb-1">
              Deliverables (one per line)
            </label>
            <textarea
              rows={3}
              value={deliverablesText}
              onChange={(e) => setDeliverablesText(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#073B4C] text-white text-xs font-semibold cursor-pointer"
          >
            {saving ? 'Saving Service...' : editingId ? 'Update Service' : 'Add Service'}
          </button>
        </form>
      </div>

      <div className="lg:col-span-7 bg-white border border-[#073B4C]/12 rounded-xl divide-y divide-[#073B4C]/10">
        {services.map((srv) => (
          <div key={srv.id} className="p-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-display font-bold text-sm text-[#073B4C] truncate">
                {srv.title}
              </p>
              <p className="text-xs text-slate-500 line-clamp-1">{srv.summary}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => loadForEdit(srv)}
                className="p-2 rounded-lg border border-[#073B4C]/15 text-[#073B4C] cursor-pointer"
                aria-label={`Edit ${srv.title}`}
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(srv.id, srv.title)}
                className="p-2 rounded-lg border border-rose-200 text-rose-600 cursor-pointer"
                aria-label={`Delete ${srv.title}`}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ================= WEBSITE MANAGEMENT TAB =================

const WebsiteAdminTab: React.FC<{
  settings: WebsiteSettings;
  onRefresh: () => Promise<void>;
  onNotify: (msg: string) => void;
}> = ({ settings, onRefresh, onNotify }) => {
  const [form, setForm] = useState<WebsiteSettings>(settings);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleHeroUpload = async (
    field: keyof WebsiteSettings,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadAdminImage(file);
    setForm((prev) => ({ ...prev, [field]: url }));
    onNotify('Hero image uploaded. Click Save Website Settings to publish.');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteSettingsInFirestore(form);
      await onRefresh();
      onNotify('Website content, hero images, and contact links saved.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="bg-white border border-[#073B4C]/12 rounded-xl p-6 space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#073B4C] mb-1">
            Company Name
          </label>
          <input
            type="text"
            required
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#073B4C] mb-1">
            Tagline
          </label>
          <input
            type="text"
            required
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-sm"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-[#073B4C] mb-1">
            Homepage Hero Headline
          </label>
          <input
            type="text"
            required
            value={form.heroHeadline}
            onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-sm"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-[#073B4C] mb-1">
            Homepage Hero Subheadline
          </label>
          <textarea
            rows={2}
            required
            value={form.heroSubheadline}
            onChange={(e) => setForm({ ...form, heroSubheadline: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-sm"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-[#073B4C] mb-1">
            Company Introduction / About Summary
          </label>
          <textarea
            rows={3}
            required
            value={form.aboutSummary}
            onChange={(e) => setForm({ ...form, aboutSummary: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-sm"
          />
        </div>
      </div>

      <div className="border-t border-[#073B4C]/10 pt-5 space-y-4">
        <h3 className="font-display font-bold text-sm text-[#073B4C]">
          Contact Details &amp; Official Social Media
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#073B4C] mb-1">
              WhatsApp / Phone Number
            </label>
            <input
              type="text"
              required
              value={form.whatsappNumber}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#073B4C] mb-1">
              Contact Email
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#073B4C] mb-1">
              Official Facebook Page URL
            </label>
            <input
              type="url"
              value={form.facebookUrl}
              onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
              placeholder="https://www.facebook.com/profile.php?id=100063756902792"
              className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#073B4C] mb-1">
              Location &amp; Coverage
            </label>
            <input
              type="text"
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#073B4C]/20 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-[#073B4C]/10 pt-5 space-y-4">
        <h3 className="font-display font-bold text-sm text-[#073B4C]">
          Page Hero Photographs
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(
            [
              ['homeHeroImage', 'Homepage Hero Image'],
              ['catalogueHeroImage', 'Medical Equipment Showroom Hero'],
              ['servicesHeroImage', 'Biomedical Services Hero'],
              ['maintenanceHeroImage', 'Operating Theatre / Maintenance Hero'],
              ['laboratoryHeroImage', 'Clinical Laboratory Hero'],
              ['imagingHeroImage', 'Imaging & Ultrasound Hero'],
              ['contactHeroImage', 'Contact Page Hero'],
            ] as [keyof WebsiteSettings, string][]
          ).map(([field, label]) => (
            <div key={field} className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#073B4C]">{label}</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={String(form[field] || '')}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  className="flex-1 px-3 py-2 rounded-lg border border-[#073B4C]/20 text-xs"
                />
                <label className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#E9F5F7] text-[#073B4C] text-xs font-semibold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => handleHeroUpload(field, e)}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-3 rounded-lg bg-[#087E8B] hover:bg-[#073B4C] text-white text-sm font-semibold cursor-pointer"
        >
          {saving ? 'Saving Settings...' : 'Save Website Settings'}
        </button>
      </div>
    </form>
  );
};
