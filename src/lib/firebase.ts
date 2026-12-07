import { getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  BiomedicalService,
  EnquiryType,
  EquipmentCategory,
  EquipmentCondition,
  MedicalEquipment,
  QuotationRequest,
  QuotationStatus,
  WebsiteSettings,
} from '../types';
import {
  DEFAULT_SITE_SETTINGS,
  INITIAL_CATEGORIES,
  INITIAL_EQUIPMENT,
  INITIAL_SERVICES,
} from '../data/kenyanCatalogueSeed';
import {
  LEGACY_HERO_IMAGE_URLS,
  resolveUniqueCategoryHero,
  resolveUniqueEquipmentImage,
  resolveUniqueServiceImage,
} from '../data/imageInventory';

export const PRIMARY_ADMIN_EMAIL = 'jideijeevan50@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

const isConfigured =
  Boolean(firebaseConfig?.projectId) && firebaseConfig.projectId !== 'remixed-project-id';

const app = isConfigured
  ? getApps().length > 0
    ? getApps()[0]
    : initializeApp(firebaseConfig)
  : null;

export const auth = app ? getAuth(app) : null;
export const db =
  app && firebaseConfig.firestoreDatabaseId
    ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
    : app
      ? getFirestore(app)
      : null;

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid,
      email: auth?.currentUser?.email,
      emailVerified: auth?.currentUser?.emailVerified,
      isAnonymous: auth?.currentUser?.isAnonymous,
      tenantId: auth?.currentUser?.tenantId,
      providerInfo:
        auth?.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  if (!db) return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

export function subscribeToAuth(callback: (user: User | null) => void): () => void {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export async function signInWithGoogleAdmin(): Promise<User> {
  if (!auth) {
    throw new Error('Firebase Authentication is not configured.');
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

export async function signOutAdmin(): Promise<void> {
  if (auth) {
    await signOut(auth);
  }
}

export async function checkIsAuthorisedAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if ((user.email || '').toLowerCase() === PRIMARY_ADMIN_EMAIL) {
    return true;
  }
  if (!db) return false;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function uploadAdminImage(file: File): Promise<string> {
  if (!auth?.currentUser) {
    throw new Error('Administrator sign-in is required to upload photographs.');
  }
  const token = await auth.currentUser.getIdToken();
  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch('/api/upload', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody?.error || 'Failed to upload image file.');
  }

  const data = (await response.json()) as { url: string };
  return data.url;
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_\-]/g, '_');
}

function timestampToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (
    val &&
    typeof val === 'object' &&
    'toDate' in val &&
    typeof (val as { toDate: () => Date }).toDate === 'function'
  ) {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

// ================= PUBLIC CATALOGUE & WEBSITE READS =================

export async function fetchPublicCategories(): Promise<EquipmentCategory[]> {
  if (!db) return INITIAL_CATEGORIES;
  try {
    const q = query(collection(db, 'categories'), orderBy('sortOrder', 'asc'), limit(50));
    const snap = await getDocs(q);
    if (snap.empty) return INITIAL_CATEGORIES;
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        code: String(data.code || ''),
        name: String(data.name || ''),
        description: String(data.description || ''),
        sortOrder: Number(data.sortOrder || 0),
        heroImageUrl: resolveUniqueCategoryHero(d.id, String(data.heroImageUrl || '')),
        createdBy: String(data.createdBy || ''),
        createdAtIso: timestampToIso(data.createdAt),
        updatedAtIso: timestampToIso(data.updatedAt),
      };
    });
  } catch (error) {
    console.warn('Using baseline categories due to read fallback:', error);
    return INITIAL_CATEGORIES;
  }
}

export async function fetchPublicEquipment(): Promise<MedicalEquipment[]> {
  if (!db) return INITIAL_EQUIPMENT;
  try {
    const q = query(collection(db, 'equipment'), orderBy('name', 'asc'), limit(150));
    const snap = await getDocs(q);
    if (snap.empty) return INITIAL_EQUIPMENT;
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        name: String(data.name || ''),
        manufacturer: String(data.manufacturer || ''),
        modelNumber: String(data.modelNumber || ''),
        categoryId: String(data.categoryId || ''),
        categoryName: String(data.categoryName || ''),
        condition: (data.condition as EquipmentCondition) || 'New / Configured to Order',
        description: String(data.description || ''),
        specifications: Array.isArray(data.specifications)
          ? data.specifications.map((s) => String(s)).slice(0, 20)
          : [],
        imageUrl: resolveUniqueEquipmentImage(d.id, String(data.imageUrl || '')),
        featured: Boolean(data.featured),
        availabilityNote: String(data.availabilityNote || ''),
        createdBy: String(data.createdBy || ''),
        createdAtIso: timestampToIso(data.createdAt),
        updatedAtIso: timestampToIso(data.updatedAt),
      };
    });
  } catch (error) {
    console.warn('Using baseline equipment due to read fallback:', error);
    return INITIAL_EQUIPMENT;
  }
}

export async function fetchPublicServices(): Promise<BiomedicalService[]> {
  if (!db) return INITIAL_SERVICES;
  try {
    const q = query(collection(db, 'services'), orderBy('sortOrder', 'asc'), limit(50));
    const snap = await getDocs(q);
    if (snap.empty) return INITIAL_SERVICES;
    const docs = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: String(data.title || ''),
        slug: String(data.slug || ''),
        categoryTag: String(data.categoryTag || ''),
        summary: String(data.summary || ''),
        description: String(data.description || ''),
        deliverables: Array.isArray(data.deliverables)
          ? data.deliverables.map((s) => String(s)).slice(0, 12)
          : [],
        imageUrl: resolveUniqueServiceImage(d.id, String(data.imageUrl || '')),
        sortOrder: Number(data.sortOrder || 0),
        createdBy: String(data.createdBy || ''),
        createdAtIso: timestampToIso(data.createdAt),
        updatedAtIso: timestampToIso(data.updatedAt),
      };
    });
    const hasUpdatedEightServices = docs.some((s) => s.id === 'srv_supply');
    return hasUpdatedEightServices ? docs : INITIAL_SERVICES;
  } catch (error) {
    console.warn('Using baseline services due to read fallback:', error);
    return INITIAL_SERVICES;
  }
}

export async function fetchPublicSiteSettings(): Promise<WebsiteSettings> {
  if (!db) return DEFAULT_SITE_SETTINGS;
  try {
    const snap = await getDoc(doc(db, 'site_settings', 'main'));
    if (!snap.exists()) return DEFAULT_SITE_SETTINGS;
    const data = snap.data();
    const rawCompanyName = String(data.companyName || DEFAULT_SITE_SETTINGS.companyName);
    const normalizedCompanyName =
      rawCompanyName === 'Engineer Wekesa – Biomedical Engineering' ||
      rawCompanyName === 'RG Technologies' ||
      rawCompanyName === 'RJ Technologies'
        ? 'ARJAY TECHNOLOGIES'
        : rawCompanyName;
    const rawAbout = String(data.aboutSummary || DEFAULT_SITE_SETTINGS.aboutSummary);
    const normalizedAbout =
      rawAbout.startsWith('Engineer Wekesa – Biomedical Engineering') ||
      rawAbout.includes('Kenyan hospitals')
        ? DEFAULT_SITE_SETTINGS.aboutSummary
        : rawAbout;

    const rawHeadline = String(data.heroHeadline || DEFAULT_SITE_SETTINGS.heroHeadline);
    const normalizedHeadline =
      rawHeadline === 'Reliable Medical Equipment & Biomedical Engineering for Kenyan Healthcare'
        ? DEFAULT_SITE_SETTINGS.heroHeadline
        : rawHeadline;

    const rawTagline = String(data.tagline || DEFAULT_SITE_SETTINGS.tagline);
    const normalizedTagline = rawTagline.includes('Kenya')
      ? DEFAULT_SITE_SETTINGS.tagline
      : rawTagline;

    const rawSubheadline = String(data.heroSubheadline || DEFAULT_SITE_SETTINGS.heroSubheadline);
    const normalizedSubheadline = rawSubheadline.includes('across Kenya')
      ? DEFAULT_SITE_SETTINGS.heroSubheadline
      : rawSubheadline;

    const rawLocation = String(data.location || DEFAULT_SITE_SETTINGS.location);
    const normalizedLocation = rawLocation.includes('Nairobi, Kenya')
      ? DEFAULT_SITE_SETTINGS.location
      : rawLocation;

    const rawFb = String(data.facebookUrl || '').trim();
    const normalizedFb =
      !rawFb || rawFb === 'http://facebook.com/' || rawFb === 'https://facebook.com/'
        ? DEFAULT_SITE_SETTINGS.facebookUrl
        : rawFb;

    const pickExclusiveHeroSetting = (rawValue: unknown, defaultValue: string): string => {
      const cleaned = String(rawValue || '').trim();
      if (!cleaned || (LEGACY_HERO_IMAGE_URLS.has(cleaned) && cleaned !== defaultValue)) {
        return defaultValue;
      }
      return cleaned;
    };

    return {
      companyName: normalizedCompanyName,
      tagline: normalizedTagline,
      heroHeadline: normalizedHeadline,
      heroSubheadline: normalizedSubheadline,
      aboutSummary: normalizedAbout,
      homeHeroImage: pickExclusiveHeroSetting(data.homeHeroImage, DEFAULT_SITE_SETTINGS.homeHeroImage),
      catalogueHeroImage: pickExclusiveHeroSetting(
        data.catalogueHeroImage,
        DEFAULT_SITE_SETTINGS.catalogueHeroImage
      ),
      servicesHeroImage: pickExclusiveHeroSetting(
        data.servicesHeroImage,
        DEFAULT_SITE_SETTINGS.servicesHeroImage
      ),
      maintenanceHeroImage: pickExclusiveHeroSetting(
        data.maintenanceHeroImage,
        DEFAULT_SITE_SETTINGS.maintenanceHeroImage
      ),
      laboratoryHeroImage: pickExclusiveHeroSetting(
        data.laboratoryHeroImage,
        DEFAULT_SITE_SETTINGS.laboratoryHeroImage
      ),
      imagingHeroImage: pickExclusiveHeroSetting(
        data.imagingHeroImage,
        DEFAULT_SITE_SETTINGS.imagingHeroImage
      ),
      contactHeroImage: pickExclusiveHeroSetting(
        data.contactHeroImage,
        DEFAULT_SITE_SETTINGS.contactHeroImage
      ),
      whatsappNumber: String(data.whatsappNumber || DEFAULT_SITE_SETTINGS.whatsappNumber),
      email: String(data.email || DEFAULT_SITE_SETTINGS.email),
      facebookUrl: normalizedFb,
      location: normalizedLocation,
      workingHours: String(data.workingHours || DEFAULT_SITE_SETTINGS.workingHours),
      updatedBy: String(data.updatedBy || ''),
      updatedAtIso: timestampToIso(data.updatedAt),
    };
  } catch (error) {
    console.warn('Using baseline site settings due to read fallback:', error);
    return DEFAULT_SITE_SETTINGS;
  }
}

// ================= PUBLIC QUOTATION SUBMISSION =================

export async function submitQuotationRequest(input: {
  fullName: string;
  institution: string;
  phoneNumber: string;
  email: string;
  enquiryType: EnquiryType;
  selectedEquipment: string;
  manufacturerAndModel: string;
  quantity: number;
  additionalRequirements: string;
}): Promise<string> {
  if (!db) {
    throw new Error('Database connection unavailable. Please use direct WhatsApp or Email below.');
  }
  const cleanPhone = input.phoneNumber.trim().replace(/[^0-9+\-\s()]/g, '').slice(0, 25);
  if (cleanPhone.length < 7) {
    throw new Error('Please enter a valid phone number including country code (at least 7 digits).');
  }

  const quotationId = makeDocId('qt');
  try {
    await setDoc(doc(db, 'quotations', quotationId), {
      fullName: input.fullName.trim().slice(0, 100),
      institution: input.institution.trim().slice(0, 160),
      phoneNumber: cleanPhone,
      email: input.email.trim().slice(0, 160),
      enquiryType: input.enquiryType,
      selectedEquipment: (input.selectedEquipment || 'General Enquiry').trim().slice(0, 160),
      manufacturerAndModel: (input.manufacturerAndModel || 'To be advised').trim().slice(0, 160),
      quantity: Math.max(1, Math.min(10000, Math.round(Number(input.quantity) || 1))),
      additionalRequirements: input.additionalRequirements.trim().slice(0, 2000),
      status: 'new',
      adminNotes: '',
      followUpDate: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return quotationId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `quotations/${quotationId}`);
  }
}

// ================= ADMIN LIVE SUBSCRIPTIONS & MUTATIONS =================

export function subscribeAdminQuotations(
  enabled: boolean,
  onUpdate: (items: QuotationRequest[]) => void
): () => void {
  if (!db || !enabled) {
    onUpdate([]);
    return () => {};
  }
  const q = query(collection(db, 'quotations'), orderBy('createdAt', 'desc'), limit(200));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: QuotationRequest[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          fullName: String(data.fullName || ''),
          institution: String(data.institution || ''),
          phoneNumber: String(data.phoneNumber || ''),
          email: String(data.email || ''),
          enquiryType: (data.enquiryType as EnquiryType) || 'equipment_quotation',
          selectedEquipment: String(data.selectedEquipment || ''),
          manufacturerAndModel: String(data.manufacturerAndModel || ''),
          quantity: Number(data.quantity || 1),
          additionalRequirements: String(data.additionalRequirements || ''),
          status: (data.status as QuotationStatus) || 'new',
          adminNotes: String(data.adminNotes || ''),
          followUpDate: String(data.followUpDate || ''),
          createdAtIso: timestampToIso(data.createdAt),
          updatedAtIso: timestampToIso(data.updatedAt),
        };
      });
      onUpdate(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'quotations');
    }
  );
}

export async function initializeCloudCatalogueFromBaseline(): Promise<void> {
  if (!db || !auth?.currentUser) throw new Error('Verified administrator session required.');
  const uid = auth.currentUser.uid;
  const batch = writeBatch(db);

  for (const cat of INITIAL_CATEGORIES) {
    batch.set(doc(db, 'categories', cat.id), {
      code: cat.code.slice(0, 10),
      name: cat.name.slice(0, 100),
      description: cat.description.slice(0, 500),
      sortOrder: cat.sortOrder,
      heroImageUrl: cat.heroImageUrl.slice(0, 600),
      createdBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  for (const eq of INITIAL_EQUIPMENT) {
    batch.set(doc(db, 'equipment', eq.id), {
      name: eq.name.slice(0, 140),
      manufacturer: eq.manufacturer.slice(0, 100),
      modelNumber: eq.modelNumber.slice(0, 80),
      categoryId: eq.categoryId,
      categoryName: eq.categoryName.slice(0, 100),
      condition: eq.condition,
      description: eq.description.slice(0, 1500),
      specifications: eq.specifications.slice(0, 20).map((s) => s.slice(0, 200)),
      imageUrl: eq.imageUrl.slice(0, 600),
      featured: eq.featured,
      availabilityNote: eq.availabilityNote.slice(0, 200),
      createdBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  for (const srv of INITIAL_SERVICES) {
    batch.set(doc(db, 'services', srv.id), {
      title: srv.title.slice(0, 120),
      slug: srv.slug.slice(0, 80),
      categoryTag: srv.categoryTag.slice(0, 60),
      summary: srv.summary.slice(0, 300),
      description: srv.description.slice(0, 1500),
      deliverables: srv.deliverables.slice(0, 12).map((d) => d.slice(0, 200)),
      imageUrl: srv.imageUrl.slice(0, 600),
      sortOrder: srv.sortOrder,
      createdBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  batch.set(doc(db, 'site_settings', 'main'), {
    companyName: DEFAULT_SITE_SETTINGS.companyName.slice(0, 120),
    tagline: DEFAULT_SITE_SETTINGS.tagline.slice(0, 200),
    heroHeadline: DEFAULT_SITE_SETTINGS.heroHeadline.slice(0, 180),
    heroSubheadline: DEFAULT_SITE_SETTINGS.heroSubheadline.slice(0, 500),
    aboutSummary: DEFAULT_SITE_SETTINGS.aboutSummary.slice(0, 1500),
    homeHeroImage: DEFAULT_SITE_SETTINGS.homeHeroImage.slice(0, 600),
    catalogueHeroImage: DEFAULT_SITE_SETTINGS.catalogueHeroImage.slice(0, 600),
    servicesHeroImage: DEFAULT_SITE_SETTINGS.servicesHeroImage.slice(0, 600),
    maintenanceHeroImage: DEFAULT_SITE_SETTINGS.maintenanceHeroImage.slice(0, 600),
    laboratoryHeroImage: DEFAULT_SITE_SETTINGS.laboratoryHeroImage.slice(0, 600),
    imagingHeroImage: DEFAULT_SITE_SETTINGS.imagingHeroImage.slice(0, 600),
    contactHeroImage: DEFAULT_SITE_SETTINGS.contactHeroImage.slice(0, 600),
    whatsappNumber: DEFAULT_SITE_SETTINGS.whatsappNumber.slice(0, 25),
    email: DEFAULT_SITE_SETTINGS.email.slice(0, 160),
    facebookUrl: DEFAULT_SITE_SETTINGS.facebookUrl.slice(0, 300),
    location: DEFAULT_SITE_SETTINGS.location.slice(0, 160),
    workingHours: DEFAULT_SITE_SETTINGS.workingHours.slice(0, 120),
    updatedBy: uid,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'catalogue_seed');
  }
}

export async function saveCategoryInFirestore(
  input: Omit<EquipmentCategory, 'createdBy' | 'createdAtIso' | 'updatedAtIso'>,
  isExistingInCloud: boolean
): Promise<string> {
  if (!db || !auth?.currentUser) throw new Error('Administrator session required.');
  const uid = auth.currentUser.uid;
  const catId = input.id || makeDocId('cat');
  const payload = {
    code: input.code.trim().slice(0, 10),
    name: input.name.trim().slice(0, 100),
    description: input.description.trim().slice(0, 500),
    sortOrder: Math.max(0, Math.min(999, Number(input.sortOrder) || 0)),
    heroImageUrl: input.heroImageUrl.trim().slice(0, 600),
  };

  try {
    if (isExistingInCloud) {
      await updateDoc(doc(db, 'categories', catId), {
        ...payload,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'categories', catId), {
        ...payload,
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return catId;
  } catch (error) {
    handleFirestoreError(
      error,
      isExistingInCloud ? OperationType.UPDATE : OperationType.CREATE,
      `categories/${catId}`
    );
  }
}

export async function deleteCategoryInFirestore(categoryId: string): Promise<void> {
  if (!db || !auth?.currentUser) throw new Error('Administrator session required.');
  try {
    await deleteDoc(doc(db, 'categories', categoryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `categories/${categoryId}`);
  }
}

export async function saveEquipmentInFirestore(
  input: Omit<MedicalEquipment, 'createdBy' | 'createdAtIso' | 'updatedAtIso'>,
  isExistingInCloud: boolean
): Promise<string> {
  if (!db || !auth?.currentUser) throw new Error('Administrator session required.');
  const uid = auth.currentUser.uid;
  const eqId = input.id || makeDocId('eq');
  const cleanSpecs = input.specifications
    .map((s) => s.trim().slice(0, 200))
    .filter((s) => s.length > 0)
    .slice(0, 20);

  const payload = {
    name: input.name.trim().slice(0, 140),
    manufacturer: input.manufacturer.trim().slice(0, 100),
    modelNumber: input.modelNumber.trim().slice(0, 80),
    categoryId: input.categoryId,
    categoryName: input.categoryName.trim().slice(0, 100),
    condition: input.condition,
    description: input.description.trim().slice(0, 1500),
    specifications: cleanSpecs,
    imageUrl: input.imageUrl.trim().slice(0, 600),
    featured: Boolean(input.featured),
    availabilityNote: (input.availabilityNote || 'Quotation & lead time confirmed upon enquiry')
      .trim()
      .slice(0, 200),
  };

  try {
    if (isExistingInCloud) {
      await updateDoc(doc(db, 'equipment', eqId), {
        ...payload,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'equipment', eqId), {
        ...payload,
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return eqId;
  } catch (error) {
    handleFirestoreError(
      error,
      isExistingInCloud ? OperationType.UPDATE : OperationType.CREATE,
      `equipment/${eqId}`
    );
  }
}

export async function deleteEquipmentInFirestore(equipmentId: string): Promise<void> {
  if (!db || !auth?.currentUser) throw new Error('Administrator session required.');
  try {
    await deleteDoc(doc(db, 'equipment', equipmentId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `equipment/${equipmentId}`);
  }
}

export async function saveServiceInFirestore(
  input: Omit<BiomedicalService, 'createdBy' | 'createdAtIso' | 'updatedAtIso'>,
  isExistingInCloud: boolean
): Promise<string> {
  if (!db || !auth?.currentUser) throw new Error('Administrator session required.');
  const uid = auth.currentUser.uid;
  const srvId = input.id || makeDocId('srv');
  const cleanSlug =
    input.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80) || 'biomedical-service';
  const cleanDeliverables = input.deliverables
    .map((d) => d.trim().slice(0, 200))
    .filter((d) => d.length > 0)
    .slice(0, 12);

  const payload = {
    title: input.title.trim().slice(0, 120),
    slug: cleanSlug,
    categoryTag: input.categoryTag.trim().slice(0, 60),
    summary: input.summary.trim().slice(0, 300),
    description: input.description.trim().slice(0, 1500),
    deliverables: cleanDeliverables,
    imageUrl: input.imageUrl.trim().slice(0, 600),
    sortOrder: Math.max(0, Math.min(999, Number(input.sortOrder) || 0)),
  };

  try {
    if (isExistingInCloud) {
      await updateDoc(doc(db, 'services', srvId), {
        ...payload,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'services', srvId), {
        ...payload,
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return srvId;
  } catch (error) {
    handleFirestoreError(
      error,
      isExistingInCloud ? OperationType.UPDATE : OperationType.CREATE,
      `services/${srvId}`
    );
  }
}

export async function deleteServiceInFirestore(serviceId: string): Promise<void> {
  if (!db || !auth?.currentUser) throw new Error('Administrator session required.');
  try {
    await deleteDoc(doc(db, 'services', serviceId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `services/${serviceId}`);
  }
}

export async function updateQuotationInFirestore(
  quotationId: string,
  updates: {
    status: QuotationStatus;
    adminNotes: string;
    followUpDate: string;
  }
): Promise<void> {
  if (!db || !auth?.currentUser) throw new Error('Administrator session required.');
  try {
    await updateDoc(doc(db, 'quotations', quotationId), {
      status: updates.status,
      adminNotes: updates.adminNotes.trim().slice(0, 1500),
      followUpDate: updates.followUpDate.trim().slice(0, 20),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `quotations/${quotationId}`);
  }
}

export async function deleteQuotationInFirestore(quotationId: string): Promise<void> {
  if (!db || !auth?.currentUser) throw new Error('Administrator session required.');
  try {
    await deleteDoc(doc(db, 'quotations', quotationId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `quotations/${quotationId}`);
  }
}

export async function saveSiteSettingsInFirestore(settings: WebsiteSettings): Promise<void> {
  if (!db || !auth?.currentUser) throw new Error('Administrator session required.');
  const uid = auth.currentUser.uid;
  try {
    await setDoc(doc(db, 'site_settings', 'main'), {
      companyName: settings.companyName.trim().slice(0, 120),
      tagline: settings.tagline.trim().slice(0, 200),
      heroHeadline: settings.heroHeadline.trim().slice(0, 180),
      heroSubheadline: settings.heroSubheadline.trim().slice(0, 500),
      aboutSummary: settings.aboutSummary.trim().slice(0, 1500),
      homeHeroImage: settings.homeHeroImage.trim().slice(0, 600),
      catalogueHeroImage: settings.catalogueHeroImage.trim().slice(0, 600),
      servicesHeroImage: settings.servicesHeroImage.trim().slice(0, 600),
      maintenanceHeroImage: settings.maintenanceHeroImage.trim().slice(0, 600),
      laboratoryHeroImage: settings.laboratoryHeroImage.trim().slice(0, 600),
      imagingHeroImage: settings.imagingHeroImage.trim().slice(0, 600),
      contactHeroImage: settings.contactHeroImage.trim().slice(0, 600),
      whatsappNumber: settings.whatsappNumber.trim().slice(0, 25),
      email: settings.email.trim().slice(0, 160),
      facebookUrl: settings.facebookUrl.trim().slice(0, 300),
      location: settings.location.trim().slice(0, 160),
      workingHours: settings.workingHours.trim().slice(0, 120),
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'site_settings/main');
  }
}
