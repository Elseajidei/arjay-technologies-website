import React, { useState } from 'react';
import { Eye, Mail, Phone, Stethoscope } from 'lucide-react';
import {
  buildMailtoUrl,
  buildQuotationWhatsAppUrl,
  PHONE_TEL_URL,
} from '../data/kenyanCatalogueSeed';
import { MedicalEquipment, WebsiteSettings } from '../types';
import { BrandGlyph } from './SocialLinksBar';

interface ProductCardProps {
  item: MedicalEquipment;
  settings?: WebsiteSettings;
  onViewDetails: (item: MedicalEquipment) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  item,
  onViewDetails,
}) => {
  const [imgError, setImgError] = useState(false);

  const quotationWhatsAppUrl = buildQuotationWhatsAppUrl(
    `${item.name} (${item.manufacturer} ${item.modelNumber})`
  );

  const quotationMailUrl = buildMailtoUrl(
    `Quotation Request: ${item.manufacturer} ${item.modelNumber} — ARJAY TECHNOLOGIES`,
    `Hello ARJAY TECHNOLOGIES,\n\nI would like to request a quotation for:\n- Product: ${item.name}\n- Manufacturer: ${item.manufacturer}\n- Model Number: ${item.modelNumber}\n- Category: ${item.categoryName}\n\nPlease assist me.`
  );

  return (
    <article className="group bg-white border border-[#073B4C]/12 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
      <div>
        {/* Product Photograph with Navy Blue Watermark & subtle hover zoom */}
        <div className="relative aspect-[4/3] w-full bg-[#E9F5F7] overflow-hidden border-b border-[#073B4C]/10">
          {!imgError && item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={`${item.manufacturer} ${item.modelNumber} — ${item.name}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#E9F5F7] to-white">
              <Stethoscope className="w-10 h-10 text-[#087E8B]/50 mb-2" />
              <p className="font-mono text-xs text-[#073B4C]/70">
                {item.manufacturer} · {item.modelNumber}
              </p>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute bottom-2 right-2.5 px-2 py-0.5 rounded bg-white/80 backdrop-blur-[2px] text-[10px] font-display font-bold tracking-[0.14em] text-[#000080]/85 whitespace-nowrap"
          >
            ARJAY TECHNOLOGIES
          </div>
        </div>

        {/* Product Details */}
        <div className="p-5 space-y-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#087E8B] font-medium">
            <span>{item.categoryName}</span>
            <span aria-hidden="true">·</span>
            <span>{item.manufacturer}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-[#073B4C] font-semibold">
              {item.modelNumber}
            </span>
          </div>

          <h3 className="font-display text-base sm:text-lg font-bold text-[#073B4C] leading-snug">
            {item.name}
          </h3>

          <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
            {item.description}
          </p>

          {item.specifications.length > 0 && (
            <div className="pt-2 border-t border-[#073B4C]/8 space-y-1.5">
              <p className="text-xs font-semibold text-[#073B4C]">
                Technical Specifications
              </p>
              <ul className="space-y-1 text-xs text-slate-600">
                {item.specifications.slice(0, 3).map((spec, idx) => (
                  <li key={idx} className="leading-snug line-clamp-1">
                    - {spec}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Direct Quotation Channels (No Prices / No Cart / No Forms) */}
      <div className="px-5 pb-5 pt-2 space-y-2.5">
        <p className="text-[11px] text-slate-500">
          {item.condition} · Quotations issued directly by ARJAY TECHNOLOGIES
        </p>

        <a
          href={quotationWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#128C7E] hover:bg-[#075E54] text-white text-xs font-bold tracking-wide transition-colors whitespace-nowrap"
        >
          <BrandGlyph name="whatsapp" className="w-4 h-4 shrink-0" />
          <span>REQUEST QUOTATION</span>
        </a>

        <div className="grid grid-cols-3 gap-2">
          <a
            href={PHONE_TEL_URL}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg border border-[#073B4C]/20 text-[#073B4C] hover:bg-[#E9F5F7] text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#087E8B] shrink-0" />
            <span>Call</span>
          </a>

          <a
            href={quotationMailUrl}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg border border-[#073B4C]/20 text-[#073B4C] hover:bg-[#E9F5F7] text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5 text-[#087E8B] shrink-0" />
            <span>Email</span>
          </a>

          <button
            type="button"
            onClick={() => onViewDetails(item)}
            aria-label={`View specifications for ${item.name}`}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg border border-[#073B4C]/20 text-[#073B4C] hover:bg-[#E9F5F7] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5 shrink-0" />
            <span>Specs</span>
          </button>
        </div>
      </div>
    </article>
  );
};
