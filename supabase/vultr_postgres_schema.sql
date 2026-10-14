-- ====================================================================
-- KATUN DPS - ESQUEMA INTEGRAL DE BASE DE DATOS PARA VPS (POSTGRESQL 16)
-- ====================================================================
-- Este archivo inicializa automáticamente todas las tablas del proyecto:
-- 1. machines: Catálogo oficial de los 14 equipos (con WebP y datos actualizados)
-- 2. contact_submissions, sample_requests, roi_simulations: Leads y formularios
-- 3. blog_profiles, blog_posts, blog_activity_logs: CMS, roles y publicaciones
--
-- Uso automático con Docker:
--   docker compose -f vultr-docker-compose.yml up -d
-- ====================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- --------------------------------------------------------------------
-- 1. TABLA: machines (Catálogo de Equipos)
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS machines (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    subtitle TEXT NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('impresoras', 'cortadoras', 'especiales')),
    technology VARCHAR(150),
    speed VARCHAR(100),
    resolution VARCHAR(100),
    max_width VARCHAR(100),
    description TEXT,
    badge VARCHAR(50),
    image TEXT,
    gallery JSONB DEFAULT '[]'::jsonb,
    status VARCHAR(50) DEFAULT 'published',
    pdf_url TEXT,
    web_url TEXT,
    video_url TEXT,
    features JSONB DEFAULT '[]'::jsonb,
    specs JSONB DEFAULT '[]'::jsonb,
    industries JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_machines_category ON machines(category);

-- Insertar los 14 equipos
INSERT INTO machines (
    id, name, subtitle, category, technology, speed, resolution,
    max_width, description, badge, image, gallery, pdf_url, web_url, video_url,
    features, specs, industries
) VALUES (
    'vipcolor-vp660', 'VIP Color VP660', 'Impresora digital de etiquetas por inyección directa de tinta, acabado brillante y resistente al agua', 'impresoras', 'Memjet Versapass®',
    'Hasta 18 m/min (305 mm/s)', '1600 x 1600 dpi', '20 cm (8")', 'Impresora digital de escritorio de alto rendimiento para etiquetas a color bajo demanda. Cabezal con 70,000 boquillas de microinyección, ideal para tirajes cortos y medianos sin costos de preimpresión ni clichés.', 'MÁS POPULAR',
    '/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/01_VIP_Color_VP660_VP610/vipcolor-vp660-roll-to-roll-principal.webp', '["/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/01_VIP_Color_VP660_VP610/vipcolor-vp660-roll-to-roll-principal.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/01_VIP_Color_VP660_VP610/vipcolor-vp660-frontal.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/01_VIP_Color_VP660_VP610/vipcolor-vp660-perspectiva.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/01_VIP_Color_VP660_VP610/vipcolor-vp660-web-card.webp"]'::jsonb, '/maquinas/impresoras-vip-color-660 1 folha.pdf', 'https://katundps.com/katun-dps-home/impresoras-digitales-injekt/impresora-vip-color-uvp-660/', '/videos/vipcolor-vp660.mp4',
    '["Cabezal industrial con 70,000 boquillas de microinyección","Imprime hasta 2,400 etiquetas (4x6\") en solo 10 minutos","Cartuchos individuales CMYK de alta capacidad (250 ml)","Diseño compacto de escritorio para laboratorio o línea de envasado","Cero tiempos de preparación comparado con la flexografía tradicional"]'::jsonb, '[{"label":"TECNOLOGÍA","value":"Memjet Versapass Single Pass"},{"label":"VELOCIDAD ALTA RES.","value":"9 m/min a 1600x1600 dpi"},{"label":"ANCHO DE IMPRESIÓN","value":"20 cm (8\")"},{"label":"CAPACIDAD DE TINTA","value":"Tanques individuales de 250ml CMYK"}]'::jsonb, '["Alimentos Refrigerados","Salud y Nutrición","Cuidado Personal","Cosméticos"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    subtitle = EXCLUDED.subtitle,
    category = EXCLUDED.category,
    technology = EXCLUDED.technology,
    speed = EXCLUDED.speed,
    resolution = EXCLUDED.resolution,
    max_width = EXCLUDED.max_width,
    description = EXCLUDED.description,
    badge = EXCLUDED.badge,
    image = EXCLUDED.image,
    gallery = EXCLUDED.gallery,
    pdf_url = EXCLUDED.pdf_url,
    web_url = EXCLUDED.web_url,
    video_url = EXCLUDED.video_url,
    features = EXCLUDED.features,
    specs = EXCLUDED.specs,
    industries = EXCLUDED.industries,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO machines (
    id, name, subtitle, category, technology, speed, resolution,
    max_width, description, badge, image, gallery, pdf_url, web_url, video_url,
    features, specs, industries
) VALUES (
    'aquajet-330-hybrid-pro-m', 'ArrowJet Aqua 330R - Hybrid PRO M', 'Prensa digital híbrida para etiquetas de alta resolución y empaque flexible con primer y barniz', 'impresoras', 'Memjet DuraFlex® Híbrida',
    'Hasta 21 m/min', '1600 x 1600 dpi', '32,4 cm (12.75")', 'El sistema ''todo en uno'' definitivo para la conversión de etiquetas. Imprime digitalmente en altísima definición, aplica laminación en frío, corta a contorno y retira la matriz de descarte en una sola pasada continua.', 'HÍBRIDA PRO',
    '/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/02_ArrowJet_Aqua_330R_Hybrid_PRO_M/arrowjet-aqua-330r-hybrid-pro-m-principal.webp', '["/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/02_ArrowJet_Aqua_330R_Hybrid_PRO_M/arrowjet-aqua-330r-hybrid-pro-m-principal.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/02_ArrowJet_Aqua_330R_Hybrid_PRO_M/arrowjet-aqua-330r-hybrid-pro-m-angulo.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/02_ArrowJet_Aqua_330R_Hybrid_PRO_M/arrowjet-aqua-330r-hybrid-pro-m-vista-catalogo.webp"]'::jsonb, '/maquinas/04-katun-dps-impresora-aqua-jet-330-hybrid-pro-m-web_brasil correccion 1.pdf', 'https://katundps.com/katun-dps-home/impresoras-digitales-injekt/arrowjet-aqua-330r-hybrid-pro-m/', '/videos/aquajet-330-hybrid-pro-m.mp4',
    '["Proceso integral: desde bobina virgen hasta etiqueta terminada y rebobinada","Módulo de laminación en frío y desmallador sincronizado","Sistema de corte a contorno de alta precisión integrado","Rebobinador de matriz residual incorporado"]'::jsonb, '[{"label":"IMPRESIÓN","value":"Digital CMYK Memjet DuraFlex"},{"label":"LAMINACIÓN","value":"Laminador en frío automático integrado"},{"label":"ANCHO MÁXIMO","value":"32.4 cm (12.75\")"},{"label":"VELOCIDAD","value":"Hasta 21 m/min"}]'::jsonb, '["Vinos y Destilados","Farmacéutica","Químicos GHS","Etiquetas Premium"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    subtitle = EXCLUDED.subtitle,
    category = EXCLUDED.category,
    technology = EXCLUDED.technology,
    speed = EXCLUDED.speed,
    resolution = EXCLUDED.resolution,
    max_width = EXCLUDED.max_width,
    description = EXCLUDED.description,
    badge = EXCLUDED.badge,
    image = EXCLUDED.image,
    gallery = EXCLUDED.gallery,
    pdf_url = EXCLUDED.pdf_url,
    web_url = EXCLUDED.web_url,
    video_url = EXCLUDED.video_url,
    features = EXCLUDED.features,
    specs = EXCLUDED.specs,
    industries = EXCLUDED.industries,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO machines (
    id, name, subtitle, category, technology, speed, resolution,
    max_width, description, badge, image, gallery, pdf_url, web_url, video_url,
    features, specs, industries
) VALUES (
    'katun-lt330', 'Katun DPS LT330', 'Impresora digital de etiquetas CMYK + Blanco en bobina continua', 'impresoras', 'Digital LED HD (Toner Seco)',
    '9.14 m/min', '1200 x 1200 dpi', '32 cm (12.6")', 'Solución versátil y económica con tecnología de tóner seco LED HD para impresión CMYK + Blanco sobre materiales transparentes, metalizados y texturizados.', 'CMYK + BLANCO',
    '/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/04_Katun_DPS_LT330/katun-dps-lt330-principal.webp', '["/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/04_Katun_DPS_LT330/katun-dps-lt330-principal.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/04_Katun_DPS_LT330/katun-dps-lt330-perspectiva-3d.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/04_Katun_DPS_LT330/katun-dps-lt330-estacion-cmykw.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/04_Katun_DPS_LT330/katun-dps-lt330-vista-lateral.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/04_Katun_DPS_LT330/katun-dps-lt330-card-frontal.webp"]'::jsonb, '/maquinas/03-katun-dps-impresora-lt330-web 1 folha.pdf', 'https://katundps.com/katun-dps-home/impresoras-digitales-injekt/impresora-de-etiquetas-lt330-cmyk-blanco/', '/videos/katun-lt330.mp4',
    '["Fusión seca LED de alta definición con excelente anclaje","Blanco de alta opacidad para fondos en materiales transparentes y metálicos","Operación intuitiva sin requerir técnico especializado","Registro micrométrico en etiquetas multicolor"]'::jsonb, '[{"label":"CONFIGURACIÓN","value":"CMYK + Blanco de alta opacidad"},{"label":"RESOLUCIÓN","value":"1200 x 1200 dpi"},{"label":"ANCHO DE BANDA","value":"330 mm (13\")"},{"label":"VELOCIDAD","value":"9.14 m/min"}]'::jsonb, '["Etiquetas Industriales","Señalización","Bebidas y Cervecerías","Pequeños y Medianos Tirajes"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    subtitle = EXCLUDED.subtitle,
    category = EXCLUDED.category,
    technology = EXCLUDED.technology,
    speed = EXCLUDED.speed,
    resolution = EXCLUDED.resolution,
    max_width = EXCLUDED.max_width,
    description = EXCLUDED.description,
    badge = EXCLUDED.badge,
    image = EXCLUDED.image,
    gallery = EXCLUDED.gallery,
    pdf_url = EXCLUDED.pdf_url,
    web_url = EXCLUDED.web_url,
    video_url = EXCLUDED.video_url,
    features = EXCLUDED.features,
    specs = EXCLUDED.specs,
    industries = EXCLUDED.industries,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO machines (
    id, name, subtitle, category, technology, speed, resolution,
    max_width, description, badge, image, gallery, pdf_url, web_url, video_url,
    features, specs, industries
) VALUES (
    'katun-klt3', 'Katun DPS KLT3', 'Impresora industrial de etiquetas rollo a rollo CMYK de alta productividad', 'impresoras', 'Inkjet Piezoelétrico UV / Água',
    'Hasta 30 m/min', '1200 x 1200 dpi', '33 cm (13")', 'Prensa digital industrial robusta diseñada para operación continua 24/7. Cabezales piezoeléctricos industriales y curado UV LED en frío para una resistencia inigualable.', 'INDUSTRIA 24/7',
    '/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/05_Katun_DPS_KLT3/katun-dps-klt3-uv-principal.webp', '["/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/05_Katun_DPS_KLT3/katun-dps-klt3-uv-principal.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/05_Katun_DPS_KLT3/katun-dps-klt3-uv-hd.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/05_Katun_DPS_KLT3/katun-dps-klt3-uv-modulo-impresion.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/05_Katun_DPS_KLT3/katun-dps-klt3-uv-vista-operativa.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/05_Katun_DPS_KLT3/katun-dps-klt3-uv-card.webp"]'::jsonb, '/maquinas/05-katun-dps-impresora-klt3_web 1 folha.pdf', 'https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/klt3-impresora-de-etiquetas/', '/videos/katun-klt3.mp4',
    '["Cabezales piezoeléctricos industriales con tecnología de gota variable","Curado UV LED en frío compatible con películas termosensibles","Excelente resistencia química y a la intemperie/radiación solar","Construcción en acero maquinado de grado industrial para trabajo continuo"]'::jsonb, '[{"label":"CABEZALES","value":"Piezoeléctricos industriales"},{"label":"CURADO","value":"UV LED Cold-Cure"},{"label":"ANCHO DE BANDA","value":"330 mm"},{"label":"VELOCIDAD","value":"Hasta 30 m/min"}]'::jsonb, '["Químicos y Lubricantes","Cosméticos","Decoración","Vinos y Destilados"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    subtitle = EXCLUDED.subtitle,
    category = EXCLUDED.category,
    technology = EXCLUDED.technology,
    speed = EXCLUDED.speed,
    resolution = EXCLUDED.resolution,
    max_width = EXCLUDED.max_width,
    description = EXCLUDED.description,
    badge = EXCLUDED.badge,
    image = EXCLUDED.image,
    gallery = EXCLUDED.gallery,
    pdf_url = EXCLUDED.pdf_url,
    web_url = EXCLUDED.web_url,
    video_url = EXCLUDED.video_url,
    features = EXCLUDED.features,
    specs = EXCLUDED.specs,
    industries = EXCLUDED.industries,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO machines (
    id, name, subtitle, category, technology, speed, resolution,
    max_width, description, badge, image, gallery, pdf_url, web_url, video_url,
    features, specs, industries
) VALUES (
    'arrowjet-aqua-330r', 'ArrowJet Aqua 330R', 'Impresora digital de inyección de tinta pigmentada de alta velocidad para etiquetas y empaque flexible', 'impresoras', 'Memjet DuraFlex®',
    'Hasta 21 m/min (69 ft/min)', '1600 x 1600 dpi', '32,4 cm (12.75")', 'Prensa digital líder para bobinas de etiquetas y empaques flexibles pouch/Mylar. Equipada con cabezal Memjet DuraFlex de una sola pasada y secado por infrarrojo cercano (NIR).', 'MÁXIMA VELOCIDAD',
    '/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/03_ArrowJet_Aqua_330R/arrowjet-aqua-330r-principal-2025.webp', '["/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/03_ArrowJet_Aqua_330R/arrowjet-aqua-330r-principal-2025.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/03_ArrowJet_Aqua_330R/arrowjet-aqua-330r-render-hd.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/03_ArrowJet_Aqua_330R/arrowjet-aqua-330r-frontal.webp","/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/03_ArrowJet_Aqua_330R/arrowjet-aqua-330r-perspectiva.webp"]'::jsonb, '/maquinas/ArrowJetAqua 330R 1 páginab A4.pdf', 'https://katundps.com/katun-dps-home/impresoras-digitales-injekt/arrowjet-aqua-330r/', '/videos/arrowjet-aqua-330r.mp4',
    '["Cabezal único CMYK Memjet DuraFlex de vida útil extendida","Secado ultrarrápido por Infrarrojo Cercano (NIR)","Tintas pigmentadas base agua resistentes a humedad, fricción y rayos UV","Certificada para etiquetas alimentarias y químicas bajo normas internacionales","Tanques industriales de tinta de 2L a 10L para producción ininterrumpida"]'::jsonb, '[{"label":"TIPO DE IMPRESIÓN","value":"CMYK en cabezal único Single Pass"},{"label":"RESOLUCIÓN","value":"1600x1600 dpi o 1600x954 dpi"},{"label":"ANCHO MÁXIMO DE ROLLO","value":"38.1 cm (15\")"},{"label":"ANCHO ÚTIL DE IMPRESIÓN","value":"32.4 cm (12.75\")"},{"label":"DIÁMETRO DEL ROLLO","value":"50 cm (19.7\")"},{"label":"SUSTRATOS","value":"Papel couché/brillante, PP, PET, PVC, BOPP, Mylar"}]'::jsonb, '["Alimentos y Bebidas","Químicos e Industriales","Farmacéutica","Limpieza e Higiene"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    subtitle = EXCLUDED.subtitle,
    category = EXCLUDED.category,
    technology = EXCLUDED.technology,
    speed = EXCLUDED.speed,
    resolution = EXCLUDED.resolution,
    max_width = EXCLUDED.max_width,
    description = EXCLUDED.description,
    badge = EXCLUDED.badge,
    image = EXCLUDED.image,
    gallery = EXCLUDED.gallery,
    pdf_url = EXCLUDED.pdf_url,
    web_url = EXCLUDED.web_url,
    video_url = EXCLUDED.video_url,
    features = EXCLUDED.features,
    specs = EXCLUDED.specs,
    industries = EXCLUDED.industries,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO machines (
    id, name, subtitle, category, technology, speed, resolution,
    max_width, description, badge, image, gallery, pdf_url, web_url, video_url,
    features, specs, industries
) VALUES (
    'kf30x', 'Cortadora KF30X', 'Cortadora digital de etiquetas rollo a rollo con 1 cuchilla tangencial de alta precisión', 'cortadoras', 'Lâmina Tangencial Digital (1 Lâmina)',
    'Aprox. 1 m/min', '< ±0.08 mm (Câmera CCD)', '33 cm (12.9")', 'Cortadora y finalizadora digital rollo a rollo compacta y precisa. Equipada con 1 cuchilla tangencial de alta definición, cámara CCD para lectura de marcas de registro, laminación y desmallado en un solo paso.', '1 CUCHILLA TANGENCIAL',
    '/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/01_Cortadora_KF30X/cortadora-kf30x-principal-hq.webp', '["/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/01_Cortadora_KF30X/cortadora-kf30x-principal-hq.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/01_Cortadora_KF30X/cortadora-kf30x-frontal.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/01_Cortadora_KF30X/cortadora-kf30x-cabezal-tangencial.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/01_Cortadora_KF30X/cortadora-kf30x-rebobinado-merma.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/01_Cortadora_KF30X/cortadora-kf30x-panel-control.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/01_Cortadora_KF30X/cortadora-kf30x-card.webp"]'::jsonb, '/maquinas/cortadora-kf30x-brochure-web-BRASIL 1 página A4.pdf', 'https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/cortadora-etiquetas-kf30x/', '/videos/kf30x.mp4',
    '["Sistema de 1 cuchilla tangencial digital de máxima precisión de corte","Velocidad de trabajo cercana a 1 m/min para óptima definición en curvas complejas","Cámara CCD para reconocimiento automático de marcas de registro","Laminador en frío y extractor automático de matriz de descarte","Estructura robusta antivibración con pantalla táctil de 7 pulgadas"]'::jsonb, '[{"label":"SISTEMA DE CORTE","value":"1 cuchilla tangencial digital de alta precisión"},{"label":"VELOCIDAD REAL","value":"Aprox. 1 m/min (15 cm/min paso a paso)"},{"label":"ÁREA MÁX. CORTE","value":"33 cm x 33 cm (12.9\" x 12.9\")"},{"label":"DIÁMETRO MÁX. ROLLO","value":"35.5 cm (14\")"},{"label":"SENSOR DE REGISTRO","value":"Cámara CCD de alta definición"}]'::jsonb, '["Etiquetas Autoadhesivas","Etiquetado Bajo Demanda","Pequeños y Medianos Tirajes"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    subtitle = EXCLUDED.subtitle,
    category = EXCLUDED.category,
    technology = EXCLUDED.technology,
    speed = EXCLUDED.speed,
    resolution = EXCLUDED.resolution,
    max_width = EXCLUDED.max_width,
    description = EXCLUDED.description,
    badge = EXCLUDED.badge,
    image = EXCLUDED.image,
    gallery = EXCLUDED.gallery,
    pdf_url = EXCLUDED.pdf_url,
    web_url = EXCLUDED.web_url,
    video_url = EXCLUDED.video_url,
    features = EXCLUDED.features,
    specs = EXCLUDED.specs,
    industries = EXCLUDED.industries,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO machines (
    id, name, subtitle, category, technology, speed, resolution,
    max_width, description, badge, image, gallery, pdf_url, web_url, video_url,
    features, specs, industries
) VALUES (
    'arrow-ezcut-vr-240x', 'Arrow EzCut VR 240 X', 'Cortadora digital de escritorio para etiquetas rollo a rollo', 'cortadoras', 'Plotter de Lâmina Drag Knife',
    'Hasta 6 m/min', '±0.1 mm', '24 cm (9.4")', 'Solución de acabado compacta y accesible de escritorio para talleres de impresión rápida, convertidores y fabricantes de marcas propias. Permite cortar cualquier geometría sin troqueles mecánicos.', 'COMPACTA DE ESCRITORIO',
    '/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/02_Arrow_EzCut_VR_240_X/arrow-ezcut-vr-240x-principal.webp', '["/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/02_Arrow_EzCut_VR_240_X/arrow-ezcut-vr-240x-principal.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/02_Arrow_EzCut_VR_240_X/arrow-ezcut-vr-240x-vista-general.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/02_Arrow_EzCut_VR_240_X/arrow-ezcut-vr-240x-modulo-corte-dragknife.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/02_Arrow_EzCut_VR_240_X/arrow-ezcut-vr-240x-traccion-bobina.webp"]'::jsonb, '/maquinas/arrow-ezcut-vr-240xbrochure-web_compressed brasil 1 página.pdf', 'https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/vr-240-x-cortadora-rollo-a-rollo/', '/videos/arrow-ezcut-vr-240x.mp4',
    '["Diseño de escritorio ultracompacto para cualquier entorno productivo","Laminación en frío y rebobinado de merma en un solo paso","Importación directa de archivos vectoriales DXF / PLT","Operación silenciosa con mantenimiento simplificado"]'::jsonb, '[{"label":"ANCHO DEL ROLLO","value":"240 mm (9.4\")"},{"label":"VELOCIDAD DE CORTE","value":"Hasta 6 m/min"},{"label":"TIPO DE CUCHILLA","value":"Drag Knife guiada por sensor óptico"}]'::jsonb, '["Pequeñas Empresas","Marcas Propias","Laboratorios de Pruebas"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    subtitle = EXCLUDED.subtitle,
    category = EXCLUDED.category,
    technology = EXCLUDED.technology,
    speed = EXCLUDED.speed,
    resolution = EXCLUDED.resolution,
    max_width = EXCLUDED.max_width,
    description = EXCLUDED.description,
    badge = EXCLUDED.badge,
    image = EXCLUDED.image,
    gallery = EXCLUDED.gallery,
    pdf_url = EXCLUDED.pdf_url,
    web_url = EXCLUDED.web_url,
    video_url = EXCLUDED.video_url,
    features = EXCLUDED.features,
    specs = EXCLUDED.specs,
    industries = EXCLUDED.industries,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO machines (
    id, name, subtitle, category, technology, speed, resolution,
    max_width, description, badge, image, gallery, pdf_url, web_url, video_url,
    features, specs, industries
) VALUES (
    'arrow-ezcut-330rx', 'Arrow EzCut 330 RX', 'Troqueladora digital de etiquetas rollo a rollo con cuchillas neumáticas continuas', 'cortadoras', 'Lâminas Pneumáticas Digitais',
    'Hasta 18 m/min', 'Precisão 0.05 mm', '33 cm (13")', 'Estación de acabado digital avanzada que integra laminación en frío, corte continuo a contorno sin troqueles, desmallado de desperdicio y corte longitudinal en bobinas individuales listas para etiquetadoras automáticas.', 'MULTI-CUCHILLAS',
    '/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-principal-2025.webp', '["/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-principal-2025.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-angulo.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-perspectiva.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-sensor-posicionamiento.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-slitting.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-desbobinador.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-extraccion-merma.webp"]'::jsonb, '/maquinas/arrow-ezcut-330rx-brochure-web_compressed brasil 1página A4.pdf', 'https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/arrow-ezcut-330-rx/', '',
    '["Corte continuo a partir de archivo vectorial digital sin necesidad de suajes mecánicos","Cabezales de corte con ajuste neumático digital de presión","Laminación en frío de protección y brillo integrado","Extracción y rebobinado automático de la matriz de descarte"]'::jsonb, '[{"label":"ANCHO DE BANDA","value":"330 mm (13\")"},{"label":"SISTEMA DE CORTE","value":"Cuchillas de corte continuo neumáticas"},{"label":"VELOCIDAD MÁXIMA","value":"Hasta 18 m/min"}]'::jsonb, '["Etiquetas bajo Demanda","Cervecerías Artesanales","Cosméticos"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    subtitle = EXCLUDED.subtitle,
    category = EXCLUDED.category,
    technology = EXCLUDED.technology,
    speed = EXCLUDED.speed,
    resolution = EXCLUDED.resolution,
    max_width = EXCLUDED.max_width,
    description = EXCLUDED.description,
    badge = EXCLUDED.badge,
    image = EXCLUDED.image,
    gallery = EXCLUDED.gallery,
    pdf_url = EXCLUDED.pdf_url,
    web_url = EXCLUDED.web_url,
    video_url = EXCLUDED.video_url,
    features = EXCLUDED.features,
    specs = EXCLUDED.specs,
    industries = EXCLUDED.industries,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO machines (
    id, name, subtitle, category, technology, speed, resolution,
    max_width, description, badge, image, gallery, pdf_url, web_url, video_url,
    features, specs, industries
) VALUES (
    'arrow-ezcut-350r', 'Arrow EzCut 350R', 'Cortadora digital de etiquetas rollo a rollo de cuchillas múltiples de alta productividad', 'cortadoras', 'Corte Digital Multi-Lâmina (4 a 8 Lâminas)',
    'Hasta 9 m/min', 'Precisão < ±0.1 mm', '33 cm (13")', 'Cortadora digital de etiquetas autoadhesivas de cuchillas múltiples de rollo a rollo. Sistema integral con 4 a 8 cabezales de corte simultáneo, cámara CCD de alta velocidad, laminado y corte longitudinal (slitting) hasta 100 m/min.', 'MULTI-CUCHILLAS (4-8)',
    '/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/04_Arrow_EzCut_350R/arrow-ezcut-350r-principal-hd.webp', '["/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/04_Arrow_EzCut_350R/arrow-ezcut-350r-principal-hd.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/04_Arrow_EzCut_350R/arrow-ezcut-350r-equipo-real.webp"]'::jsonb, '/maquinas/arrow-ezcut-350R-brochure-web-_compressed brasil correcion.pdf', 'https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/vr-230-cortadora-rollo-a-rollo-dps/', '',
    '["Sistema de corte simultáneo con 4 a 8 cabezales de cuchillas de corte","Ajuste automático motorizado de la distancia entre todos los cabezales","Lector óptico de alineación con cámara CCD de alta velocidad","Módulo de laminación en frío y rebobinador de matriz residual integrado","Corte longitudinal de tiras (slitting) en alta velocidad hasta 100 m/min"]'::jsonb, '[{"label":"CABEZALES DE CORTE","value":"4 a 8 cabezales con cuchillas de alta precisión"},{"label":"VELOCIDAD DE CORTE","value":"9 m/min (29.5 pies/min)"},{"label":"ANCHO MÁXIMO","value":"33 cm (13\") - Largo hasta 80 cm"},{"label":"CORTE LONGITUDINAL","value":"Hasta 100 m/min con cuchillas rotativas"},{"label":"SISTEMA OPERATIVO","value":"Computadora industrial integrada con pantalla LCD"}]'::jsonb, '["Farmacéutica","Etiquetas de Seguridad","Electrónica","Cosméticos"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    subtitle = EXCLUDED.subtitle,
    category = EXCLUDED.category,
    technology = EXCLUDED.technology,
    speed = EXCLUDED.speed,
    resolution = EXCLUDED.resolution,
    max_width = EXCLUDED.max_width,
    description = EXCLUDED.description,
    badge = EXCLUDED.badge,
    image = EXCLUDED.image,
    gallery = EXCLUDED.gallery,
    pdf_url = EXCLUDED.pdf_url,
    web_url = EXCLUDED.web_url,
    video_url = EXCLUDED.video_url,
    features = EXCLUDED.features,
    specs = EXCLUDED.specs,
    industries = EXCLUDED.industries,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO machines (
    id, name, subtitle, category, technology, speed, resolution,
    max_width, description, badge, image, gallery, pdf_url, web_url, video_url,
    features, specs, industries
) VALUES (
    'aries-35pl', 'Aries 35 PL', 'Finalizadora de etiquetas semirrotativa servoaccionada de alta capacidad', 'cortadoras', 'Troquelagem Semirrotativa Servo',
    'Hasta 60 m/min', 'Tolerância ±0.1 mm', '35 cm (13.7")', 'Finalizadora semirrotativa de alto rendimiento para convertidores industriales. Integra troquelado magnético de alta velocidad, barniz UV, laminación y desmallado con registro electrónico de máxima precisión.', 'SEMIRROTATIVA',
    '/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/05_Aries_35_PL/aries-35-pl-principal-hd.webp', '["/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/05_Aries_35_PL/aries-35-pl-principal-hd.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/05_Aries_35_PL/aries-35-pl-troquel-magnetico.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/05_Aries_35_PL/aries-35-pl-laminacion-frio.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/05_Aries_35_PL/aries-35-pl-control-tension.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/05_Aries_35_PL/aries-35-pl-modulo-barniz.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/05_Aries_35_PL/aries-35-pl-panel-ajustes.webp"]'::jsonb, '/maquinas/aries-35plbrochure-web_compressed brasil correcion 1 folha.pdf', 'https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/aries-finalizadoras-de-etiquetas-semirotativas/', '/videos/aries-35pl.mp4',
    '["Velocidad de hasta 60 m/min en modo semirrotativo sincronizado","Alineación óptica por lectura continua de marcas de registro","Unidad de laminación de protección y desmallador de matriz","Cuchillas longitudinales para división de pistas (slitting) en múltiples rollos"]'::jsonb, '[{"label":"ANCHO DEL SUSTRATO","value":"350 mm (13.7\")"},{"label":"VELOCIDAD MÁXIMA","value":"60 m/min"},{"label":"ACCIONAMIENTO","value":"Servomotores digitales de alta respuesta"}]'::jsonb, '["Convertidores de Etiquetas","Imprentas Comerciales","Industria de Bebidas"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    subtitle = EXCLUDED.subtitle,
    category = EXCLUDED.category,
    technology = EXCLUDED.technology,
    speed = EXCLUDED.speed,
    resolution = EXCLUDED.resolution,
    max_width = EXCLUDED.max_width,
    description = EXCLUDED.description,
    badge = EXCLUDED.badge,
    image = EXCLUDED.image,
    gallery = EXCLUDED.gallery,
    pdf_url = EXCLUDED.pdf_url,
    web_url = EXCLUDED.web_url,
    video_url = EXCLUDED.video_url,
    features = EXCLUDED.features,
    specs = EXCLUDED.specs,
    industries = EXCLUDED.industries,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO machines (
    id, name, subtitle, category, technology, speed, resolution,
    max_width, description, badge, image, gallery, pdf_url, web_url, video_url,
    features, specs, industries
) VALUES (
    'taurus-pl-series', 'Taurus 35 PL Plus Laser CO2', 'Finalizadora de etiquetas con corte láser CO2, laminación y mesa de vacío', 'cortadoras', 'Corte a Laser CO2 Galvanométrico Industrial',
    'Hasta 70 m/min', 'Submicrônica (Ponto laser 250 - 350 µm)', '35 cm (13.7")', 'Finalizadora digital industrial de etiquetas con corte láser CO2 de alta potencia (150W a 350W). Sin matrices mecánicas, corta a velocidades de hasta 70 m/min con sistema óptico galvanométrico de ultraprecisión.', 'LÁSER CO2 70 M/MIN',
    '/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-plus-laser-co2-principal.webp', '["/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-plus-laser-co2-principal.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-plus-laser-co2-modulo-corte.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-cuchillas-rotativas.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-slitting.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-guia-bobina.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-extraccion-merma.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-lector-datamatrix.webp"]'::jsonb, '/maquinas/taurus-25-pl-35pl-35pl-plus-brochure-web_compressed 1 página.pdf', 'https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/taurus-cortadoras-laser-para-etiquetas-con-laminado/', '/videos/taurus-pl-series.mp4',
    '["Fuente de láser CO2 sellada de alta frecuencia con cabezal galvanométrico","Velocidad de corte continuo por láser de hasta 70 m/min","Mesa de succión por vacío multizona para perfecto asentamiento de la banda","Corte a contornos complejos, microperforación, plecado y medio corte óptico","Módulo de laminación y extracción de matriz residual incorporados"]'::jsonb, '[{"label":"FUENTE LÁSER","value":"Láser CO2 RF de 150W a 350W (Sin cuchillas mecánicas)"},{"label":"VELOCIDAD MÁXIMA","value":"Hasta 70 m/min"},{"label":"ANCHO DE TRABAJO","value":"Taurus 25 PL (250mm) / 35 PL Plus (350mm)"},{"label":"MESA DE VACÍO","value":"Plancha servocontrolada de succión continua"},{"label":"TIPOS DE CORTE","value":"Medio corte, corte total, perforación y grabado"}]'::jsonb, '["Convertidores Industriales","Farmacéutica de Gran Escala","Industria Automotriz","Cosméticos de Alta Gama"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    subtitle = EXCLUDED.subtitle,
    category = EXCLUDED.category,
    technology = EXCLUDED.technology,
    speed = EXCLUDED.speed,
    resolution = EXCLUDED.resolution,
    max_width = EXCLUDED.max_width,
    description = EXCLUDED.description,
    badge = EXCLUDED.badge,
    image = EXCLUDED.image,
    gallery = EXCLUDED.gallery,
    pdf_url = EXCLUDED.pdf_url,
    web_url = EXCLUDED.web_url,
    video_url = EXCLUDED.video_url,
    features = EXCLUDED.features,
    specs = EXCLUDED.specs,
    industries = EXCLUDED.industries,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO machines (
    id, name, subtitle, category, technology, speed, resolution,
    max_width, description, badge, image, gallery, pdf_url, web_url, video_url,
    features, specs, industries
) VALUES (
    'gemini-40', 'Gemini 40', 'Finalizadora de corte y acabado de etiquetas y empaques en hoja suelta (Formato Máx. B3)', 'cortadoras', 'Corte Digital por Folha com Plotter Graphtec',
    'Hasta 12 m/min', 'Câmera CCD Óptica', '35 cm x 50 cm (Formato B3)', 'Equipo compacto de escritorio desarrollado con tecnología de plotter Graphtec para cortar contornos de etiquetas y cajas plegadizas en hojas de hasta formato B3 con alimentación automática de hojas continuas.', 'CORTE EN HOJA (B3)',
    '/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/07_Gemini_40/gemini-40-cortadora-pliego-principal.webp', '["/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/07_Gemini_40/gemini-40-cortadora-pliego-principal.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/07_Gemini_40/gemini-40-perspectiva-operacion.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/07_Gemini_40/gemini-40-real-hd.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/07_Gemini_40/gemini-40-card.webp"]'::jsonb, '/maquinas/brochue-cortadora-de-etiquetas-gemini-40-BRASIL.pdf', 'https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/dpr-gemini-40-60-corte-yacabado-de-etiquetas-por-pliego/', '',
    '["Plotter Graphtec de precisión integrado para corte de hojas adhesivas y cartón","Bandeja de alimentación automática en rampa para hasta 150 hojas","Cámara CCD integrada para lectura automática de marcas de registro en segundos","Corte total, medio corte de etiquetas y plecado para dobleces de empaque","Software intuitivo Gemini Cutting Manager compatible con archivos vectoriales"]'::jsonb, '[{"label":"FORMATO MÁX. HOJA","value":"B3 (353 mm x 500 mm / 19.69\" x 13.89\")"},{"label":"GRAMAJE SOPORTADO","value":"Cartulina de 200 a 350 g/m² y hojas adhesivas desde 170 g/m²"},{"label":"ALIMENTADOR","value":"Automático con capacidad para 150 hojas"},{"label":"TECNOLOGÍA PLOTTER","value":"Graphtec industrial de cuchilla guiada"}]'::jsonb, '["Imprentas Digitales Sheetfed","Diseño y Prototipado","Empaques Promocionales"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    subtitle = EXCLUDED.subtitle,
    category = EXCLUDED.category,
    technology = EXCLUDED.technology,
    speed = EXCLUDED.speed,
    resolution = EXCLUDED.resolution,
    max_width = EXCLUDED.max_width,
    description = EXCLUDED.description,
    badge = EXCLUDED.badge,
    image = EXCLUDED.image,
    gallery = EXCLUDED.gallery,
    pdf_url = EXCLUDED.pdf_url,
    web_url = EXCLUDED.web_url,
    video_url = EXCLUDED.video_url,
    features = EXCLUDED.features,
    specs = EXCLUDED.specs,
    industries = EXCLUDED.industries,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO machines (
    id, name, subtitle, category, technology, speed, resolution,
    max_width, description, badge, image, gallery, pdf_url, web_url, video_url,
    features, specs, industries
) VALUES (
    'lc-350-pm', 'Cortadora de Etiquetas en Hoja LC 350 PM', 'Cortadora digital en hoja con alimentación automática y 2 cuchillas (corte y plecado)', 'cortadoras', 'Corte Digital por Folha com Dupla Lâmina (Corte + Vinco)',
    'Hasta 12 cm/s (1.2 m/s)', 'Menor que ±0.05 mm (Câmera CCD HD)', '35 cm (Largura Máx. da Folha)', 'Cortadora digital de etiquetas y empaque en hoja suelta con alimentación automática continua y motores servo de alta velocidad. Equipada con doble herramienta para cortar y marcar líneas de doblez simultáneamente.', 'CORTE EN HOJA (2 CUCHILLAS)',
    '/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/08_Cortadora_LC_350_PM/cortadora-lc-350-pm-principal.webp', '["/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/08_Cortadora_LC_350_PM/cortadora-lc-350-pm-principal.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/08_Cortadora_LC_350_PM/cortadora-lc-350-pm-angulo.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/08_Cortadora_LC_350_PM/cortadora-lc-350-pm-lateral.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/08_Cortadora_LC_350_PM/cortadora-lc-350-pm-alimentador.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/08_Cortadora_LC_350_PM/cortadora-lc-350-pm-cabezal-doble-herramienta.webp","/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/08_Cortadora_LC_350_PM/cortadora-lc-350-pm-card.webp"]'::jsonb, '/maquinas/cortadora-de-etiquetas-lc-350-pm 1 página.pdf', 'https://katundps.com/katun-dps-home/impresoras-digitales-injekt/lc-350-pm-cortadora-de-etiquetas-por-pliego/', '/videos/lc-350-pm.mp4',
    '["Sistema de doble herramienta: 1 cuchilla para corte a contorno y 1 punzón para plecado de empaque","Alimentación automática de hojas con rodillos de tracción de alta durabilidad","Cámara CCD HD para alineación y lectura de código QR de cambio automático de trabajo","Pantalla táctil LCD a color de 4.3 pulgadas con interfaz intuitiva","Conectividad versátil vía USB, memoria USB, Wi-Fi y red Ethernet"]'::jsonb, '[{"label":"HERRAMIENTAS DE TRABAJO","value":"1 cuchilla para corte y 1 para plecado (doble herramienta)"},{"label":"ANCHO MÁX. HOJA","value":"35 cm (ancho máximo de corte útil 32 cm)"},{"label":"VELOCIDAD MÁXIMA","value":"12 cm/s (1.2 m/s)"},{"label":"ESPESOR SOPORTADO","value":"80g a 400g / hasta 1 mm de espesor"},{"label":"PRESIÓN DE CUCHILLA","value":"Ajustable de 50g a 800g"},{"label":"LECTURA DE REGISTRO","value":"Cámara HD para marcas en L, circulares o código QR"}]'::jsonb, '["Imprentas Digitales","Empaque Rápido","Etiquetas para Cosméticos y Alimentos","Etiquetas en Hoja"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    subtitle = EXCLUDED.subtitle,
    category = EXCLUDED.category,
    technology = EXCLUDED.technology,
    speed = EXCLUDED.speed,
    resolution = EXCLUDED.resolution,
    max_width = EXCLUDED.max_width,
    description = EXCLUDED.description,
    badge = EXCLUDED.badge,
    image = EXCLUDED.image,
    gallery = EXCLUDED.gallery,
    pdf_url = EXCLUDED.pdf_url,
    web_url = EXCLUDED.web_url,
    video_url = EXCLUDED.video_url,
    features = EXCLUDED.features,
    specs = EXCLUDED.specs,
    industries = EXCLUDED.industries,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO machines (
    id, name, subtitle, category, technology, speed, resolution,
    max_width, description, badge, image, gallery, pdf_url, web_url, video_url,
    features, specs, industries
) VALUES (
    'contador-automatico', 'Contador Automático de Etiquetas Rollo a Rollo', 'Estación de conteo e inspección de calidad rollo a rollo', 'especiales', 'Sensor Ultrassônico + Fotoelétrico de Alta Frequência',
    'Hasta 300 m/min', '100% de Precisão na Contagem', '35 cm (13.7")', 'Unidad indispensable para el control de calidad final y despacho de etiquetas. Cuenta con precisión milimétrica por sensor óptico u ultrasónico, inspección de defectos y rebobinado de alta tensión a velocidades de hasta 300 m/min.', 'CONTROL DE CALIDAD QA',
    '/imagenes/CATALOGO_IMAGENES_WEB/03_Especiales_y_Control_Calidad/01_Contador_Automatico_de_Rotulos/contador-automatico-rotulos-principal.webp', '["/imagenes/CATALOGO_IMAGENES_WEB/03_Especiales_y_Control_Calidad/01_Contador_Automatico_de_Rotulos/contador-automatico-rotulos-principal.webp","/imagenes/CATALOGO_IMAGENES_WEB/03_Especiales_y_Control_Calidad/01_Contador_Automatico_de_Rotulos/contador-rotulos-modelo-clm111.webp","/imagenes/CATALOGO_IMAGENES_WEB/03_Especiales_y_Control_Calidad/01_Contador_Automatico_de_Rotulos/contador-rotulos-modelo-csr111.webp","/imagenes/CATALOGO_IMAGENES_WEB/03_Especiales_y_Control_Calidad/01_Contador_Automatico_de_Rotulos/contador-rotulos-estacion-bobinado.webp","/imagenes/CATALOGO_IMAGENES_WEB/03_Especiales_y_Control_Calidad/01_Contador_Automatico_de_Rotulos/contador-rotulos-card.webp"]'::jsonb, '/maquinas/contador-de-automatico-de-etiquetas-web_1 página.pdf', 'https://katundps.com/katun-dps-home/impresoras-digitales-injekt/contador-de-automatico-de-etiquetas/', '/videos/contador-automatico.mp4',
    '["Detección ultrasónica de gap ideal para materiales transparentes sobre liner transparente","Conteo dual por número de etiquetas o metraje lineal recorrido","Sistema de desaceleración suave y paro automático al alcanzar la meta programada","Rebobinador de alta tensión para bobinas firmes listas para etiquetadoras automáticas"]'::jsonb, '[{"label":"VELOCIDAD MÁXIMA","value":"300 m/min"},{"label":"SENSORES","value":"Óptico fotoeléctrico + Ultrasónico de ranura"},{"label":"DIÁMETRO MÁX. ROLLO","value":"400 mm"},{"label":"ANCHO DE BANDA","value":"Hasta 350 mm"}]'::jsonb, '["Control de Calidad","Despacho Final","Industria Farmacéutica GXP"]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    subtitle = EXCLUDED.subtitle,
    category = EXCLUDED.category,
    technology = EXCLUDED.technology,
    speed = EXCLUDED.speed,
    resolution = EXCLUDED.resolution,
    max_width = EXCLUDED.max_width,
    description = EXCLUDED.description,
    badge = EXCLUDED.badge,
    image = EXCLUDED.image,
    gallery = EXCLUDED.gallery,
    pdf_url = EXCLUDED.pdf_url,
    web_url = EXCLUDED.web_url,
    video_url = EXCLUDED.video_url,
    features = EXCLUDED.features,
    specs = EXCLUDED.specs,
    industries = EXCLUDED.industries,
    updated_at = CURRENT_TIMESTAMP;

-- --------------------------------------------------------------------
-- 2. TABLAS DE FORMULARIOS Y CAPTACIÓN DE LEADS
-- --------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS contact_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    company TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    equipment_interest TEXT DEFAULT 'Asesoría General',
    industry_interest TEXT DEFAULT 'General',
    message TEXT,
    source_page TEXT DEFAULT 'Contacto',
    status TEXT DEFAULT 'nuevo' CHECK (status IN ('nuevo', 'contactado', 'en_cotizacion', 'demostracion_agendada', 'cerrado')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sample_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    company TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    substrate_type TEXT DEFAULT 'Papel Autoadhesivo / BOPP',
    industry_sector TEXT DEFAULT 'Alimentos y Bebidas',
    shipping_address TEXT,
    notes TEXT,
    status TEXT DEFAULT 'pendiente' CHECK (status IN ('pendiente', 'muestras_preparadas', 'enviado', 'entregado')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS roi_simulations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    run_quantity INTEGER NOT NULL,
    designs_count INTEGER NOT NULL,
    dps_prep_minutes INTEGER NOT NULL,
    dps_total_minutes INTEGER NOT NULL,
    user_email TEXT,
    company_name TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- --------------------------------------------------------------------
-- 3. TABLAS DE BLOG, CMS Y ROLES (RBAC)
-- --------------------------------------------------------------------

DO $$ BEGIN
    CREATE TYPE blog_user_role AS ENUM ('superadmin', 'admin', 'editor', 'author');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE blog_post_status AS ENUM ('draft', 'published', 'archived');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS blog_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    avatar_url TEXT DEFAULT '',
    role blog_user_role NOT NULL DEFAULT 'author',
    permissions JSONB NOT NULL DEFAULT '{
        "can_publish": false,
        "can_delete": false,
        "can_manage_users": false,
        "can_edit_all": false
    }'::jsonb,
    is_active BOOLEAN NOT NULL DEFAULT true,
    password_hash TEXT DEFAULT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE blog_profiles ADD COLUMN IF NOT EXISTS password_hash TEXT;

CREATE TABLE IF NOT EXISTS blog_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    summary TEXT NOT NULL DEFAULT '',
    content_html TEXT DEFAULT '',
    canvas_blocks JSONB NOT NULL DEFAULT '[]'::jsonb,
    featured_image TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT 'Tecnología',
    tags TEXT[] NOT NULL DEFAULT '{}',
    author_id UUID REFERENCES blog_profiles(id) ON DELETE SET NULL,
    author_name TEXT NOT NULL DEFAULT 'Aleydis Reyes',
    author_avatar TEXT DEFAULT 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=200&q=80',
    status blog_post_status NOT NULL DEFAULT 'published',
    reading_time INTEGER NOT NULL DEFAULT 5,
    views_count BIGINT NOT NULL DEFAULT 0,
    seo_title TEXT DEFAULT '',
    seo_description TEXT DEFAULT '',
    published_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS blog_activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES blog_profiles(id) ON DELETE SET NULL,
    user_email TEXT,
    action TEXT NOT NULL,
    target_id TEXT,
    details JSONB DEFAULT '{}'::jsonb,
    ip_address TEXT DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed de perfiles de administradores
INSERT INTO blog_profiles (email, full_name, role, permissions, avatar_url)
VALUES 
('admin@katundps.com', 'Administrador Principal Katun', 'superadmin', '{"can_publish": true, "can_delete": true, "can_manage_users": true, "can_edit_all": true}'::jsonb, 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'),
('editor@katundps.com', 'Editor DPS', 'editor', '{"can_publish": true, "can_delete": false, "can_manage_users": false, "can_edit_all": true}'::jsonb, 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'),
('aleydis.reyes@katun.com', 'Aleydis Reyes', 'editor', '{"can_publish": true, "can_delete": false, "can_manage_users": false, "can_edit_all": true}'::jsonb, 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=200&q=80')
ON CONFLICT (email) DO UPDATE SET
    full_name = EXCLUDED.full_name,
    avatar_url = EXCLUDED.avatar_url;

-- Seed del artículo oficial de Aleydis Reyes (con avatar del gatito)
INSERT INTO blog_posts (
    slug, title, summary, featured_image, category, tags,
    author_name, author_avatar, status, reading_time,
    seo_title, seo_description, published_at
) VALUES (
    'impresion-digital-vs-flexografica-cual-elegir-para-etiquetas',
    'Impresión Digital vs Flexográfica: ¿Cuál Elegir para Etiquetas?',
    'Analizamos a fondo las diferencias clave, ventajas, costos y tabla comparativa entre la impresión digital y la flexografía tradicional para la toma de decisiones en plantas de etiquetado.',
    'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1200&q=80',
    'Tecnología',
    ARRAY['Impresión Digital', 'Flexografía', 'Etiquetas Adhesivas', 'Costos de Producción', 'Tecnología de Impresión'],
    'Aleydis Reyes',
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=200&q=80',
    'published',
    5,
    'Impresión Digital vs Flexográfica: ¿Cuál Elegir para Etiquetas? | Katun DPS',
    'Descubre las diferencias entre la impresión digital y la flexografía en costos, tiradas, tiempos de entrega y calidad para la industria de etiquetas.',
    NOW()
)
ON CONFLICT (slug) DO UPDATE SET
    author_avatar = EXCLUDED.author_avatar,
    author_name = EXCLUDED.author_name;
