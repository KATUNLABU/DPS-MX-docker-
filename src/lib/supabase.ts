import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { MACHINES, type Machine } from '../data/machines';

// Configuração de URL e ANON KEY
const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL || import.meta.env.SUPABASE_URL || '';
const supabaseKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY || import.meta.env.SUPABASE_KEY || '';

export let supabase: SupabaseClient | null = null;

if (supabaseUrl && supabaseKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false }
    });
  } catch (e) {
    console.warn('Não foi possível inicializar cliente Supabase, utilizando dados locais de fallback.', e);
    supabase = null;
  }
}

export interface IndustryData {
  id?: string;
  slug: string;
  title: string;
  tag: string;
  icon: string;
  image: string;
  description: string;
  subsections?: string[];
  recommendedMachines?: string[];
}

export interface CatalogData {
  id: string;
  title: string;
  description: string;
  pdf_url: string;
  category: string;
  product_slug?: string;
}

// Catálogo de Industrias locales en Español (México)
export const LOCAL_INDUSTRIES: IndustryData[] = [
  {
    slug: 'bebidas',
    title: 'Industria de Bebidas',
    tag: 'VINO, CERVEZA & DESTILADOS',
    icon: 'wine_bar',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
    description: 'Amplia variedad en tecnología digital de impresión de etiquetas que permite a convertidores y marcas producir fácilmente sus propias etiquetas para vinos, cervezas artesanales y destilados. Materiales especiales con textura, resistencia total a humedad, condensación y cubeta de hielo, sin requerir tirajes mínimos.',
    subsections: ['Vino y Cerveza Artesanal', 'Sin Pedido Mínimo (Cero Clichés/Suajes)', 'Sustratos Especiales y Texturizados', 'Resistencia a Humedad y Hielo'],
    recommendedMachines: ['ArrowJet Aqua 330R', 'VIP Color VP660', 'Katun DPS LT330']
  },
  {
    slug: 'quimica',
    title: 'Industria Química y GHS',
    tag: 'ETIQUETADO GHS & BS5609',
    icon: 'science',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80',
    description: 'La impresión digital de etiquetas químicas ofrece agilidad inmediata para adaptarse a las normativas regulatorias globales GHS y BS5609. Tintas acuosas pigmentadas con resistencia extrema a solventes, aceites y condiciones climáticas severas, manteniendo una legibilidad impecable.',
    subsections: ['Etiquetas para Químicos y Lubricantes', 'Empaque Flexible', 'Cumplimiento GHS y Normas Internacionales', 'Tintas Pigmentadas de Alta Resistencia'],
    recommendedMachines: ['ArrowJet Aqua 330R', 'Taurus 35 PL Plus Laser CO2', 'Arrow EzCut 350R']
  },
  {
    slug: 'alimentos',
    title: 'Alimentos y Empaque Flexible',
    tag: 'EMPAQUE FLEXIBLE & POUCH',
    icon: 'shopping_bag',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80',
    description: 'Soluciones integrales para producción de etiquetas de alimentos y empaques flexibles (sobres, stand-up pouch y bolsas Mylar). Impresión de alta resolución compatible con normativas de contacto indirecto e integración directa con líneas de envasado.',
    subsections: ['Empaques de Alimentos y Café', 'Bolsas Mylar y Sobres Flexibles', 'Tintas Certificadas para Contacto Indirecto', 'Integración con Equipos VFFS / HFFS'],
    recommendedMachines: ['Katun DPS KLT3', 'Gemini 40', 'VIP Color VP660']
  },
  {
    slug: 'productos-varios',
    title: 'Productos Generales & Bajo Demanda',
    tag: 'BAJO DEMANDA & TIRAJES CORTOS',
    icon: 'inventory_2',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    description: 'Imprime exactamente lo que necesitas bajo demanda, desde 1 etiqueta hasta 50,000 unidades, eliminando costos de almacenamiento y desperdicio de material obsoleto. Flexibilidad total para promociones, personalización y múltiples códigos SKU.',
    subsections: ['Etiquetas para Empaque Comercial', 'Etiquetado Logístico y Retail', 'Producción Rápida In-House', 'Flexibilidad de 1 a 50,000 Unidades'],
    recommendedMachines: ['VIP Color VP660', 'Katun DPS LT330', 'Aries 35 PL']
  },
  {
    slug: 'farmaceutica',
    title: 'Industria Farmacéutica & Salud',
    tag: 'TRAZABILIDAD & CÓDIGO QR',
    icon: 'medication',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    description: 'Microimpresión en alta resolución para frascos, ampolletas y cajas, con control estricto de trazabilidad, códigos 2D Datamatrix y códigos QR dinámicos. Sistemas de corte con precisión micrométrica y laminación protectora.',
    subsections: ['Trazabilidad y Serialización QR', 'Microlaminación Protectora', 'Optimización de Inventario Farmacéutico', 'Cumplimiento Regulatorio GXP'],
    recommendedMachines: ['VIP Color VP660', 'Taurus 35 PL Plus Laser CO2', 'Contador Automático de Etiquetas Rollo a Rollo']
  },
  {
    slug: 'grafica',
    title: 'Industria Gráfica & Señalización',
    tag: 'SEÑALIZACIÓN & MATERIALES ESPECIALES',
    icon: 'palette',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    description: 'Sistemas industriales para producción gráfica en sustratos adhesivos, vinil, papeles fotográficos y películas especiales. Alta productividad con corte digital de precisión sin necesidad de troqueles mecánicos.',
    subsections: ['Señalización y Comunicación Visual', 'Etiquetas Técnicas Industriales', 'Sustratos Especiales y Películas Metalizadas', 'Corte Digital Tangencial y Semirrotativo'],
    recommendedMachines: ['Katun DPS KLT3', 'Arrow EzCut 330 RX', 'Katun DPS LT330']
  },
  {
    slug: 'fabricacao',
    title: 'Manufactura & Industria General',
    tag: 'NORMAS OSHA, UL, GHS, ANSI',
    icon: 'precision_manufacturing',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    description: 'Sistemas robustos para la creación de etiquetas durables para identificación de activos, equipos eléctricos, arneses y paneles de control, con certificación para las normas más exigentes de durabilidad térmica y química.',
    subsections: ['Etiquetas Técnicas para Equipos', 'Certificaciones UL, OSHA, ANSI', 'Operación Continua 24/7', 'Prensas Digitales y Cortadoras Industriales'],
    recommendedMachines: ['ArrowJet Aqua 330R', 'Katun DPS LT330', 'Cortadora de Etiquetas en Hoja LC 350 PM']
  }
];

export async function getIndustries(): Promise<IndustryData[]> {
  return LOCAL_INDUSTRIES;
}

export async function getProducts(): Promise<Machine[]> {
  return MACHINES;
}

export async function getCatalogs(): Promise<CatalogData[]> {
  return MACHINES.map(m => ({
    id: m.id,
    title: m.name,
    description: m.subtitle,
    pdf_url: m.pdfUrl,
    category: m.category,
    product_slug: m.id
  }));
}

