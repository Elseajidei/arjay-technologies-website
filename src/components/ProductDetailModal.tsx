import React, { useState } from 'react';
import { Mail, Phone, Stethoscope, X } from 'lucide-react';
import {
  buildMailtoUrl,
  buildQuotationWhatsAppUrl,
  PHONE_TEL_URL,
} from '../data/kenyanCatalogueSeed';
import { MedicalEquipment } from '../types';
import { BrandGlyph } from './SocialLinksBar';

interface ProductDetailModalProps {
  item: MedicalEquipment | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  item,
  onClose,
}) => {
  const [imgError, setImgError] = useState(false);

  if (!item) return null;

  const whatsappUrl = buildQuotationWhatsAppUrl(
    `${item.name} (${item.manufacturer} ${item.modelNumber})`
  );

  const mailUrl = buildMailtoUrl(
    `Quotation Request: ${item.manufacturer} ${item.modelNumber} — ARJAY TECHNOLOGIES`,
    `Hello ARJAY TECHNOLOGIES,\n\nI would like to request a quotation and availability details for:\n- Product: ${item.name}\n- Manufacturer: ${item.manufacturer}\n- Model: ${item.modelNumber}\n\nPlease assist me.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#073B4C]/70 backdrop-blur-sm overflow-y-auto"
    >
      <div className="bg-white w-full max-w-3xl rounded-2xl border border-[#B9975B]/40 shadow-2xl overflow-hidden my-8">
        <div className="bg-[#073B4C] px-6 py-4 flex items-center justify-between gap-4 border-b border-[#B9975B]/40">
          <div className="min-w-0">
            <p className="text-xs text-[#35B6C8] font-medium truncate">
              {item.categoryName} · {item.manufacturer} · {item.modelNumber}
            </p>
            <h2
              id="product-detail-title"
              className="font-display text-lg font-bold text-white truncate"
            >
              {item.name}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close equipment specifications"
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[82vh] overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#E9F5F7] border border-[#073B4C]/10">
              {!imgError && item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={`${item.manufacturer} ${item.modelNumber} — ${item.name}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                  <Stethoscope className="w-12 h-12 text-[#087E8B]/50 mb-2" />
                  <p className="font-mono text-xs text-[#073B4C]/70">
                    {item.manufacturer} {item.modelNumber}
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute bottom-2.5 right-3 px-2.5 py-0.5 rounded bg-white/80 backdrop-blur-[2px] text-[10px] font-display font-bold tracking-[0.14em] text-[#000080]/85 whitespace-nowrap"
              >
                ARJAY TECHNOLOGIES
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 bg-[#E9F5F7]/70 p-4 rounded-xl border border-[#073B4C]/10 text-xs">
                <div>
                  <p className="text-slate-500">Manufacturer</p>
                  <p className="font-semibold text-[#073B4C] mt-0.5">{item.manufacturer}</p>
                </div>
                <div>
                  <p className="text-slate-500">Model Number</p>
                  <p className="font-mono font-semibold text-[#073B4C] mt-0.5 tabular-nums">
                    {item.modelNumber}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Category</p>
                  <p className="font-semibold text-[#073B4C] mt-0.5">{item.categoryName}</p>
                </div>
                <div>
                  <p className="text-slate-500">Supply Condition</p>
                  <p className="font-semibold text-[#073B4C] mt-0.5">{item.condition}</p>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{item.description}</p>
              <p className="text-xs text-[#087E8B] font-medium">
                Equipment supply and quotations are handled directly by ARJAY TECHNOLOGIES via WhatsApp, telephone, or email.
              </p>
            </div>
          </div>

          <div className="border-t border-[#073B4C]/10 pt-5 space-y-3">
            <h3 className="font-display text-base font-bold text-[#073B4C]">
              Verified Manufacturer Specifications
            </h3>
            {item.specifications.length > 0 ? (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                {item.specifications.map((spec, idx) => (
                  <li
                    key={idx}
                    className="bg-[#E9F5F7]/50 border border-[#073B4C]/10 rounded-lg px-3.5 py-2.5 leading-snug"
                  >
                    {spec}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500">
                Detailed manufacturer datasheet available on enquiry.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#073B4C]/10">
            <p className="text-xs text-slate-500">
              No online prices or checkouts. Request a quotation directly via WhatsApp, Call, or Email.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#128C7E] hover:bg-[#075E54] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
              >
                <BrandGlyph name="whatsapp" className="w-4 h-4" />
                <span>REQUEST QUOTATION</span>
              </a>
              <a
                href={PHONE_TEL_URL}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#073B4C] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>Call</span>
              </a>
              <a
                href={mailUrl}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#073B4C]/20 text-[#073B4C] hover:bg-[#E9F5F7] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-[#087E8B]" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
