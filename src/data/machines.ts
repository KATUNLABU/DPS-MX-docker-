export interface MachineSpec {
  label: string;
  value: string;
}

export interface Machine {
  id: string;
  name: string;
  subtitle: string;
  category: 'impresoras' | 'cortadoras' | 'especiales';
  technology: string;
  speed: string;
  resolution: string;
  maxWidth: string;
  description: string;
  features: string[];
  specs: MachineSpec[];
  industries: string[];
  pdfUrl: string;
  webUrl?: string;
  videoUrl?: string;
  videoTeaserUrl?: string;
  badge?: string;
  image: string;
  gallery?: string[];
}

export const MACHINES: Machine[] = [
  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  // SEÃ‡ÃƒO 1: EQUIPAMENTOS INKJET (IMPRESSÃƒO DIGITAL)
  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  {
    id: "vipcolor-vp660",
    name: "VIP Color VP660",
    subtitle: "Impressora digital de rÃ³tulos por injeÃ§Ã£o direta de tinta, acabamento brilhante e resistente Ã  Ã¡gua",
    category: "impresoras",
    technology: "Memjet VersapassÂ®",
    speed: "AtÃ© 18 m/min (305 mm/s)",
    resolution: "1600 x 1600 dpi",
    maxWidth: "20 cm (8\")",
    description: "Impressora digital de mesa de alto desempenho para rÃ³tulos e etiquetas coloridas sob demanda. CabeÃ§ote com 70.000 bicos de microinjeÃ§Ã£o, ideal para tiragens curtas e mÃ©dias sem custo de prÃ©-impressÃ£o ou clichÃªs.",
    badge: "MAIS POPULAR",
    image: "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/01_VIP_Color_VP660_VP610/vipcolor-vp660-roll-to-roll-principal.webp",
    gallery: [
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/01_VIP_Color_VP660_VP610/vipcolor-vp660-roll-to-roll-principal.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/01_VIP_Color_VP660_VP610/vipcolor-vp660-frontal.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/01_VIP_Color_VP660_VP610/vipcolor-vp660-perspectiva.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/01_VIP_Color_VP660_VP610/vipcolor-vp660-web-card.webp"
    ],
    pdfUrl: "/maquinas/impresoras-vip-color-660 1 folha.pdf",
    webUrl: "https://katundps.com/katun-dps-home/impresoras-digitales-injekt/impresora-vip-color-uvp-660/",
    videoUrl: "/videos/vipcolor-vp660.mp4",
    videoTeaserUrl: "/videos/teaser-vipcolor-vp660.mp4",
    features: [
      "CabeÃ§ote industrial com 70.000 bicos de microinjeÃ§Ã£o",
      "Imprime atÃ© 2.400 etiquetas (4x6\") em apenas 10 minutos",
      "Cartuchos individuais CMYK de alta capacidade (250 ml)",
      "Design de mesa compacto para laboratÃ³rio ou linha de envase",
      "Zero tempo de preparaÃ§Ã£o comparado Ã  flexografia tradicional"
    ],
    specs: [
      { label: "TECNOLOGIA", value: "Memjet Versapass Single Pass" },
      { label: "VELOCIDADE ALTA RES.", value: "9 m/min a 1600x1600 dpi" },
      { label: "LARGURA DE IMPRESSÃƒO", value: "20 cm (8\")" },
      { label: "CAPACIDADE TINTA", value: "Tanques individuais de 250ml CMYK" }
    ],
    industries: ["Alimentos Refrigerados", "SaÃºde e NutriÃ§Ã£o", "Cuidados Pessoais", "CosmÃ©ticos"]
  },
  {
    id: "aquajet-330-hybrid-pro-m",
    name: "ArrowJet Aqua 330R - Hybrid PRO M",
    subtitle: "Prensa digital hÃ­brida para rÃ³tulos de alta resoluÃ§Ã£o e embalagens flexÃ­veis com primer e verniz",
    category: "impresoras",
    technology: "Memjet DuraFlexÂ® HÃ­brida",
    speed: "AtÃ© 21 m/min",
    resolution: "1600 x 1600 dpi",
    maxWidth: "32,4 cm (12.75\")",
    description: "O sistema 'tudo-em-um' definitivo para conversÃ£o de rÃ³tulos. Imprime digitalmente em altÃ­ssima definiÃ§Ã£o, aplica laminaÃ§Ã£o a frio, corta em contorno e remove a matriz de refile em uma Ãºnica passagem contÃ­nua.",
    badge: "HÃBRIDA PRO",
    image: "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/02_ArrowJet_Aqua_330R_Hybrid_PRO_M/arrowjet-aqua-330r-hybrid-pro-m-principal.webp",
    gallery: [
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/02_ArrowJet_Aqua_330R_Hybrid_PRO_M/arrowjet-aqua-330r-hybrid-pro-m-principal.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/02_ArrowJet_Aqua_330R_Hybrid_PRO_M/arrowjet-aqua-330r-hybrid-pro-m-angulo.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/02_ArrowJet_Aqua_330R_Hybrid_PRO_M/arrowjet-aqua-330r-hybrid-pro-m-vista-catalogo.webp"
    ],
    pdfUrl: "/maquinas/04-katun-dps-impresora-aqua-jet-330-hybrid-pro-m-web_brasil correccion 1.pdf",
    webUrl: "https://katundps.com/katun-dps-home/impresoras-digitales-injekt/arrowjet-aqua-330r-hybrid-pro-m/",
    videoUrl: "/videos/aquajet-330-hybrid-pro-m.mp4",
    videoTeaserUrl: "/videos/teaser-aquajet-330-hybrid-pro-m.mp4",
    features: [
      "Processo completo: da bobina virgem ao rÃ³tulo acabado e rebobinado",
      "MÃ³dulo de laminaÃ§Ã£o a frio e despalilhador sincronizado",
      "Sistema de corte de contorno de alta precisÃ£o integrado",
      "Rebobinador de matriz residual incorporado"
    ],
    specs: [
      { label: "IMPRESSÃƒO", value: "Digital CMYK Memjet DuraFlex" },
      { label: "LAMINAÃ‡ÃƒO", value: "Laminador a frio automÃ¡tico integrado" },
      { label: "LARGURA MÃXIMA", value: "32,4 cm (12.75\")" },
      { label: "VELOCIDADE", value: "AtÃ© 21 m/min" }
    ],
    industries: ["Vinhos e Destilados", "FarmacÃªutica", "QuÃ­micos GHS", "RÃ³tulos Premium"]
  },
  {
    id: "katun-lt330",
    name: "Katun DPS LT330",
    subtitle: "Impressora digital de rÃ³tulos CMYK + Branco em bobina contÃ­nua",
    category: "impresoras",
    technology: "Digital LED HD (Toner Seco)",
    speed: "9,14 m/min",
    resolution: "1200 x 1200 dpi",
    maxWidth: "32 cm (12.6\")",
    description: "SoluÃ§Ã£o versÃ¡til e econÃ´mica com tecnologia toner seco LED HD para impressÃ£o CMYK + Branco sobre materiais transparentes, metalizados, papÃ©is texturizados e filmes sintÃ©ticos sem necessidade de prÃ©-tratamento (primer).",
    badge: "CMYK + BRANCO",
    image: "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/04_Katun_DPS_LT330/katun-dps-lt330-principal.webp",
    gallery: [
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/04_Katun_DPS_LT330/katun-dps-lt330-principal.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/04_Katun_DPS_LT330/katun-dps-lt330-perspectiva-3d.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/04_Katun_DPS_LT330/katun-dps-lt330-estacion-cmykw.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/04_Katun_DPS_LT330/katun-dps-lt330-vista-lateral.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/04_Katun_DPS_LT330/katun-dps-lt330-card-frontal.webp"
    ],
    pdfUrl: "/maquinas/03-katun-dps-impresora-lt330-web 1 folha.pdf",
    webUrl: "https://katundps.com/katun-dps-home/impresoras-digitales-injekt/impresora-de-etiquetas-lt330-cmyk-blanco/",
    videoUrl: "/videos/katun-lt330.mp4",
    videoTeaserUrl: "/videos/teaser-katun-lt330.mp4",
    features: [
      "FusÃ£o seca LED de alta definiÃ§Ã£o com excelente ancoragem",
      "Branco de alta opacidade para fundos em materiais transparentes e metÃ¡licos",
      "OperaÃ§Ã£o intuitiva sem necessidade de tÃ©cnico especializado",
      "Registro micromÃ©trico em rÃ³tulos multicoloridos"
    ],
    specs: [
      { label: "CONFIGURAÃ‡ÃƒO", value: "CMYK + Branco de alta opacidade" },
      { label: "RESOLUÃ‡ÃƒO", value: "1200 x 1200 dpi" },
      { label: "LARGURA DA BANDA", value: "330 mm (13\")" },
      { label: "VELOCIDADE", value: "9,14 m/min" }
    ],
    industries: ["RÃ³tulos Industriais", "SinalizaÃ§Ã£o", "Bebidas e Cervejarias", "Pequenas e MÃ©dias Tiragens"]
  },
  {
    id: "katun-klt3",
    name: "Katun DPS KLT3",
    subtitle: "Impressora industrial de rÃ³tulos rolo a rolo CMYK de alta produtividade",
    category: "impresoras",
    technology: "Inkjet PiezoelÃ©trico UV / Ãgua",
    speed: "AtÃ© 30 m/min",
    resolution: "1200 x 1200 dpi",
    maxWidth: "33 cm (13\")",
    description: "Prensa digital industrial robusta projetada para regime contÃ­nuo 24/7. CabeÃ§otes piezoelÃ©tricos industriais com cura UV LED de baixa temperatura, oferecendo mÃ¡xima vivacidade de cor e durabilidade extrema aos elementos.",
    badge: "INDÃšSTRIA 24/7",
    image: "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/05_Katun_DPS_KLT3/katun-dps-klt3-uv-principal.webp",
    gallery: [
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/05_Katun_DPS_KLT3/katun-dps-klt3-uv-principal.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/05_Katun_DPS_KLT3/katun-dps-klt3-uv-hd.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/05_Katun_DPS_KLT3/katun-dps-klt3-uv-modulo-impresion.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/05_Katun_DPS_KLT3/katun-dps-klt3-uv-vista-operativa.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/05_Katun_DPS_KLT3/katun-dps-klt3-uv-card.webp"
    ],
    pdfUrl: "/maquinas/05-katun-dps-impresora-klt3_web 1 folha.pdf",
    webUrl: "https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/klt3-impresora-de-etiquetas/",
    videoUrl: "/videos/katun-klt3.mp4",
    videoTeaserUrl: "/videos/teaser-katun-klt3.mp4",
    features: [
      "CabeÃ§otes piezoelÃ©tricos industriais com tecnologia de gota variÃ¡vel",
      "Cura UV LED fria compatÃ­vel com filmes termo-sensÃ­veis",
      "Excelente resistÃªncia quÃ­mica e Ã  radiaÃ§Ã£o solar",
      "ConstruÃ§Ã£o em aÃ§o usinado de padrÃ£o industrial para operaÃ§Ã£o contÃ­nua"
    ],
    specs: [
      { label: "CABEÃ‡OTES", value: "PiezoelÃ©tricos industriais" },
      { label: "CURA", value: "UV LED Cold-Cure" },
      { label: "LARGURA DA BANDA", value: "330 mm" },
      { label: "VELOCIDADE", value: "AtÃ© 30 m/min" }
    ],
    industries: ["QuÃ­micos e Lubrificantes", "CosmÃ©ticos", "DecoraÃ§Ã£o", "Vinhos e Destilados"]
  },
  {
    id: "arrowjet-aqua-330r",
    name: "ArrowJet Aqua 330R",
    subtitle: "Impressora digital de injeÃ§Ã£o de tinta pigmentada de alta velocidade para rÃ³tulos e embalagens flexÃ­veis",
    category: "impresoras",
    technology: "Memjet DuraFlexÂ®",
    speed: "AtÃ© 21 m/min (69 ft/min)",
    resolution: "1600 x 1600 dpi",
    maxWidth: "32,4 cm (12.75\")",
    description: "Prensa digital lÃ­der para bobinas de rÃ³tulos e embalagens flexÃ­veis pouch/Mylar. Equipada com cabeÃ§ote Memjet DuraFlex de alta durabilidade e secador infravermelho prÃ³ximo (NIR) instantÃ¢neo para tintas pigmentadas Ã  base de Ã¡gua resistentes Ã  luz e Ã¡gua.",
    badge: "MÃXIMA VELOCIDADE",
    image: "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/03_ArrowJet_Aqua_330R/arrowjet-aqua-330r-principal-2025.webp",
    gallery: [
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/03_ArrowJet_Aqua_330R/arrowjet-aqua-330r-principal-2025.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/03_ArrowJet_Aqua_330R/arrowjet-aqua-330r-render-hd.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/03_ArrowJet_Aqua_330R/arrowjet-aqua-330r-frontal.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/01_Impresoras_Digitales/03_ArrowJet_Aqua_330R/arrowjet-aqua-330r-perspectiva.webp"
    ],
    pdfUrl: "/maquinas/ArrowJetAqua 330R 1 páginab A4.pdf",
    webUrl: "https://katundps.com/katun-dps-home/impresoras-digitales-injekt/arrowjet-aqua-330r/",
    videoUrl: "/videos/arrowjet-aqua-330r.mp4",
    videoTeaserUrl: "/videos/teaser-arrowjet-aqua-330r.mp4",
    features: [
      "CabeÃ§ote Ãºnico CMYK Memjet DuraFlex com vida Ãºtil prolongada",
      "Secagem ultra-rÃ¡pida por Infravermelho PrÃ³ximo (NIR)",
      "Tintas pigmentadas base Ã¡gua resistentes Ã  umidade, atrito e luz UV",
      "Homologada para rÃ³tulos alimentÃ­cios e quÃ­micos conforme normas internacionais",
      "Tanques industriais de tinta de 2L a 10L para produÃ§Ã£o ininterrupta"
    ],
    specs: [
      { label: "TIPO IMPRESSÃƒO", value: "CMYK em cabeÃ§ote Ãºnico Single Pass" },
      { label: "RESOLUÃ‡ÃƒO", value: "1600x1600 dpi ou 1600x954 dpi" },
      { label: "LARGURA MÃXIMA ROLO", value: "38,1 cm (15\")" },
      { label: "LARGURA ÃšTIL IMPRESSÃƒO", value: "32,4 cm (12.75\")" },
      { label: "DIÃ‚METRO DO ROLO", value: "50 cm (19.7\")" },
      { label: "SUBSTRATOS", value: "Papel couchÃ©/brilhante, PP, PET, PVC, BOPP, Mylar" }
    ],
    industries: ["Alimentos e Bebidas", "QuÃ­micos e Industriais", "FarmacÃªutica", "Limpeza e Higiene"]
  },

  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  // SEÃ‡ÃƒO 2: CORTADORAS E FINALIZADORAS DE RÃ“TULOS
  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  {
    id: "kf30x",
    name: "Cortadora KF30X",
    subtitle: "Cortadora digital de rÃ³tulos rolo a rolo com 1 lÃ¢mina tangencial de alta precisÃ£o",
    category: "cortadoras",
    technology: "LÃ¢mina Tangencial Digital (1 LÃ¢mina)",
    speed: "Cerca de 1 m/min",
    resolution: "< Â±0.08 mm (CÃ¢mera CCD)",
    maxWidth: "33 cm (12.9\")",
    description: "Cortadora e finalizadora digital rolo a rolo compacta e precisa. Equipada com 1 lÃ¢mina tangencial digital de altÃ­ssima definiÃ§Ã£o (sem custo de matrizes mecÃ¢nicas), cÃ¢mera CCD para alinhamento automÃ¡tico de marcas de registro, laminaÃ§Ã£o a frio e rebobinamento de matriz residual.",
    badge: "1 LÃ‚MINA TANGENCIAL",
    image: "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/01_Cortadora_KF30X/cortadora-kf30x-principal-hq.webp",
    gallery: [
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/01_Cortadora_KF30X/cortadora-kf30x-principal-hq.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/01_Cortadora_KF30X/cortadora-kf30x-frontal.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/01_Cortadora_KF30X/cortadora-kf30x-cabezal-tangencial.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/01_Cortadora_KF30X/cortadora-kf30x-rebobinado-merma.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/01_Cortadora_KF30X/cortadora-kf30x-panel-control.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/01_Cortadora_KF30X/cortadora-kf30x-card.webp"
    ],
    pdfUrl: "/maquinas/cortadora-kf30x-brochure-web-BRASIL 1 página A4.pdf",
    webUrl: "https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/cortadora-etiquetas-kf30x/",
    videoUrl: "/videos/kf30x.mp4",
    videoTeaserUrl: "/videos/teaser-kf30x.mp4",
    features: [
      "Sistema de 1 lÃ¢mina tangencial digital de altÃ­ssima precisÃ£o de corte",
      "Velocidade de trabalho prÃ³xima a 1 m/min para mÃ¡xima definiÃ§Ã£o de bordas e curvas complexas",
      "CÃ¢mera CCD para reconhecimento automÃ¡tico de marcas de corte",
      "Laminador a frio e removedor automÃ¡tico de matriz de refile",
      "Estrutura robusta antivibraÃ§Ã£o com tela touchscreen de 7 polegadas"
    ],
    specs: [
      { label: "SISTEMA DE CORTE", value: "1 lÃ¢mina tangencial digital de alta precisÃ£o" },
      { label: "VELOCIDADE REAL", value: "Cerca de 1 m/min (15 cm/min passo a passo)" },
      { label: "ÃREA MÃX. CORTE", value: "33 cm x 33 cm (12.9\" x 12.9\")" },
      { label: "DIÃ‚METRO MÃX. ROLO", value: "35,5 cm (14\")" },
      { label: "SENSOR DE REGISTRO", value: "CÃ¢mera CCD de alta definiÃ§Ã£o" }
    ],
    industries: ["RÃ³tulos Adesivos", "Rotulagem Sob Demanda", "Pequenas e MÃ©dias Tiragens"]
  },
  {
    id: "arrow-ezcut-vr-240x",
    name: "Arrow EzCut VR 240 X",
    subtitle: "Cortadora digital de mesa para rÃ³tulos rolo a rolo",
    category: "cortadoras",
    technology: "Plotter de LÃ¢mina Drag Knife",
    speed: "AtÃ© 6 m/min",
    resolution: "Â±0.1 mm",
    maxWidth: "24 cm (9.4\")",
    description: "SoluÃ§Ã£o de acabamento compacta e acessÃ­vel de mesa para grÃ¡ficas rÃ¡pidas, convertedores e fabricantes que desejam automatizar o corte de rÃ³tulos em bobina com laminaÃ§Ã£o integrada.",
    badge: "COMPACTA DE MESA",
    image: "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/02_Arrow_EzCut_VR_240_X/arrow-ezcut-vr-240x-principal.webp",
    gallery: [
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/02_Arrow_EzCut_VR_240_X/arrow-ezcut-vr-240x-principal.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/02_Arrow_EzCut_VR_240_X/arrow-ezcut-vr-240x-vista-general.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/02_Arrow_EzCut_VR_240_X/arrow-ezcut-vr-240x-modulo-corte-dragknife.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/02_Arrow_EzCut_VR_240_X/arrow-ezcut-vr-240x-traccion-bobina.webp"
    ],
    pdfUrl: "/maquinas/arrow-ezcut-vr-240xbrochure-web_compressed brasil 1 página.pdf",
    webUrl: "https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/vr-240-x-cortadora-rollo-a-rollo/",
    videoUrl: "/videos/arrow-ezcut-vr-240x.mp4",
    videoTeaserUrl: "/videos/teaser-arrow-ezcut-vr-240x.mp4",
    features: [
      "Design de mesa ultracompacto para qualquer ambiente produtivo",
      "LaminaÃ§Ã£o a frio e rebobinamento de desperdÃ­cio em um sÃ³ passo",
      "ImportaÃ§Ã£o direta de arquivos vetoriais DXF / PLT",
      "OperaÃ§Ã£o silenciosa com manutenÃ§Ã£o simplificada"
    ],
    specs: [
      { label: "LARGURA DO ROLO", value: "240 mm (9.4\")" },
      { label: "VELOCIDADE CORTE", value: "AtÃ© 6 m/min" },
      { label: "TIPO DE LÃ‚MINA", value: "Drag Knife orientada por sensor Ã³ptico" }
    ],
    industries: ["Pequenas Empresas", "Marcas PrÃ³prias", "LaboratÃ³rios de Teste"]
  },
  {
    id: "arrow-ezcut-330rx",
    name: "Arrow EzCut 330 RX",
    subtitle: "Troqueladora digital de rÃ³tulos rolo a rolo com facas pneumÃ¡ticas contÃ­nuas",
    category: "cortadoras",
    technology: "LÃ¢minas PneumÃ¡ticas Digitais",
    speed: "AtÃ© 18 m/min",
    resolution: "PrecisÃ£o 0.05 mm",
    maxWidth: "33 cm (13\")",
    description: "EstaÃ§Ã£o de acabamento digital avanÃ§ada que integra laminaÃ§Ã£o a frio, corte contÃ­nuo de contorno sem matrizes fÃ­sicas atravÃ©s de lÃ¢minas com regulagem pneumÃ¡tica, refile longitudinal de bordas e rebobinamento duplo.",
    badge: "MULTI-LÃ‚MINAS",
    image: "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-principal-2025.webp",
    gallery: [
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-principal-2025.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-angulo.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-perspectiva.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-sensor-posicionamiento.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-slitting.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-desbobinador.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/03_Arrow_EzCut_330_RX/arrow-ezcut-330-rx-extraccion-merma.webp"
    ],
    pdfUrl: "/maquinas/arrow-ezcut-330rx-brochure-web_compressed brasil 1página A4.pdf",
    webUrl: "https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/arrow-ezcut-330-rx/",
    videoUrl: "/videos/arrow-ezcut-330rx.mp4",
    videoTeaserUrl: "/videos/teaser-arrow-ezcut-330rx.mp4",
    features: [
      "Corte contÃ­nuo a partir de arquivo vetorial digital sem necessidade de facas de corte mecÃ¢nicas",
      "CabeÃ§otes de corte com ajuste pneumÃ¡tico digital de pressÃ£o",
      "LaminaÃ§Ã£o a frio de proteÃ§Ã£o e transparÃªncia integrada",
      "ExtraÃ§Ã£o e rebobinamento automÃ¡tico do esqueleto de rÃ³tulo excedente"
    ],
    specs: [
      { label: "LARGURA DA BANDA", value: "330 mm (13\")" },
      { label: "SISTEMA DE CORTE", value: "LÃ¢minas de corte contÃ­nuo pneumÃ¡ticas" },
      { label: "VELOCIDADE MÃXIMA", value: "AtÃ© 18 m/min" }
    ],
    industries: ["RÃ³tulos sob Demanda", "Cervejarias Artesanais", "CosmÃ©ticos"]
  },
  {
    id: "arrow-ezcut-350r",
    name: "Arrow EzCut 350R",
    subtitle: "Cortadora digital de rÃ³tulos rolo a rolo de lÃ¢minas mÃºltiplas de alta produtividade",
    category: "cortadoras",
    technology: "Corte Digital Multi-LÃ¢mina (4 a 8 LÃ¢minas)",
    speed: "AtÃ© 9 m/min",
    resolution: "PrecisÃ£o < Â±0.1 mm",
    maxWidth: "33 cm (13\")",
    description: "Cortadora digital de etiquetas e rÃ³tulos de lÃ¢minas mÃºltiplas de rolo a rolo. Sistema completo com 4 a 8 cabeÃ§otes de corte que operam simultaneamente com ajuste automÃ¡tico de distÃ¢ncia entre facas, remoÃ§Ã£o de matriz, corte longitudinal atÃ© 100 m/min e computador integrado.",
    badge: "MULTI-LÃ‚MINAS (4-8)",
    image: "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/04_Arrow_EzCut_350R/arrow-ezcut-350r-principal-hd.webp",
    gallery: [
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/04_Arrow_EzCut_350R/arrow-ezcut-350r-principal-hd.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/04_Arrow_EzCut_350R/arrow-ezcut-350r-equipo-real.webp"
    ],
    pdfUrl: "/maquinas/arrow-ezcut-350R-brochure-web-_compressed brasil correcion.pdf",
    webUrl: "https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/vr-230-cortadora-rollo-a-rollo-dps/",
    videoUrl: "/videos/arrow-ezcut-350r.mp4",
    videoTeaserUrl: "/videos/teaser-arrow-ezcut-350r.mp4",
    features: [
      "Sistema de corte simultÃ¢neo com 4 a 8 cabeÃ§otes de lÃ¢minas de corte",
      "Ajuste automÃ¡tico motorizado da distÃ¢ncia entre todos os cabeÃ§otes",
      "Leitor Ã³ptico de alinhamento com cÃ¢mera CCD de alta velocidade",
      "MÃ³dulo de laminaÃ§Ã£o a frio e rebobinador de matriz residual integrado",
      "Corte longitudinal de tiras (slitting) em alta velocidade atÃ© 100 m/min"
    ],
    specs: [
      { label: "CABEÃ‡OTES DE CORTE", value: "4 a 8 cabeÃ§otes com facas de alta precisÃ£o" },
      { label: "VELOCIDADE DE CORTE", value: "9 m/min (29.5 pÃ©s/min)" },
      { label: "LARGURA MÃXIMA", value: "33 cm (13\") - Comprimento atÃ© 80 cm" },
      { label: "CORTE LONGITUDINAL", value: "AtÃ© 100 m/min com facas rotativas" },
      { label: "SISTEMA OPERACIONAL", value: "Computador industrial integrado com tela LCD" }
    ],
    industries: ["FarmacÃªutica", "RÃ³tulos de SeguranÃ§a", "EletrÃ´nicos", "CosmÃ©ticos"]
  },
  {
    id: "aries-35pl",
    name: "Aries 35 PL",
    subtitle: "Finalizadora de rÃ³tulos semirrotativa servo-acionada de alta capacidade",
    category: "cortadoras",
    technology: "Troquelagem Semirrotativa Servo",
    speed: "AtÃ© 60 m/min",
    resolution: "TolerÃ¢ncia Â±0.1 mm",
    maxWidth: "35 cm (13.7\")",
    description: "Finalizadora semirrotativa de alta performance para convertedores industriais. Integra troquelagem magnÃ©tica semirrotativa servomotorizada, alinhamento por marca de registro, laminaÃ§Ã£o, despalilhamento e corte longitudinal.",
    badge: "SEMIRROTATIVA",
    image: "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/05_Aries_35_PL/aries-35-pl-principal-hd.webp",
    gallery: [
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/05_Aries_35_PL/aries-35-pl-principal-hd.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/05_Aries_35_PL/aries-35-pl-troquel-magnetico.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/05_Aries_35_PL/aries-35-pl-laminacion-frio.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/05_Aries_35_PL/aries-35-pl-control-tension.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/05_Aries_35_PL/aries-35-pl-modulo-barniz.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/05_Aries_35_PL/aries-35-pl-panel-ajustes.webp"
    ],
    pdfUrl: "/maquinas/aries-35plbrochure-web_compressed brasil correcion 1 folha.pdf",
    webUrl: "https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/aries-finalizadoras-de-etiquetas-semirotativas/",
    videoUrl: "/videos/aries-35pl.mp4",
    videoTeaserUrl: "/videos/teaser-aries-35pl.mp4",
    features: [
      "Velocidade de atÃ© 60 m/min em modo semirrotativo sincronizado",
      "Alinhamento Ã³ptico por leitura contÃ­nua de marca de registro",
      "Unidade de laminaÃ§Ã£o de proteÃ§Ã£o e despalilhador de matriz",
      "LÃ¢minas longitudinais para divisÃ£o de pistas (slitting) em mÃºltiplos rolos"
    ],
    specs: [
      { label: "LARGURA DO SUBSTRATO", value: "350 mm (13.7\")" },
      { label: "VELOCIDADE MÃXIMA", value: "60 m/min" },
      { label: "ACIONAMENTO", value: "Servomotores digitais de alta resposta" }
    ],
    industries: ["Convertedores de RÃ³tulos", "GrÃ¡ficas Comerciais", "IndÃºstria de Bebidas"]
  },
  {
    id: "taurus-pl-series",
    name: "Taurus 35 PL Plus LÃ¡ser CO2",
    subtitle: "Finalizadora de rÃ³tulos com corte a laser CO2, laminaÃ§Ã£o e mesa de vÃ¡cuo",
    category: "cortadoras",
    technology: "Corte a Laser CO2 GalvanomÃ©trico Industrial",
    speed: "AtÃ© 70 m/min",
    resolution: "SubmicrÃ´nica (Ponto laser 250 - 350 Âµm)",
    maxWidth: "35 cm (13.7\")",
    description: "Finalizadora digital industrial de rÃ³tulos e etiquetas com corte a laser CO2 de alta potÃªncia (150W a 350W). Elimina totalmente matrizes e clichÃªs mecÃ¢nicos, permitindo trocas instantÃ¢neas de formato, micropolimento de bordas, gravaÃ§Ã£o e meio-corte a atÃ© 70 m/min.",
    badge: "LASER CO2 70 M/MIN",
    image: "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-plus-laser-co2-principal.webp",
    gallery: [
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-plus-laser-co2-principal.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-plus-laser-co2-modulo-corte.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-cuchillas-rotativas.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-slitting.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-guia-bobina.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-extraccion-merma.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/06_Taurus_35_PL_Plus_Laser_CO2/taurus-35-pl-lector-datamatrix.webp"
    ],
    pdfUrl: "/maquinas/taurus-25-pl-35pl-35pl-plus-brochure-web_compressed 1 página.pdf",
    webUrl: "https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/taurus-cortadoras-laser-para-etiquetas-con-laminado/",
    videoUrl: "/videos/taurus-pl-series.mp4",
    videoTeaserUrl: "/videos/teaser-taurus-pl-series.mp4",
    features: [
      "Fonte de laser CO2 selada de alta frequÃªncia com cabeÃ§ote galvanomÃ©trico",
      "Velocidade de corte contÃ­nuo a laser de atÃ© 70 m/min",
      "Mesa de sucÃ§Ã£o por vÃ¡cuo multizona para perfeito assentamento da fita",
      "Corte de contornos complexos, microperfuraÃ§Ã£o, vinco e meio-corte Ã³ptico",
      "MÃ³dulo de laminaÃ§Ã£o e extraÃ§Ã£o de esqueleto residual incorporados"
    ],
    specs: [
      { label: "FONTE LASER", value: "Laser CO2 RF de 150W a 350W (Sem lÃ¢minas mecÃ¢nicas)" },
      { label: "VELOCIDADE MÃXIMA", value: "AtÃ© 70 m/min" },
      { label: "LARGURA DE TRABALHO", value: "Taurus 25 PL (250mm) / 35 PL Plus (350mm)" },
      { label: "MESA DE VÃCUO", value: "Platen servo-controlado de sucÃ§Ã£o contÃ­nua" },
      { label: "TIPOS DE CORTE", value: "Meio-corte, corte total, perfuraÃ§Ã£o e gravaÃ§Ã£o" }
    ],
    industries: ["Convertedores Industriais", "FarmacÃªutica de Grande Escala", "IndÃºstria Automotiva", "CosmÃ©ticos High-End"]
  },
  {
    id: "gemini-40",
    name: "Gemini 40",
    subtitle: "Finalizadora de corte e acabamento de rÃ³tulos e embalagens por folha solta (Formato MÃ¡x. B3)",
    category: "cortadoras",
    technology: "Corte Digital por Folha com Plotter Graphtec",
    speed: "AtÃ© 12 m/min",
    resolution: "CÃ¢mera CCD Ã“ptica",
    maxWidth: "35 cm x 50 cm (Formato B3)",
    description: "Equipamento compacto de mesa desenvolvido com tecnologia de plotter Graphtec para cortar contornos de rÃ³tulos adesivos, embalagens, cartÃµes e impressos digitais em folhas avulsas. Conta com bandeja de alimentaÃ§Ã£o automÃ¡tica estilo rampa para atÃ© 150 folhas e software Gemini Cutting Manager.",
    badge: "CORTE EM FOLHA (B3)",
    image: "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/07_Gemini_40/gemini-40-cortadora-pliego-principal.webp",
    gallery: [
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/07_Gemini_40/gemini-40-cortadora-pliego-principal.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/07_Gemini_40/gemini-40-perspectiva-operacion.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/07_Gemini_40/gemini-40-real-hd.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/07_Gemini_40/gemini-40-card.webp"
    ],
    pdfUrl: "/maquinas/brochue-cortadora-de-etiquetas-gemini-40-BRASIL.pdf",
    webUrl: "https://katundps.com/katun-dps-home/maquinas-de-corte-y-finalizado-de-etiquetas-digitales/dpr-gemini-40-60-corte-yacabado-de-etiquetas-por-pliego/",
    videoUrl: "/videos/gemini-40.mp4",
    videoTeaserUrl: "/videos/teaser-gemini-40.mp4",
    features: [
      "Plotter Graphtec de precisÃ£o integrado para corte de folhas adesivas e cartÃ£o",
      "Bandeja de alimentaÃ§Ã£o automÃ¡tica em rampa para atÃ© 150 folhas",
      "CÃ¢mera CCD integrada para leitura automÃ¡tica de marcas de registro em segundos",
      "Corte total, meio-corte de etiquetas e vinco para dobras de embalagens",
      "Software intuitivo Gemini Cutting Manager compatÃ­vel com arquivos vetoriais"
    ],
    specs: [
      { label: "FORMATO MÃX. FOLHA", value: "B3 (353 mm x 500 mm / 19.69\" x 13.89\")" },
      { label: "GRAMATURA SUPORTADA", value: "CartÃ£o 200 a 350 g/mÂ² e folhas adesivas desde 170 g/mÂ²" },
      { label: "ALIMENTADOR", value: "AutomÃ¡tico com capacidade para 150 folhas" },
      { label: "TECNOLOGIA PLOTTER", value: "Graphtec industrial de lÃ¢mina orientada" }
    ],
    industries: ["GrÃ¡ficas Digitais Sheetfed", "Design e Prototipagem", "Embalagens Promocionais"]
  },
  {
    id: "lc-350-pm",
    name: "Cortadora de RÃ³tulos por Folha LC 350 PM",
    subtitle: "Cortadora digital por folha com alimentaÃ§Ã£o automÃ¡tica e 2 lÃ¢minas (corte e vinco)",
    category: "cortadoras",
    technology: "Corte Digital por Folha com Dupla LÃ¢mina (Corte + Vinco)",
    speed: "AtÃ© 12 cm/s (1,2 m/s)",
    resolution: "Menor que Â±0.05 mm (CÃ¢mera CCD HD)",
    maxWidth: "35 cm (Largura MÃ¡x. da Folha)",
    description: "Cortadora digital de rÃ³tulos e embalagens por folha solta com alimentaÃ§Ã£o automÃ¡tica contÃ­nua e motor de passo com encoder. Equipada com 1 lÃ¢mina para corte e 1 lÃ¢mina para vinco, cÃ¢mera CCD HD para leitura de marcas de registro e QR code, operando com precisÃ£o nanomÃ©trica em papÃ©is e sintÃ©ticos.",
    badge: "CORTE EM FOLHA (2 LÃ‚MINAS)",
    image: "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/08_Cortadora_LC_350_PM/cortadora-lc-350-pm-principal.webp",
    gallery: [
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/08_Cortadora_LC_350_PM/cortadora-lc-350-pm-principal.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/08_Cortadora_LC_350_PM/cortadora-lc-350-pm-angulo.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/08_Cortadora_LC_350_PM/cortadora-lc-350-pm-lateral.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/08_Cortadora_LC_350_PM/cortadora-lc-350-pm-alimentador.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/08_Cortadora_LC_350_PM/cortadora-lc-350-pm-cabezal-doble-herramienta.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/02_Cortadoras_y_Finalizadoras/08_Cortadora_LC_350_PM/cortadora-lc-350-pm-card.webp"
    ],
    pdfUrl: "/maquinas/cortadora-de-etiquetas-lc-350-pm 1 página.pdf",
    webUrl: "https://katundps.com/katun-dps-home/impresoras-digitales-injekt/lc-350-pm-cortadora-de-etiquetas-por-pliego/",
    videoUrl: "/videos/lc-350-pm.mp4",
    videoTeaserUrl: "/videos/teaser-lc-350-pm.mp4",
    features: [
      "Sistema de dupla ferramenta: 1 lÃ¢mina para corte contorno e 1 lÃ¢mina para vinco de embalagens",
      "AlimentaÃ§Ã£o automÃ¡tica de folhas com rolos de traÃ§Ã£o de longa durabilidade",
      "CÃ¢mera CCD HD para alinhamento e leitura de cÃ³digo QR de troca automÃ¡tica de trabalho",
      "Display touchscreen LCD colorido de 4.3 polegadas com interface intuitiva",
      "Conectividade versÃ¡til via USB, Pen Drive, Wi-Fi e rede Ethernet"
    ],
    specs: [
      { label: "LÃ‚MINAS DE TRABALHO", value: "1 lÃ¢mina para corte e 1 lÃ¢mina para vinco (dupla ferramenta)" },
      { label: "LARGURA MÃX. FOLHA", value: "35 cm (largura mÃ¡xima de corte Ãºtil 32 cm)" },
      { label: "VELOCIDADE MÃXIMA", value: "12 cm/s (1,2 m/s)" },
      { label: "ESPESSURA SUPORTADA", value: "80g a 400g / atÃ© 1 mm de espessura" },
      { label: "PRESSÃƒO DA LÃ‚MINA", value: "RegulÃ¡vel de 50g a 800g" },
      { label: "LEITURA DE REGISTRO", value: "CÃ¢mera HD para marcas em L, circulares ou QR Code" }
    ],
    industries: ["GrÃ¡ficas Digitais", "Embalagens RÃ¡pidas", "RÃ³tulos para CosmÃ©ticos e Alimentos", "Etiquetas por Folha"]
  },

  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  // SEÃ‡ÃƒO 3: CONTADOR DE RÃ“TULOS AUTOMÃTICO
  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  {
    id: "contador-automatico",
    name: "Contador AutomÃ¡tico de RÃ³tulos Rolo a Rolo",
    subtitle: "EstaÃ§Ã£o de contagem e inspeÃ§Ã£o de qualidade rolo a rolo",
    category: "especiales",
    technology: "Sensor UltrassÃ´nico + FotoelÃ©trico de Alta FrequÃªncia",
    speed: "AtÃ© 300 m/min",
    resolution: "100% de PrecisÃ£o na Contagem",
    maxWidth: "35 cm (13.7\")",
    description: "Unidade indispensÃ¡vel para o controle de qualidade final e expediÃ§Ã£o de rÃ³tulos. Conta com precisÃ£o absoluta rÃ³tulos opacos, transparentes (clear-on-clear) e metalizados em altÃ­ssima velocidade, com parada automÃ¡tica prÃ©-programada.",
    badge: "CONTROLE QA",
    image: "/imagenes/CATALOGO_IMAGENES_WEB/03_Especiales_y_Control_Calidad/01_Contador_Automatico_de_Rotulos/contador-automatico-rotulos-principal.webp",
    gallery: [
      "/imagenes/CATALOGO_IMAGENES_WEB/03_Especiales_y_Control_Calidad/01_Contador_Automatico_de_Rotulos/contador-automatico-rotulos-principal.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/03_Especiales_y_Control_Calidad/01_Contador_Automatico_de_Rotulos/contador-rotulos-modelo-clm111.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/03_Especiales_y_Control_Calidad/01_Contador_Automatico_de_Rotulos/contador-rotulos-modelo-csr111.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/03_Especiales_y_Control_Calidad/01_Contador_Automatico_de_Rotulos/contador-rotulos-estacion-bobinado.webp",
      "/imagenes/CATALOGO_IMAGENES_WEB/03_Especiales_y_Control_Calidad/01_Contador_Automatico_de_Rotulos/contador-rotulos-card.webp"
    ],
    pdfUrl: "/maquinas/contador-de-automatico-de-etiquetas-web_1 página.pdf",
    webUrl: "https://katundps.com/katun-dps-home/impresoras-digitales-injekt/contador-de-automatico-de-etiquetas/",
    videoUrl: "/videos/contador-automatico.mp4",
    videoTeaserUrl: "/videos/teaser-contador-automatico.mp4",
    features: [
      "DetecÃ§Ã£o ultrassÃ´nica de lacuna ideal para materiais transparentes sobre liner transparente",
      "Contagem dupla por nÃºmero de etiquetas ou metragem linear percorrida",
      "Sistema de desaceleraÃ§Ã£o suave e parada automÃ¡tica ao atingir a meta estipulada",
      "Rebobinador de alta tensÃ£o para carretÃ©is firmes e prontos para aplicaÃ§Ã£o industrial"
    ],
    specs: [
      { label: "VELOCIDADE MÃXIMA", value: "300 m/min" },
      { label: "SENSORES", value: "Ã“ptico fotoelÃ©trico + UltrassÃ´nico de fenda" },
      { label: "DIÃ‚METRO MÃX. ROLO", value: "400 mm" },
      { label: "LARGURA DA BANDA", value: "AtÃ© 350 mm" }
    ],
    industries: ["Controle de Qualidade", "ExpediÃ§Ã£o Final", "IndÃºstria FarmacÃªutica GXP"]
  }
];

