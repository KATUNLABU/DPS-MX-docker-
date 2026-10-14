import { supabase } from './supabase';
import { sql } from './db';
import { getFallbackProfiles } from './auth';

export type UserRole = 'superadmin' | 'admin' | 'editor' | 'author';
export type PostStatus = 'draft' | 'published' | 'archived';

export interface BlogPermissions {
  can_publish: boolean;
  can_delete: boolean;
  can_manage_users: boolean;
  can_edit_all: boolean;
}

export interface BlogProfile {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  role: UserRole;
  permissions: BlogPermissions;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export type BlockType = 
  | 'header'
  | 'text'
  | 'quote'
  | 'callout'
  | 'image_text'
  | 'machine_card'
  | 'feature_grid'
  | 'cta'
  | 'gallery';

export interface BlogBlock {
  id: string;
  type: BlockType;
  content: Record<string, any>;
  styles?: {
    bgColor?: string;
    textColor?: string;
    borderColor?: string;
    accentColor?: string;
    padding?: 'none' | 'small' | 'medium' | 'large';
    align?: 'left' | 'center' | 'right';
    borderRadius?: string;
  };
}

export interface BlogPost {
  id?: string;
  slug: string;
  title: string;
  summary: string;
  content_html?: string;
  canvas_blocks: BlogBlock[];
  featured_image: string;
  category: string;
  tags: string[];
  author_id?: string;
  author_name: string;
  author_avatar?: string;
  status: PostStatus;
  reading_time: number;
  views_count?: number;
  seo_title?: string;
  seo_description?: string;
  published_at?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ActivityLog {
  id?: string;
  user_id?: string;
  user_email?: string;
  action: string;
  target_id?: string;
  details?: Record<string, any>;
  ip_address?: string;
  created_at?: string;
}

export const BLOG_CATEGORIES = [
  'Tecnología',
  'Tintas & Sustratos',
  'Automatización',
  'Casos de Éxito',
  'Guías Técnicas',
  'Tendencias del Mercado'
] as const;

// -------------------------------------------------------------
// ARTÍCULO OFICIAL KATUN DPS (Por Aleydis Reyes)
// -------------------------------------------------------------
export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'post_impresion_digital_vs_flexo',
    slug: 'impresion-digital-vs-flexografica-cual-elegir-para-etiquetas',
    title: 'Impresión Digital vs Flexográfica: ¿Cuál Elegir para Etiquetas?',
    summary: 'Dentro de todo proceso productivo, el etiquetado es una etapa crucial para la calidad y percepción del cliente. Exploramos la comparación técnica y estratégica entre la impresión digital y la flexográfica.',
    featured_image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1200&q=80',
    category: 'Tecnología',
    tags: ['Impresión Digital', 'Flexografía', 'Etiquetas Adhesivas', 'Normativas', 'Guía Técnica'],
    author_name: 'Aleydis Reyes',
    author_avatar: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=200&q=80',
    status: 'published',
    reading_time: 5,
    views_count: 0,
    seo_title: 'Impresión Digital vs Flexográfica: ¿Cuál Elegir para Etiquetas? | Katun DPS México',
    seo_description: 'Análisis comparativo entre impresión digital y flexografía en volumen, costos iniciales, tiempos de configuración, personalización y sustentabilidad.',
    published_at: new Date().toISOString(),
    canvas_blocks: [
      {
        id: 'blk_intro_header',
        type: 'header',
        content: {
          title: 'El etiquetado como herramienta estratégica y factor de calidad',
          subtitle: 'Análisis comparativo entre impresión digital e impresión flexográfica para la industria de etiquetas',
          badge: 'ARTÍCULO TÉCNICO',
          align: 'left'
        },
        styles: { padding: 'medium' }
      },
      {
        id: 'blk_txt_intro',
        type: 'text',
        content: {
          html: `<p class="text-base sm:text-lg leading-relaxed text-slate-700">Dentro de todo proceso productivo, existe una etapa que suele destacar por su íntima relación con la percepción del cliente: <strong>el etiquetado</strong>. Esta fase no solo es crucial para el atractivo visual del producto, sino también en el ámbito de la calidad.</p>
          <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-700">El etiquetado de un producto, según la industria a la que pertenezca, debe cumplir una serie de normativas que permitan asegurar su carácter; estas regulaciones garantizan (entre otros aspectos) que el producto no se vea afectado por ciertas condiciones físicas o ambientales, por ejemplo: altas o bajas temperaturas, exposición a líquidos o ambientes desafiantes.</p>
          <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-700">Actualmente, el etiquetado no es solo un requisito funcional, sino una <strong>herramienta estratégica que permite diferenciarse en mercados cada vez más competitivos</strong>. Sin embargo, en comparación con años anteriores, elegir la metodología ideal para crear etiquetas ya no es una decisión simple. En el pasado, las alternativas eran escasas y las soluciones evidentes, pero en un mundo que atraviesa cambios constantes y donde la tecnología permite innovaciones aceleradas, el catálogo de opciones es cada vez más amplio, haciendo la elección entre técnicas de impresión cada vez más compleja.</p>
          <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-700">En este artículo exploraremos de forma general dos metodologías de impresión para etiquetas: <strong>impresión digital e impresión flexográfica</strong>. Abordaremos las características más representativas de cada una, así como aspectos comparativos clave a considerar al momento de tomar una decisión de inversión técnica.</p>`
        },
        styles: { padding: 'small' }
      },
      {
        id: 'blk_def_digital',
        type: 'image_text',
        content: {
          title: '¿Qué es la Impresión Digital?',
          description: 'Es un método de impresión que permite utilizar archivos digitales (como PDF o archivos de diseño) para transferir imágenes o textos directamente al sustrato elegido.',
          image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
          imageAlt: 'Impresión digital de etiquetas',
          imagePosition: 'right',
          bullets: [
            'No requiere placas ni clichés para operar',
            'Elimina los tiempos de montaje y ajustes mecánicos complejos',
            'Ideal para tirajes cortos y medianos bajo demanda',
            'Máxima flexibilidad para cambios de diseño inmediatos'
          ]
        },
        styles: { bgColor: '#f8fafc', padding: 'medium' }
      },
      {
        id: 'blk_def_flexo',
        type: 'image_text',
        content: {
          title: '¿Qué es la Impresión Flexográfica?',
          description: 'La flexografía es una metodología de impresión rotativa tradicional que, a diferencia de la impresión digital, emplea planchas o moldes flexibles (normalmente fabricados en fotopolímero o caucho) que contienen la imagen construida mediante relieve.',
          image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80',
          imageAlt: 'Prensa flexográfica rotativa',
          imagePosition: 'left',
          bullets: [
            'A través de un cilindro anilox se transfiere tinta líquida al relieve de la placa',
            'La placa entintada gira y presiona sobre el material elegido estampando el diseño',
            'Si el diseño tiene varios colores, se requieren varias placas (una por cada color)',
            'Especialmente rentable para tirajes muy largos y masivos'
          ]
        },
        styles: { bgColor: '#ffffff', padding: 'medium' }
      },
      {
        id: 'blk_table_comparison',
        type: 'text',
        content: {
          html: `<div class="space-y-4 my-8">
            <h3 class="text-xl sm:text-2xl font-bold text-slate-900 font-sans flex items-center gap-2">
              <span class="material-symbols-outlined text-[#00aeef]">compare_arrows</span>
              Comparativa entre Metodologías de Impresión
            </h3>
            <div class="overflow-x-auto border border-slate-200 shadow-sm rounded-lg">
              <table class="w-full text-left text-xs sm:text-sm font-sans border-collapse">
                <thead class="bg-slate-900 text-white font-mono uppercase text-[11px]">
                  <tr>
                    <th class="p-3.5 border-b border-slate-800">Aspecto</th>
                    <th class="p-3.5 border-b border-slate-800 bg-[#00aeef]/20 text-[#00aeef]">Impresión Digital</th>
                    <th class="p-3.5 border-b border-slate-800">Flexografía</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 text-slate-700 bg-white">
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Volumen</td>
                    <td class="p-3 bg-[#00aeef]/5 font-medium text-sky-800">Ideal para tirajes cortos y medianos.</td>
                    <td class="p-3">Ideal para tirajes largos y masivos.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Costos Iniciales</td>
                    <td class="p-3 bg-[#00aeef]/5"><strong>Bajos</strong>. No requiere placas ni configuración compleja.</td>
                    <td class="p-3"><strong>Altos</strong>. Requiere fabricar placas y montaje mecánico por color.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Flexibilidad</td>
                    <td class="p-3 bg-[#00aeef]/5"><strong>Alta</strong>. Se realizan cambios de diseño instantáneos sin costo adicional.</td>
                    <td class="p-3"><strong>Baja</strong>. Cualquier modificación exige nuevas placas.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Calidad de impresión</td>
                    <td class="p-3 bg-[#00aeef]/5"><strong>Excelente</strong>. Alta resolución y fidelidad de color (hasta 1600x1600 DPI).</td>
                    <td class="p-3"><strong>Buena</strong>. Menor detalle en degradados complejos.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Velocidad</td>
                    <td class="p-3 bg-[#00aeef]/5">Óptima (hasta 45 m/min en equipos industriales Katun DPS).</td>
                    <td class="p-3">Muy rápida en grandes volúmenes continuos.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Personalización</td>
                    <td class="p-3 bg-[#00aeef]/5"><strong>Total</strong>. Datos variables, serialización y versiones múltiples en una sola corrida.</td>
                    <td class="p-3">Complicada y de alto costo para variables.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Sustratos</td>
                    <td class="p-3 bg-[#00aeef]/5">Papeles autoadhesivos, BOPP, PET, vinilos y materiales certificados.</td>
                    <td class="p-3">Amplia compatibilidad general de sustratos.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Tiempo de preparación</td>
                    <td class="p-3 bg-[#00aeef]/5 text-emerald-700 font-bold">Inmediato (minutos)</td>
                    <td class="p-3 text-amber-700 font-bold">Lento (horas de montaje y registro)</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Tintas</td>
                    <td class="p-3 bg-[#00aeef]/5">Acuosas pigmentadas de secado ultrarrápido y tecnología UV LED.</td>
                    <td class="p-3">Tintas líquidas a base de solvente, agua o UV.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Sustentabilidad</td>
                    <td class="p-3 bg-[#00aeef]/5"><strong>Mínimo desperdicio</strong> de merma y materiales de arranque.</td>
                    <td class="p-3">Merma considerable de puesta a punto y registro inicial.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Tiempos de entrega</td>
                    <td class="p-3 bg-[#00aeef]/5"><strong>Inmediatos</strong>. Entregas en el mismo día o 24-48 horas.</td>
                    <td class="p-3">Semanas debido a la elaboración de placas y herramentales.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Mantenimiento</td>
                    <td class="p-3 bg-[#00aeef]/5">Rutinas automatizadas de limpieza de cabezales.</td>
                    <td class="p-3">Lavado intensivo de anilox, tinteros y cilindros.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Espacio en planta</td>
                    <td class="p-3 bg-[#00aeef]/5">Equipos compactos de huella reducida.</td>
                    <td class="p-3">Líneas de producción extensas.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>`
        },
        styles: { padding: 'none' }
      },
      {
        id: 'blk_callout_conclusion',
        type: 'callout',
        content: {
          title: 'Conclusión',
          text: 'Cada metodología de impresión, ya sea digital o flexográfica, posee sus propias ventajas estratégicas. Lo fundamental es visualizarlas como tecnologías complementarias y no rivales. La integración de impresión digital para tirajes cortos y personalizados junto con acabados en línea permite maximizar la rentabilidad operativa y responder con agilidad a las exigencias del mercado mexicano.',
          icon: 'lightbulb',
          variant: 'primary'
        },
        styles: { bgColor: '#f8fafc', borderColor: '#00aeef' }
      },
      {
        id: 'blk_sources',
        type: 'text',
        content: {
          html: `<div class="p-6 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-600 space-y-3">
            <h4 class="font-bold text-slate-900 uppercase text-[11px] font-mono">Fuentes Consultadas</h4>
            <ul class="list-disc pl-5 space-y-1.5 font-mono">
              <li><a href="https://www.esagraf.com/caracteristicas-impresion-flexografica/" target="_blank" rel="noopener" class="text-[#00aeef] hover:underline">«Características de la Impresión Flexográfica.» ESAGRAF.</a></li>
              <li><a href="https://www.proprintweb.com/blog/la-impresion-flexografica" target="_blank" rel="noopener" class="text-[#00aeef] hover:underline">«La Impresión Flexográfica: Todo lo que Necesitas Saber.» ProPrintWeb.</a></li>
              <li><a href="https://mammothpackaging.com/flexo-vs-digital-whats-the-difference/" target="_blank" rel="noopener" class="text-[#00aeef] hover:underline">«Flexo vs. Digital: ¿Cuál es la Diferencia?» Mammoth Packaging.</a></li>
              <li><a href="https://www.ketegroup.com/es/impresion-digital-vs-flexografica/" target="_blank" rel="noopener" class="text-[#00aeef] hover:underline">«Impresión Digital vs. Flexográfica: ¿Cuál Elegir?» KETE Group.</a></li>
            </ul>
          </div>`
        },
        styles: { padding: 'none' }
      }
    ]
  }
];

// -------------------------------------------------------------
// SEGURIDAD & SANITIZACIÓN (XSS & VALIDACIÓN)
// -------------------------------------------------------------
export function sanitizeHtmlText(dirty: string): string {
  if (!dirty) return '';
  // Sanitización estricta de tags no deseados y atributos peligrosos (javascript:, onload, etc)
  return dirty
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/on\w+="[^"]*"/gi, '')
    .replace(/on\w+='[^']*'/gi, '')
    .replace(/javascript:[^"']*/gi, '');
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Quitar acentos
    .replace(/[^a-z0-9 -]/g, '')     // Quitar caracteres no alfanuméricos
    .replace(/\s+/g, '-')            // Reemplazar espacios por guiones
    .replace(/-+/g, '-');            // Evitar múltiples guiones juntos
}

// -------------------------------------------------------------
// CONSULTAS PÚBLICAS Y MÉTODOS DE SERVICIO
// -------------------------------------------------------------

export function formatPostRow(row: any): BlogPost {
  return {
    ...row,
    canvas_blocks: Array.isArray(row.canvas_blocks)
      ? row.canvas_blocks
      : (typeof row.canvas_blocks === 'string' ? JSON.parse(row.canvas_blocks) : []),
    tags: Array.isArray(row.tags)
      ? row.tags
      : (typeof row.tags === 'string'
          ? (row.tags.startsWith('[') ? JSON.parse(row.tags) : row.tags.split(',').map((t: string) => t.trim()))
          : []),
    reading_time: Number(row.reading_time) || 5,
    views_count: Number(row.views_count) || 0,
    status: row.status || 'published'
  };
}

export async function getPublishedBlogPosts(category?: string, tag?: string): Promise<BlogPost[]> {
  let list: BlogPost[] = [];

  if (sql) {
    try {
      const rows = await sql`
        SELECT * FROM blog_posts 
        WHERE status = 'published'
        ORDER BY published_at DESC
      `;
      if (rows && rows.length > 0) {
        list = rows.map(formatPostRow);
      }
    } catch (err) {
      console.warn('Error conectando a PostgreSQL para posts del blog:', err);
    }
  }

  // Si PostgreSQL no tiene posts o falló, intentar Supabase
  if (list.length === 0 && supabase) {
    try {
      let query = supabase
        .from('blog_posts')
        .select('*')
        .eq('status', 'published')
        .order('published_at', { ascending: false });

      if (category && category !== 'Todos') {
        query = query.eq('category', category);
      }

      if (tag) {
        query = query.contains('tags', [tag]);
      }

      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        list = data.map(formatPostRow);
      }
    } catch (err) {
      console.warn('Error conectando a Supabase para posts, usando fallback local:', err);
    }
  }

  // Fallback si no hay registros en ninguna base de datos
  if (list.length === 0) {
    list = [...INITIAL_BLOG_POSTS];
  }

  // Filtrar posts de prueba legacy
  list = list.filter(
    p => p.slug !== 'revolucion-troquelado-laser-memjet-duraflex-2026' &&
         p.author_name !== 'Roberto González'
  );

  if (category && category !== 'Todos') {
    list = list.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }
  if (tag) {
    list = list.filter(p => p.tags.some(t => t.toLowerCase() === tag.toLowerCase()));
  }
  return list;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  if (slug === 'revolucion-troquelado-laser-memjet-duraflex-2026') return null;

  if (sql) {
    try {
      const rows = await sql`SELECT * FROM blog_posts WHERE slug = ${slug} LIMIT 1`;
      if (rows && rows.length > 0) {
        const post = formatPostRow(rows[0]);
        if (post.author_name !== 'Roberto González') return post;
      }
    } catch (err) {
      console.warn('Error obteniendo post por slug de PostgreSQL:', err);
    }
  }

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .single();

      if (!error && data && data.author_name !== 'Roberto González') {
        return formatPostRow(data);
      }
    } catch (err) {
      console.warn('Error obteniendo post por slug de Supabase:', err);
    }
  }

  // Buscar en fallback
  const found = INITIAL_BLOG_POSTS.find(p => p.slug === slug);
  return found || null;
}

export async function getAllBlogPostsAdmin(): Promise<BlogPost[]> {
  if (sql) {
    try {
      const rows = await sql`SELECT * FROM blog_posts ORDER BY created_at DESC`;
      if (rows && rows.length > 0) {
        return rows
          .map(formatPostRow)
          .filter(p => p.slug !== 'revolucion-troquelado-laser-memjet-duraflex-2026' && p.author_name !== 'Roberto González');
      }
    } catch (err) {
      console.warn('Error cargando posts para admin de PostgreSQL:', err);
    }
  }

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .neq('slug', 'revolucion-troquelado-laser-memjet-duraflex-2026')
        .neq('author_name', 'Roberto González')
        .order('created_at', { ascending: false });

      if (!error && data) {
        return data.map(formatPostRow);
      }
    } catch (err) {
      console.warn('Error cargando posts para admin de Supabase:', err);
    }
  }

  // Local storage o fallback
  return INITIAL_BLOG_POSTS;
}

export async function incrementPostViews(slug: string): Promise<void> {
  if (sql) {
    try {
      await sql`UPDATE blog_posts SET views_count = views_count + 1 WHERE slug = ${slug}`;
      return;
    } catch {}
  }
  try {
    if (supabase) {
      await supabase.rpc('increment_post_views', { target_slug: slug });
    }
  } catch {
    // Silencioso
  }
}

// -------------------------------------------------------------
// GESTIÓN DE USUARIOS Y ROLES (RBAC)
// -------------------------------------------------------------

export async function getBlogProfiles(): Promise<BlogProfile[]> {
  if (sql) {
    try {
      const rows = await sql`
        SELECT id, email, full_name, avatar_url, role, permissions, is_active, created_at, updated_at
        FROM blog_profiles
        ORDER BY created_at DESC
      `;
      if (rows && rows.length > 0) {
        return rows.map((r: any) => ({
          ...r,
          permissions: typeof r.permissions === 'string' ? JSON.parse(r.permissions) : (r.permissions || {
            can_publish: true,
            can_delete: true,
            can_manage_users: true,
            can_edit_all: true
          }),
          is_active: r.is_active !== false
        }));
      }
    } catch (err) {
      console.warn('Error obteniendo perfiles de PostgreSQL:', err);
    }
  }

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('blog_profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        return data as BlogProfile[];
      }
    } catch (err) {
      console.warn('Error obteniendo perfiles de Supabase:', err);
    }
  }

  // Fallback demo profiles (sincronizados con la memoria local)
  return getFallbackProfiles() as BlogProfile[];
}


export async function logActivity(action: string, targetId?: string, details?: Record<string, any>): Promise<void> {
  try {
    if (supabase) {
      const { data: { user } } = await supabase.auth.getUser();
      await supabase.from('blog_activity_logs').insert({
        user_id: user?.id || null,
        user_email: user?.email || 'anonimo@dps.com',
        action,
        target_id: targetId || null,
        details: details || {}
      });
    }
  } catch (err) {
    console.warn('Error registrando log de actividad:', err);
  }
}
