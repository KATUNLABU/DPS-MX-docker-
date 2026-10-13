import { supabase } from './supabase';
import { sql } from './db';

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
    slug: 'impressao-digital-vs-flexografica-qual-escolher-para-rotulos',
    title: 'Impressão Digital vs Flexográfica: Qual Escolher para Rótulos?',
    summary: 'Dentro de todo processo produtivo, a rotulagem é uma etapa crucial para a qualidade e percepção do cliente. Exploramos a comparação técnica e estratégica entre a impressão digital e a flexográfica.',
    featured_image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1200&q=80',
    category: 'Tecnologia',
    tags: ['Impressão Digital', 'Flexografia', 'Rótulos Adesivos', 'Normativas', 'Guia Técnico'],
    author_name: 'Aleydis Reyes',
    author_avatar: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=200&q=80',
    status: 'published',
    reading_time: 5,
    views_count: 0,
    seo_title: 'Impressão Digital vs Flexográfica: Qual Escolher para Rótulos? | Katun DPS',
    seo_description: 'Análise comparativa entre impressão digital e flexografia em volume, custos iniciais, tempos de configuração, personalização e sustentabilidade.',
    published_at: new Date().toISOString(),
    canvas_blocks: [
      {
        id: 'blk_ai_translation',
        type: 'callout',
        content: {
          title: 'Tradução Assistida por IA',
          text: 'Nota: Este artigo foi traduzido para o português com o auxílio de Inteligência Artificial para facilitar a leitura dos nossos clientes no Brasil.',
          icon: 'translate',
          variant: 'primary'
        },
        styles: { bgColor: '#f0f9ff', borderColor: '#00aeef' }
      },
      {
        id: 'blk_intro_header',
        type: 'header',
        content: {
          title: 'A rotulagem como ferramenta estratégica e fator de qualidade',
          subtitle: 'Análise comparativa entre impressão digital e impressão flexográfica para a indústria de rótulos',
          badge: 'ARTIGO TÉCNICO',
          align: 'left'
        },
        styles: { padding: 'medium' }
      },
      {
        id: 'blk_txt_intro',
        type: 'text',
        content: {
          html: `<p class="text-base sm:text-lg leading-relaxed text-slate-700">Dentro de todo processo produtivo, existe uma etapa que tende a se destacar devido à sua íntima relação com a percepção do cliente: <strong>a rotulagem</strong>. Esta fase não é apenas crucial para o apelo visual do produto, mas também no âmbito da qualidade.</p>
          <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-700">A rotulagem de um produto, de acordo com a indústria a que pertence, deve cumprir uma série de normativas que permitam garantir o seu caráter; estas regulações asseguram (entre outros aspectos) que o produto não seja afetado por certas condições físicas ou ambientais, por exemplo: altas ou baixas temperaturas, exposição a líquidos ou ambientes desafiadores.</p>
          <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-700">Atualmente, a rotulagem não é apenas um requisito funcional, mas uma <strong>ferramenta estratégica que permite diferenciar-se em mercados cada vez mais competitivos</strong>. No entanto, em comparação com anos anteriores, escolher a metodologia ideal para criar rótulos já não é uma decisão simples. No passado, as alternativas eram escassas e as soluções evidentes, mas num mundo que atravessa mudanças constantes e onde a tecnologia permite inovações aceleradas, a lista de opções é cada vez mais ampla, tornando as escolhas entre técnicas de impressão cada vez mais complexas.</p>
          <p class="mt-4 text-base sm:text-lg leading-relaxed text-slate-700">Neste artigo exploraremos de forma geral duas metodologias de impressão para rótulos: <strong>impressão digital e impressão flexográfica</strong>. Principalmente abordaremos algumas características representativas de cada uma, bem como aspectos comparativos a considerar na hora de tomar uma decisão.</p>`
        },
        styles: { padding: 'small' }
      },
      {
        id: 'blk_def_digital',
        type: 'image_text',
        content: {
          title: 'O que é a Impressão Digital?',
          description: 'É um método de impressão que permite usar arquivos digitais (como PDF ou arquivos de design) para transferir imagens ou textos diretamente para o substrato escolhido.',
          image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
          imageAlt: 'Impressão digital de rótulos',
          imagePosition: 'right',
          bullets: [
            'Não requer chapas nem moldes para trabalhar',
            'Permite evitar as configurações mecânicas complexas associadas',
            'Ideal para tiragens curtas e médias sob demanda',
            'Alta flexibilidade para mudanças de design imediatas'
          ]
        },
        styles: { bgColor: '#f8fafc', padding: 'medium' }
      },
      {
        id: 'blk_def_flexo',
        type: 'image_text',
        content: {
          title: 'O que é a Impressão Flexográfica?',
          description: 'A flexografia entende-se como uma metodologia de impressão rotativa e tradicional que, diferentemente da impressão digital, emprega chapas ou moldes flexíveis (normalmente feitos de fotopolímero ou borracha) que contêm a imagem exigida construída mediante relevo.',
          image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80',
          imageAlt: 'Prensa flexográfica rotativa',
          imagePosition: 'left',
          bullets: [
            'Através de um cilindro anilox transfere-se tinta líquida para o relevo da chapa',
            'A chapa com tinta gira e pressiona contra o material escolhido criando o design',
            'Se o design tem várias cores, usam-se várias chapas (uma para cada cor)',
            'Especialmente vantajosa para tiragens longas e massivas'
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
              Comparação entre Metodologias de Impressão
            </h3>
            <div class="overflow-x-auto border border-slate-200 shadow-sm rounded-lg">
              <table class="w-full text-left text-xs sm:text-sm font-sans border-collapse">
                <thead class="bg-slate-900 text-white font-mono uppercase text-[11px]">
                  <tr>
                    <th class="p-3.5 border-b border-slate-800">Aspecto</th>
                    <th class="p-3.5 border-b border-slate-800 bg-[#00aeef]/20 text-[#00aeef]">Impressão Digital</th>
                    <th class="p-3.5 border-b border-slate-800">Flexografia</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 text-slate-700 bg-white">
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Volume</td>
                    <td class="p-3 bg-[#00aeef]/5 font-medium text-sky-800">Ideal para tiragens curtas e médias.</td>
                    <td class="p-3">Ideal para tiragens longas e massivas.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Custos Iniciais</td>
                    <td class="p-3 bg-[#00aeef]/5"><strong>Baixos</strong>. Não exigem chapas nem configuração complexa.</td>
                    <td class="p-3"><strong>Altos</strong>. Há a necessidade de criar chapas e configurar os equipamentos.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Flexibilidade</td>
                    <td class="p-3 bg-[#00aeef]/5"><strong>Alta</strong>. Podem-se fazer mudanças de design rápidas e sem custos extras.</td>
                    <td class="p-3"><strong>Baixa</strong>. Mudanças requerem novas chapas.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Qualidade de impressão</td>
                    <td class="p-3 bg-[#00aeef]/5"><strong>Excelente</strong>. Alta resolução e precisão de cor. Ideal para degradês.</td>
                    <td class="p-3"><strong>Boa</strong>. Menos detalhes que a digital.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Velocidade</td>
                    <td class="p-3 bg-[#00aeef]/5">Boa.</td>
                    <td class="p-3">Muito rápida em grandes volumes.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Personalização</td>
                    <td class="p-3 bg-[#00aeef]/5"><strong>Perfeita</strong> para personalização e variantes de design.</td>
                    <td class="p-3">A personalização é complicada e pode gerar custos adicionais.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Substratos</td>
                    <td class="p-3 bg-[#00aeef]/5">Limitada em certos materiais, mas em constante avanço.</td>
                    <td class="p-3">Ampla compatibilidade.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Tempo de configuração</td>
                    <td class="p-3 bg-[#00aeef]/5 text-emerald-700 font-bold">Rápido</td>
                    <td class="p-3 text-amber-700 font-bold">Lento</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Tintas</td>
                    <td class="p-3 bg-[#00aeef]/5">Tintas ou toner de secagem rápida.</td>
                    <td class="p-3">Tintas líquidas de secagem rápida.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Sustentabilidade</td>
                    <td class="p-3 bg-[#00aeef]/5"><strong>Menor desperdício</strong> de materiais. Podem-se usar tintas ecológicas.</td>
                    <td class="p-3">Maior desperdício durante a configuração. Tintas à base de água disponíveis, mas nem sempre utilizadas.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Prazos de entrega</td>
                    <td class="p-3 bg-[#00aeef]/5"><strong>Rápidos</strong>. Ideais para trabalhos urgentes.</td>
                    <td class="p-3">Espera-se um pouco mais por causa da configuração inicial.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Complexidade do design</td>
                    <td class="p-3 bg-[#00aeef]/5">Lida com designs complexos e detalhados com facilidade.</td>
                    <td class="p-3">Limitada em designs muito detalhados ou com degradês.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Manutenção de equipamentos</td>
                    <td class="p-3 bg-[#00aeef]/5">Exige menor manutenção.</td>
                    <td class="p-3">Manutenção mais frequente e cara.</td>
                  </tr>
                  <tr class="hover:bg-slate-50/80">
                    <td class="p-3 font-semibold text-slate-900">Espaço exigido</td>
                    <td class="p-3 bg-[#00aeef]/5">Equipamentos mais compactos.</td>
                    <td class="p-3">Máquinas grandes.</td>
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
          title: 'Conclusão',
          text: 'Cada metodologia de impressão, seja digital ou flexográfica, tem as suas próprias vantagens e desvantagens. É importante poder visualizá-las como técnicas complementares e não considerá-las rivais. A escolha entre uma e outra dependerá das necessidades específicas de cada indústria ou inclusive de cada projeto. Integrar ambas as estratégias pode ser a combinação ideal para maximizar a eficiência e adaptar-se a um mercado em constante evolução.',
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
            <h4 class="font-bold text-slate-900 uppercase text-[11px] font-mono">Fontes Consultadas</h4>
            <ul class="list-disc pl-5 space-y-1.5 font-mono">
              <li><a href="https://www.esagraf.com/caracteristicas-impresion-flexografica/" target="_blank" rel="noopener" class="text-[#00aeef] hover:underline">«Características da Impressão Flexográfica.» ESAGRAF.</a></li>
              <li><a href="https://www.proprintweb.com/blog/la-impresion-flexografica" target="_blank" rel="noopener" class="text-[#00aeef] hover:underline">«A Impressão Flexográfica: Tudo o que Você Precisa Saber.» ProPrintWeb.</a></li>
              <li><a href="https://mammothpackaging.com/flexo-vs-digital-whats-the-difference/" target="_blank" rel="noopener" class="text-[#00aeef] hover:underline">«Flexo vs. Digital: Qual é a Diferença?» Mammoth Packaging.</a></li>
              <li><a href="https://www.ketegroup.com/es/impresion-digital-vs-flexografica/" target="_blank" rel="noopener" class="text-[#00aeef] hover:underline">«Impressão Digital vs. Flexográfica: Qual Escolher?» KETE Group.</a></li>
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
      const rows = await sql`SELECT * FROM blog_profiles ORDER BY created_at DESC`;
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

  // Fallback demo profiles
  return [
    {
      id: 'usr_superadmin',
      email: 'admin@katundps.com',
      full_name: 'Administrador Principal Katun',
      role: 'superadmin',
      permissions: {
        can_publish: true,
        can_delete: true,
        can_manage_users: true,
        can_edit_all: true
      },
      is_active: true,
      created_at: new Date().toISOString()
    },
    {
      id: 'usr_editor',
      email: 'editor@katundps.com',
      full_name: 'Editor de Contenidos DPS',
      role: 'editor',
      permissions: {
        can_publish: true,
        can_delete: false,
        can_manage_users: false,
        can_edit_all: true
      },
      is_active: true,
      created_at: new Date().toISOString()
    },
    {
      id: 'usr_author',
      email: 'autor@katundps.com',
      full_name: 'Ing. Roberto Katun DPS',
      role: 'author',
      permissions: {
        can_publish: false,
        can_delete: false,
        can_manage_users: false,
        can_edit_all: false
      },
      is_active: true,
      created_at: new Date().toISOString()
    }
  ];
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
