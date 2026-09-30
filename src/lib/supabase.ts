import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { MACHINES, type Machine } from '../data/machines';

// ConfiguraÃ§Ã£o de URL e ANON KEY
const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL || import.meta.env.SUPABASE_URL || '';
const supabaseKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY || import.meta.env.SUPABASE_KEY || '';

export let supabase: SupabaseClient | null = null;

if (supabaseUrl && supabaseKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false }
    });
  } catch (e) {
    console.warn('NÃ£o foi possÃ­vel inicializar cliente Supabase, utilizando dados locais de fallback.', e);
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

// Fallback de IndÃºstrias locais em PortuguÃªs
export const LOCAL_INDUSTRIES: IndustryData[] = [
  {
    slug: 'bebidas',
    title: 'IndÃºstria de Bebidas',
    tag: 'VINHO, CERVEJA & DESTILADOS',
    icon: 'wine_bar',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
    description: 'Ampla variedade em tecnologia digital de impressÃ£o de rÃ³tulos que permite aos convertedores e marcas produzir facilmente seus prÃ³prios rÃ³tulos para vinhos, cervejas artesanais e destilados. Materiais especiais com textura, resistÃªncia total Ã  umidade, condensaÃ§Ã£o e balde de gelo, sem quantidades mÃ­nimas de tiragem.',
    subsections: ['Vinho e Cerveja Artesanal', 'Sem Pedido MÃ­nimo (Zero ClichÃª)', 'Substratos Especiais e Texturizados', 'ResistÃªncia a Umidade e Gelo'],
    recommendedMachines: ['ArrowJet Aqua 330R', 'VIP Color VP660', 'Katun DPS LT330']
  },
  {
    slug: 'quimica',
    title: 'IndÃºstria QuÃ­mica e GHS',
    tag: 'ROTULAGEM GHS & BS5609',
    icon: 'science',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80',
    description: 'A impressÃ£o digital de rÃ³tulos quÃ­micos oferece agilidade imediata para adaptaÃ§Ã£o Ã s normas regulatÃ³rias globais GHS e BS5609. Tintas aquosas pigmentadas com resistÃªncia extrema a solventes, Ã³leos e intempÃ©ries, mantendo vivacidade de cor e legibilidade crÃ­tica.',
    subsections: ['RÃ³tulos para QuÃ­micos e Lubrificantes', 'Embalagens FlexÃ­veis', 'Conformidade GHS e Normas Internacionais', 'Tintas Pigmentadas de Alta ResistÃªncia'],
    recommendedMachines: ['ArrowJet Aqua 330R', 'Taurus 35 PL Plus LÃ¡ser CO2', 'Arrow EzCut 350R']
  },
  {
    slug: 'alimentos',
    title: 'Alimentos e Embalagens FlexÃ­veis',
    tag: 'EMBALAGENS FLEXÃVEIS & POUCH',
    icon: 'shopping_bag',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80',
    description: 'SoluÃ§Ãµes completas para produÃ§Ã£o de rÃ³tulos alimentÃ­cios e embalagens flexÃ­veis (sachÃªs, stand-up pouch e bolsas Mylar). ImpressÃ£o de alta resoluÃ§Ã£o compatÃ­vel com normas de contato indireto e integraÃ§Ã£o com linhas de envase.',
    subsections: ['Embalagens de Alimentos e CafÃ©', 'Bolsas Mylar e SachÃªs FlexÃ­veis', 'Tintas Homologadas para Contato Indireto', 'IntegraÃ§Ã£o com Equipamentos VFFS / HFFS'],
    recommendedMachines: ['Katun DPS KLT3', 'Gemini 40', 'VIP Color VP660']
  },
  {
    slug: 'produtos-varios',
    title: 'Produtos Gerais & Sob Demanda',
    tag: 'ON-DEMAND & CURTAS TIRAGENS',
    icon: 'inventory_2',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    description: 'Imprima exatamente o que vocÃª precisa sob demanda, de 1 rÃ³tulo a 50.000 unidades, eliminando custos de estoque e desperdÃ­cio de material obsoleto. Flexibilidade para campanhas promocionais, personalizaÃ§Ã£o e mÃºltiplos SKUs.',
    subsections: ['RÃ³tulos para Embalagens Comerciais', 'Rotulagem LogÃ­stica e Varejo', 'ProduÃ§Ã£o RÃ¡pida In-House', 'Flexibilidade de 1 a 50.000 Unidades'],
    recommendedMachines: ['VIP Color VP660', 'Katun DPS LT330', 'Aries 35 PL']
  },
  {
    slug: 'farmaceutica',
    title: 'IndÃºstria FarmacÃªutica & SaÃºde',
    tag: 'RASTREABILIDADE & CÃ“DIGO QR',
    icon: 'medication',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    description: 'MicroimpressÃ£o em alta resoluÃ§Ã£o para frascos, ampolas e caixas, com controle rigoroso de rastreabilidade, cÃ³digos 2D Datamatrix e QR codes dinÃ¢micos. Sistemas de corte com precisÃ£o micromÃ©trica e laminaÃ§Ã£o protetora.',
    subsections: ['Rastreabilidade e SerializaÃ§Ã£o QR', 'Micropolimento e LaminaÃ§Ã£o Protetora', 'OtimizaÃ§Ã£o de InventÃ¡rio FarmacÃªutico', 'Conformidade RegulatÃ³ria GXP'],
    recommendedMachines: ['VIP Color VP660', 'Taurus 35 PL Plus LÃ¡ser CO2', 'Contador AutomÃ¡tico de RÃ³tulos Rolo a Rolo']
  },
  {
    slug: 'grafica',
    title: 'IndÃºstria GrÃ¡fica & SinalizaÃ§Ã£o',
    tag: 'SINALIZAÃ‡ÃƒO & MATERIAIS ESPECIAIS',
    icon: 'palette',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    description: 'Sistemas industriais para produÃ§Ã£o grÃ¡fica em substratos adesivos, vinil, papÃ©is fotogrÃ¡ficos e filmes especiais. Alta produtividade com corte digital de precisÃ£o sem matriz mecÃ¢nica.',
    subsections: ['SinalizaÃ§Ã£o e ComunicaÃ§Ã£o Visual', 'RÃ³tulos TÃ©cnicos Industriais', 'Substratos Especiais e PelÃ­culas Metalizadas', 'Corte Digital Tangencial e Semi-Rotativo'],
    recommendedMachines: ['Katun DPS KLT3', 'Arrow EzCut 330 RX', 'Katun DPS LT330']
  },
  {
    slug: 'fabricacao',
    title: 'Manufatura & IndÃºstria Geral',
    tag: 'NORMAS OSHA, UL, GHS, ANSI',
    icon: 'precision_manufacturing',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    description: 'Sistemas robustos para criaÃ§Ã£o de etiquetas durÃ¡veis para identificaÃ§Ã£o de patrimÃ´nio, equipamentos elÃ©tricos, chicotes e painÃ©is de controle, com certificaÃ§Ã£o para as normas mais exigentes de durabilidade tÃ©rmica e quÃ­mica.',
    subsections: ['Etiquetas TÃ©cnicas para Equipamentos', 'CertificaÃ§Ãµes UL, OSHA, ANSI', 'OperaÃ§Ã£o ContÃ­nua 24/7', 'Prensas Digitais e Cortadoras Industriais'],
    recommendedMachines: ['ArrowJet Aqua 330R', 'Katun DPS LT330', 'Cortadora de RÃ³tulos por Folha LC 350 PM']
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

