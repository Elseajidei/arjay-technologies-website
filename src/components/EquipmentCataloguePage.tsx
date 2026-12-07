import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Mail, Phone, Search } from 'lucide-react';
import {
  buildMailtoUrl,
  buildQuotationWhatsAppUrl,
  CLINICAL_IMAGES,
  PHONE_TEL_URL,
} from '../data/kenyanCatalogueSeed';
import { resolveUniqueCategoryHero } from '../data/imageInventory';
import {
  EquipmentCategory,
  MedicalEquipment,
  WebsiteSettings,
} from '../types';
import { PageHero } from './PageHero';
import { ProductCard } from './ProductCard';
import { RevealSection } from './RevealSection';
import { BrandGlyph, DirectContactPanel } from './SocialLinksBar';

interface EquipmentCataloguePageProps {
  categories: EquipmentCategory[];
  equipment: MedicalEquipment[];
  selectedCategoryId: string;
  initialSearchTerm?: string;
  settings: WebsiteSettings;
  onSelectCategory: (categoryId: string) => void;
  onViewProduct: (item: MedicalEquipment) => void;
}

export const EquipmentCataloguePage: React.FC<EquipmentCataloguePageProps> = ({
  categories,
  equipment,
  selectedCategoryId,
  initialSearchTerm = '',
  settings,
  onSelectCategory,
  onViewProduct,
}) => {
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [selectedManufacturer, setSelectedManufacturer] = useState('all');

  useEffect(() => {
    setSearchTerm(initialSearchTerm);
  }, [initialSearchTerm]);

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === selectedCategoryId) || null,
    [categories, selectedCategoryId]
  );

  const manufacturers = useMemo(() => {
    const set = new Set<string>();
    equipment.forEach((e) => {
      if (e.manufacturer) set.add(e.manufacturer);
    });
    return Array.from(set).sort();
  }, [equipment]);

  const filteredEquipment = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return equipment.filter((item) => {
      const catOk = selectedCategoryId === 'all' || item.categoryId === selectedCategoryId;
      const mfgOk =
        selectedManufacturer === 'all' || item.manufacturer === selectedManufacturer;
      const searchOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q) ||
        item.modelNumber.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catOk && mfgOk && searchOk;
    });
  }, [equipment, selectedCategoryId, selectedManufacturer, searchTerm]);

  const heroImage = useMemo(() => {
    if (activeCategory) {
      return resolveUniqueCategoryHero(activeCategory.id, activeCategory.heroImageUrl);
    }
    return settings.catalogueHeroImage || CLINICAL_IMAGES.equipmentShowroom;
  }, [activeCategory, settings]);

  return (
    <div className="relative z-10">
      <PageHero
        compact
        kicker={
          activeCategory
            ? `Equipment Category ${activeCategory.code} · Kenya & Pan-African Supply`
            : 'ARJAY TECHNOLOGIES · Products & Medical Equipment Catalogue'
        }
        title={activeCategory ? activeCategory.name : 'Medical Equipment Catalogue & Products'}
        subtitle={
          activeCategory
            ? activeCategory.description
            : 'Authentic medical systems relevant to Kenyan hospitals, clinics, and laboratories, available for quotation enquiries across Africa. No online prices, carts, or forms.'
        }
        imageUrl={heroImage}
        imageAlt={
          activeCategory
            ? `${activeCategory.name} medical equipment`
            : 'Professional medical equipment showroom'
        }
        primaryActionLabel="REQUEST QUOTATION"
        onPrimaryAction={() =>
          window.open(
            buildQuotationWhatsAppUrl(
              activeCategory ? `${activeCategory.name} medical equipment` : undefined
            ),
            '_blank',
            'noopener,noreferrer'
          )
        }
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Search & Manufacturer Filter */}
        <div className="bg-white border border-[#073B4C]/15 rounded-xl p-4 shadow-sm flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#087E8B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by product name, manufacturer, model number, or category..."
              aria-label="Search medical equipment catalogue"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#073B4C]/15 bg-[#E9F5F7]/30 text-sm text-[#073B4C] focus:outline-none focus:border-[#087E8B]"
            />
          </div>

          <select
            value={selectedManufacturer}
            onChange={(e) => setSelectedManufacturer(e.target.value)}
            aria-label="Filter by manufacturer"
            className="md:w-56 px-3.5 py-2.5 rounded-lg border border-[#073B4C]/15 bg-white text-sm text-[#073B4C] focus:outline-none focus:border-[#087E8B]"
          >
            <option value="all">All Manufacturers</option>
            {manufacturers.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategoryId === 'all'
                ? 'bg-[#073B4C] text-white'
                : 'bg-[#E9F5F7] text-[#073B4C] hover:bg-[#35B6C8]/25'
            }`}
          >
            All Categories ({equipment.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategoryId === cat.id
                  ? 'bg-[#087E8B] text-white'
                  : 'bg-[#E9F5F7] text-[#073B4C] hover:bg-[#35B6C8]/25'
              }`}
            >
              {cat.code}. {cat.name}
            </button>
          ))}
        </div>

        {/* Results Grid */}
        {filteredEquipment.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEquipment.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                settings={settings}
                onViewDetails={onViewProduct}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#E9F5F7]/70 border border-[#073B4C]/12 rounded-2xl p-8 sm:p-10 text-center max-w-2xl mx-auto space-y-4">
            <h2 className="font-display text-xl font-bold text-[#073B4C]">
              {activeCategory
                ? `${activeCategory.name} — Request a Direct Quotation`
                : 'No Matching Catalogue Entry Found'}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {activeCategory
                ? `Tell ARJAY TECHNOLOGIES your required ${activeCategory.name.toLowerCase()} models directly via WhatsApp, phone, or email for quotation assistance.`
                : 'No listed model matched your current filter. Click REQUEST QUOTATION to reach ARJAY TECHNOLOGIES directly.'}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <a
                href={buildQuotationWhatsAppUrl(
                  activeCategory ? `${activeCategory.name} equipment` : searchTerm || 'medical equipment'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#128C7E] hover:bg-[#075E54] text-white text-sm font-bold"
              >
                <BrandGlyph name="whatsapp" className="w-4 h-4" />
                <span>REQUEST QUOTATION</span>
              </a>
              <a
                href={PHONE_TEL_URL}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#073B4C] text-white text-sm font-semibold"
              >
                <Phone className="w-4 h-4" />
                <span>Call</span>
              </a>
              <a
                href={buildMailtoUrl(
                  `Quotation Request: ${activeCategory ? activeCategory.name : 'Catalogue'} — ARJAY TECHNOLOGIES`
                )}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#073B4C]/20 bg-white text-[#073B4C] hover:bg-[#E9F5F7] text-sm font-semibold"
              >
                <Mail className="w-4 h-4 text-[#087E8B]" />
                <span>Email</span>
              </a>
              {selectedCategoryId !== 'all' && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('all');
                    setSearchTerm('');
                    setSelectedManufacturer('all');
                  }}
                  className="px-5 py-2.5 rounded-lg border border-[#073B4C]/20 bg-white text-[#073B4C] text-sm font-semibold hover:bg-[#E9F5F7] cursor-pointer"
                >
                  Show All Listed Equipment
                </button>
              )}
            </div>
          </div>
        )}

        {/* All 14 Clinical Categories A–N Directory */}
        <RevealSection className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#073B4C]">
              Equipment Categories (A – N)
            </h2>
            {selectedCategoryId !== 'all' && (
              <button
                type="button"
                onClick={() => onSelectCategory('all')}
                className="text-xs sm:text-sm font-semibold text-[#087E8B] hover:text-[#073B4C] cursor-pointer"
              >
                Show All Categories
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onSelectCategory(cat.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`group text-left border rounded-xl p-4 transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  selectedCategoryId === cat.id
                    ? 'bg-[#E9F5F7] border-[#087E8B]'
                    : 'bg-[#E9F5F7]/45 hover:bg-[#E9F5F7] border-[#073B4C]/12 hover:border-[#087E8B]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#B9975B]">
                    Category {cat.code}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#087E8B] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
                <h3 className="font-display text-sm font-bold text-[#073B4C]">{cat.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {cat.description}
                </p>
              </button>
            ))}
          </div>
        </RevealSection>

        <RevealSection>
          <DirectContactPanel
            email={settings.email}
            whatsapp={settings.whatsappNumber}
            facebookUrl={settings.facebookUrl}
            contextLabel="Medical Equipment Supply & Product Quotations"
          />
        </RevealSection>
      </section>
    </div>
  );
};
