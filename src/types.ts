export type PageRoute =
  | 'home'
  | 'maintenance'
  | 'repair'
  | 'supply'
  | 'calibration'
  | 'consultancy'
  | 'services'
  | 'equipment'
  | 'projects'
  | 'team'
  | 'about'
  | 'quotation'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'admin';

export type EquipmentCondition =
  | 'New'
  | 'Refurbished (Verified)'
  | 'New / Configured to Order';

export type EnquiryType =
  | 'equipment_quotation'
  | 'biomedical_service'
  | 'maintenance_repair'
  | 'general_consultation';

export type QuotationStatus =
  | 'new'
  | 'reviewed'
  | 'quoted'
  | 'follow_up'
  | 'completed'
  | 'archived';

export interface EquipmentCategory {
  id: string;
  code: string;
  name: string;
  description: string;
  sortOrder: number;
  heroImageUrl: string;
  createdBy: string;
  createdAtIso?: string;
  updatedAtIso?: string;
}

export interface MedicalEquipment {
  id: string;
  name: string;
  manufacturer: string;
  modelNumber: string;
  categoryId: string;
  categoryName: string;
  condition: EquipmentCondition;
  description: string;
  specifications: string[];
  imageUrl: string;
  featured: boolean;
  availabilityNote: string;
  createdBy: string;
  createdAtIso?: string;
  updatedAtIso?: string;
}

export interface BiomedicalService {
  id: string;
  title: string;
  slug: string;
  categoryTag: string;
  summary: string;
  description: string;
  deliverables: string[];
  imageUrl: string;
  sortOrder: number;
  createdBy: string;
  createdAtIso?: string;
  updatedAtIso?: string;
}

export interface QuotationRequest {
  id: string;
  fullName: string;
  institution: string;
  phoneNumber: string;
  email: string;
  enquiryType: EnquiryType;
  selectedEquipment: string;
  manufacturerAndModel: string;
  quantity: number;
  additionalRequirements: string;
  status: QuotationStatus;
  adminNotes: string;
  followUpDate: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface WebsiteSettings {
  companyName: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  aboutSummary: string;
  homeHeroImage: string;
  catalogueHeroImage: string;
  servicesHeroImage: string;
  maintenanceHeroImage: string;
  laboratoryHeroImage: string;
  imagingHeroImage: string;
  contactHeroImage: string;
  whatsappNumber: string;
  email: string;
  facebookUrl: string;
  location: string;
  workingHours: string;
  updatedBy?: string;
  updatedAtIso?: string;
}

export interface QuotationPrefill {
  enquiryType: EnquiryType;
  selectedEquipment: string;
  manufacturerAndModel: string;
  quantity?: number;
  notes?: string;
}
