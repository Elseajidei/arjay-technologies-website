import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

export interface DailySubject {
  id: string;
  title: string;
  altText: string;
  prompt: string;
  backupUrl: string;
}

export interface DailyImageHistoryEntry {
  dateKey: string;
  subjectId: string;
  subjectTitle: string;
  imageUrl: string;
  altText: string;
  source: 'ai_generated' | 'backup_pool';
  generatedAtIso: string;
  aiMessage?: string;
}

interface DailyImageState {
  current: DailyImageHistoryEntry;
  history: DailyImageHistoryEntry[];
}

export const DAILY_BIOMEDICAL_SUBJECTS: DailySubject[] = [
  {
    id: 'biomedical_servicing',
    title: 'Biomedical Engineers Servicing Medical Equipment',
    altText:
      'Biomedical engineer inspecting, servicing, and testing clinical hospital equipment',
    prompt:
      'Editorial wide-angle clinical photograph of a qualified biomedical engineer in dark navy technical coat calibrating and servicing a multiparameter hospital patient monitor in a bright modern hospital engineering suite, clean medical lighting, 8k photorealistic.',
    backupUrl: '/photos/heroes/hero_services.jpg',
  },
  {
    id: 'hospital_monitoring',
    title: 'Hospital Patient Monitoring Equipment',
    altText:
      'Multiparameter patient monitoring equipment inside a modern hospital ward',
    prompt:
      'Photorealistic wide-angle hospital photograph of modern bedside multiparameter patient monitors displaying clean ECG and SpO2 waveforms beside a modern clinical bed, serene medical navy and teal lighting.',
    backupUrl: '/photos/heroes/hero_home.jpg',
  },
  {
    id: 'laboratory_equipment',
    title: 'Clinical Laboratory Equipment',
    altText:
      'Automated haematology and biochemistry clinical laboratory equipment',
    prompt:
      'Photorealistic wide-angle photograph of a pristine hospital clinical laboratory equipped with automated haematology and biochemistry analysers, benchtop centrifuge, and optical microscope, crisp cool daylight.',
    backupUrl: '/photos/heroes/hero_calibration.jpg',
  },
  {
    id: 'icu_equipment',
    title: 'Intensive Care Unit (ICU) Equipment',
    altText:
      'Intensive Care Unit medical monitoring, infusion pumps, and respiratory equipment',
    prompt:
      'Wide-angle clinical photograph of an organized hospital Intensive Care Unit (ICU) bay featuring infusion pumps, syringe pumps, patient monitor, and medical oxygen delivery console, realistic architectural hospital photography.',
    backupUrl: '/photos/heroes/hero_contact.jpg',
  },
  {
    id: 'operating_theatre',
    title: 'Operating Theatre Equipment',
    altText:
      'Modern surgical operating theatre with LED surgical lights and anaesthesia workstation',
    prompt:
      'Wide-angle photorealistic photograph of a sterile modern hospital operating theatre with overhead dual-dome LED surgical lights, anaesthesia workstation, and surgical monitoring rack, crisp clinical lighting.',
    backupUrl: '/photos/heroes/hero_projects.jpg',
  },
  {
    id: 'diagnostic_machines',
    title: 'Hospital Diagnostic Machines',
    altText:
      'Hospital diagnostic ultrasound and clinical imaging machines',
    prompt:
      'Photorealistic wide-angle photograph of a modern hospital diagnostic ultrasound and medical imaging room featuring a portable digital ultrasound scanner and high-resolution monitor, serene clinical aesthetic.',
    backupUrl: '/photos/heroes/hero_supply.jpg',
  },
  {
    id: 'modern_medical_tech',
    title: 'Modern Medical Technology Showroom',
    altText:
      'Modern medical technology including ECG machines, autoclaves, and oxygen concentrators',
    prompt:
      'Photorealistic wide-angle clinical equipment suite displaying modern ECG machines, medical oxygen concentrators, tabletop steam autoclave, and diagnostic monitors arranged cleanly on medical-grade benches.',
    backupUrl: '/photos/heroes/hero_products.jpg',
  },
];

const DAILY_HERO_DIR = path.resolve(process.cwd(), 'public', 'daily-hero');
const STATE_FILE_PATH = path.resolve(process.cwd(), 'data', 'daily-image-history.json');

function ensureDirectories() {
  if (!fs.existsSync(DAILY_HERO_DIR)) {
    fs.mkdirSync(DAILY_HERO_DIR, { recursive: true });
  }
  const dataDir = path.dirname(STATE_FILE_PATH);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

function getCurrentDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function readState(): DailyImageState | null {
  try {
    if (!fs.existsSync(STATE_FILE_PATH)) return null;
    const raw = fs.readFileSync(STATE_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as DailyImageState;
    if (parsed?.current?.dateKey && Array.isArray(parsed?.history)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function writeState(state: DailyImageState): void {
  ensureDirectories();
  fs.writeFileSync(STATE_FILE_PATH, JSON.stringify(state, null, 2), 'utf-8');
}

function pickNextSubject(history: DailyImageHistoryEntry[]): DailySubject {
  const recentIds = history.slice(-6).map((h) => h.subjectId);
  const unusedRecently = DAILY_BIOMEDICAL_SUBJECTS.filter((s) => !recentIds.includes(s.id));
  if (unusedRecently.length > 0) {
    return unusedRecently[0];
  }
  const lastId = history.length > 0 ? history[history.length - 1].subjectId : '';
  const lastIdx = DAILY_BIOMEDICAL_SUBJECTS.findIndex((s) => s.id === lastId);
  return DAILY_BIOMEDICAL_SUBJECTS[(lastIdx + 1) % DAILY_BIOMEDICAL_SUBJECTS.length];
}

function findBackupGeneratedFile(
  history: DailyImageHistoryEntry[],
  subjectId: string
): string | null {
  const matching = [...history]
    .reverse()
    .find(
      (h) =>
        h.source === 'ai_generated' &&
        h.subjectId === subjectId &&
        h.imageUrl.startsWith('/daily-hero/') &&
        fs.existsSync(path.resolve(process.cwd(), 'public', h.imageUrl.slice(1)))
    );
  if (matching) return matching.imageUrl;

  const anyGenerated = [...history]
    .reverse()
    .find(
      (h) =>
        h.source === 'ai_generated' &&
        h.imageUrl.startsWith('/daily-hero/') &&
        fs.existsSync(path.resolve(process.cwd(), 'public', h.imageUrl.slice(1)))
    );
  return anyGenerated ? anyGenerated.imageUrl : null;
}

async function generateWithGeminiIfConfigured(
  subject: DailySubject,
  dateKey: string
): Promise<{ imageUrl: string; errorNote?: string }> {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return {
      imageUrl: '',
      errorNote:
        'Automated AI image generation requires a billing-enabled GEMINI_API_KEY environment variable; rotating curated biomedical backup images every 24 hours.',
    };
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite-image',
      contents: {
        parts: [{ text: subject.prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: '16:9',
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData?.data) {
        const mime = part.inlineData.mimeType ?? 'image/png';
        const ext = mime.includes('jpeg') || mime.includes('jpg') ? '.jpg' : '.png';
        const fileName = `${subject.id}_${dateKey}${ext}`;
        ensureDirectories();
        const filePath = path.join(DAILY_HERO_DIR, fileName);
        fs.writeFileSync(filePath, Buffer.from(part.inlineData.data, 'base64'));
        return { imageUrl: `/daily-hero/${fileName}` };
      }
    }

    return {
      imageUrl: '',
      errorNote: 'Gemini image response did not include inline image bytes; using backup pool.',
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      imageUrl: '',
      errorNote: `AI image generation unavailable (${msg.slice(0, 120)}); using verified backup image.`,
    };
  }
}

let inFlightRotation: Promise<DailyImageHistoryEntry> | null = null;

export async function getOrRotateDailyHeroImage(): Promise<{
  current: DailyImageHistoryEntry;
  aiConfigured: boolean;
  nextRotationIso: string;
  historyCount: number;
}> {
  const todayKey = getCurrentDateKey();
  const existingState = readState();
  const aiConfigured = Boolean((process.env.GEMINI_API_KEY || '').trim());

  const tomorrow = new Date();
  tomorrow.setUTCHours(24, 0, 0, 0);
  const nextRotationIso = tomorrow.toISOString();

  if (existingState && existingState.current.dateKey === todayKey) {
    return {
      current: existingState.current,
      aiConfigured,
      nextRotationIso,
      historyCount: existingState.history.length,
    };
  }

  if (!inFlightRotation) {
    inFlightRotation = (async () => {
      const state = readState();
      const history = state?.history ?? [];
      const nextSubject = pickNextSubject(history);
      const genResult = await generateWithGeminiIfConfigured(nextSubject, todayKey);

      let resolvedUrl = genResult.imageUrl;
      let source: 'ai_generated' | 'backup_pool' = 'ai_generated';

      if (!resolvedUrl) {
        source = 'backup_pool';
        resolvedUrl =
          findBackupGeneratedFile(history, nextSubject.id) || nextSubject.backupUrl;
      }

      const entry: DailyImageHistoryEntry = {
        dateKey: todayKey,
        subjectId: nextSubject.id,
        subjectTitle: nextSubject.title,
        imageUrl: resolvedUrl,
        altText: nextSubject.altText,
        source,
        generatedAtIso: new Date().toISOString(),
        aiMessage: genResult.errorNote,
      };

      const nextHistory = [...history, entry].slice(-30);
      writeState({ current: entry, history: nextHistory });
      return entry;
    })().finally(() => {
      inFlightRotation = null;
    });
  }

  const current = await inFlightRotation;
  const refreshedState = readState();
  return {
    current,
    aiConfigured,
    nextRotationIso,
    historyCount: refreshedState?.history.length ?? 1,
  };
}

export function startDailyImageScheduler(): void {
  // Initialize today's entry on server startup and verify every hour for 24-hour rollover
  getOrRotateDailyHeroImage().catch((err) => {
    console.warn('Daily image scheduler startup check failed:', err);
  });

  const ONE_HOUR_MS = 60 * 60 * 1000;
  setInterval(() => {
    getOrRotateDailyHeroImage().catch((err) => {
      console.warn('Daily image scheduler periodic check failed:', err);
    });
  }, ONE_HOUR_MS);
}
