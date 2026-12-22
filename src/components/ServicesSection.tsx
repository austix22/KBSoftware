import { useEffect, useState, useCallback } from 'react';
import {
  Bot,
  Cloud,
  Code2,
  Database,
  Play,
  Check,
  Workflow,
  FileText,
  MessageSquare,
  Search,
  Lock,
  ArrowRight,
  Smartphone,
  Server,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import type { LanguageCode } from '../i18n/translations';
import { soundEngine } from '../utils/soundEngine';

type SoftwareTab = 'web' | 'api' | 'sdk';

interface ServicesVisualCopy {
  softwareTabs: { id: SoftwareTab; label: string }[];
  webApp: {
    url: string;
    metric1Label: string;
    metric2Label: string;
    metric3Label: string;
    chartTitle: string;
    liveOrder: string;
    completed: string;
  };
  apiCore: {
    steps: [string, string, string];
    responseLabel: string;
  };
  mobileSdk: {
    deviceTitle: string;
    items: [string, string, string];
    syncTitle: string;
    syncDetail: string;
    fpsTitle: string;
    cacheTitle: string;
  };
  aiScenarios: {
    id: string;
    tab: string;
    inputLabel: string;
    inputText: string;
    steps: [string, string, string];
    outputs: [string, string][];
    doneBadge: string;
  }[];
  db: {
    customersTitle: string;
    ordersTitle: string;
    indexLabel: string;
    backupLabel: string;
    paid: string;
  };
  cloud: {
    edgeProtocol: string;
    nodesOnline: string;
    cacheHit: string;
  };
  automationPayloads: [string, string, string, string];
}

const VISUAL_COPY: Record<LanguageCode, ServicesVisualCopy> = {
  en: {
    softwareTabs: [
      { id: 'web', label: 'Web App' },
      { id: 'api', label: 'API Core' },
      { id: 'sdk', label: 'Mobile App' },
    ],
    webApp: {
      url: 'app.client-platform.io/dashboard',
      metric1Label: 'Active users',
      metric2Label: 'Monthly revenue',
      metric3Label: 'Load time',
      chartTitle: 'Live operations activity',
      liveOrder: 'Order #4912 · Enterprise plan',
      completed: 'Paid',
    },
    apiCore: {
      steps: ['Auth check', 'Data validation', 'Saved to DB'],
      responseLabel: 'JSON Response · 9 ms',
    },
    mobileSdk: {
      deviceTitle: 'KoraApp Android',
      items: ['Daily orders', 'Client catalog', 'Live inventory'],
      syncTitle: 'Offline-first sync',
      syncDetail: 'Local storage updated',
      fpsTitle: 'Smooth 120 Hz UI',
      cacheTitle: 'Instant cold start',
    },
    aiScenarios: [
      {
        id: 'invoice',
        tab: 'Documents',
        inputLabel: 'Uploaded PDF',
        inputText: 'Q4_Invoice_842.pdf (3 pages)',
        steps: ['Read PDF', 'Extract fields', 'Save record'],
        outputs: [
          ['Vendor', 'Nordik Supply Co.'],
          ['Total amount', '$12,480.00 USD'],
        ],
        doneBadge: 'Synced to accounting',
      },
      {
        id: 'db',
        tab: 'Data Query',
        inputLabel: 'Team question',
        inputText: '“Which orders over $5k are pending?”',
        steps: ['Search DB', 'Verify totals', 'Build summary'],
        outputs: [
          ['Matched records', '3 pending orders'],
          ['Total value', '$18,950.00 USD'],
        ],
        doneBadge: 'Report ready to send',
      },
      {
        id: 'support',
        tab: 'Support',
        inputLabel: 'Client message',
        inputText: '“Please update delivery address on #419”',
        steps: ['Detect intent', 'Check order', 'Reply client'],
        outputs: [
          ['Category', 'Logistics · Priority'],
          ['Action', 'Address updated'],
        ],
        doneBadge: 'Customer notified',
      },
    ],
    db: {
      customersTitle: 'customers',
      ordersTitle: 'orders',
      indexLabel: 'Index match · 0.8 ms',
      backupLabel: 'Encrypted backup · OK',
      paid: 'Paid',
    },
    cloud: {
      edgeProtocol: 'HTTP/3 · TLS 1.3',
      nodesOnline: 'Auto-scaled nodes',
      cacheHit: '99.2% edge cache',
    },
    automationPayloads: [
      'event: "new_inquiry" · web',
      'priority: "high" · budget_ok',
      'INSERT leads -> id #4821',
      'Email + CRM updated · 0.4s',
    ],
  },
  es: {
    softwareTabs: [
      { id: 'web', label: 'Web App' },
      { id: 'api', label: 'API Core' },
      { id: 'sdk', label: 'App Móvil' },
    ],
    webApp: {
      url: 'app.tu-plataforma.io/panel',
      metric1Label: 'Usuarios activos',
      metric2Label: 'Ingresos mes',
      metric3Label: 'Velocidad',
      chartTitle: 'Actividad operativa en vivo',
      liveOrder: 'Pedido #4912 · Plan Empresa',
      completed: 'Pagado',
    },
    apiCore: {
      steps: ['Seguridad', 'Validación', 'Guardado BD'],
      responseLabel: 'Respuesta JSON · 9 ms',
    },
    mobileSdk: {
      deviceTitle: 'KoraApp Android',
      items: ['Pedidos del día', 'Catálogo clientes', 'Inventario vivo'],
      syncTitle: 'Funciona sin internet',
      syncDetail: 'Datos locales al día',
      fpsTitle: 'Fluidez nativa 120 Hz',
      cacheTitle: 'Arranque instantáneo',
    },
    aiScenarios: [
      {
        id: 'invoice',
        tab: 'Documentos',
        inputLabel: 'PDF recibido',
        inputText: 'Factura_Q4_842.pdf (3 págs.)',
        steps: ['Leer PDF', 'Extraer datos', 'Guardar'],
        outputs: [
          ['Proveedor', 'Nordik Supply Co.'],
          ['Monto total', '$12,480.00 USD'],
        ],
        doneBadge: 'Guardado en contabilidad',
      },
      {
        id: 'db',
        tab: 'Consultas',
        inputLabel: 'Pregunta del equipo',
        inputText: '“¿Qué pedidos mayores a $5k siguen pendientes?”',
        steps: ['Consultar BD', 'Cruzar montos', 'Resumir'],
        outputs: [
          ['Resultados', '3 pedidos pendientes'],
          ['Valor total', '$18,950.00 USD'],
        ],
        doneBadge: 'Resumen listo para enviar',
      },
      {
        id: 'support',
        tab: 'Soporte',
        inputLabel: 'Mensaje de cliente',
        inputText: '“Necesito cambiar la dirección del pedido #419”',
        steps: ['Entender caso', 'Validar orden', 'Responder'],
        outputs: [
          ['Categoría', 'Logística · Urgente'],
          ['Acción', 'Dirección actualizada'],
        ],
        doneBadge: 'Cliente notificado',
      },
    ],
    db: {
      customersTitle: 'clientes',
      ordersTitle: 'pedidos',
      indexLabel: 'Índice activo · 0.8 ms',
      backupLabel: 'Respaldo cifrado · OK',
      paid: 'Pagado',
    },
    cloud: {
      edgeProtocol: 'HTTP/3 · TLS 1.3',
      nodesOnline: 'Servidores escalables',
      cacheHit: '99.2% caché global',
    },
    automationPayloads: [
      'evento: "nuevo_cliente" · web',
      'prioridad: "alta" · clasificado',
      'INSERT clientes -> id #4821',
      'Correo + CRM actualizado · 0.4s',
    ],
  },
  fr: {
    softwareTabs: [
      { id: 'web', label: 'App Web' },
      { id: 'api', label: 'API Core' },
      { id: 'sdk', label: 'App Mobile' },
    ],
    webApp: {
      url: 'app.plateforme-client.io/board',
      metric1Label: 'Utilisateurs',
      metric2Label: 'Revenus / mois',
      metric3Label: 'Vitesse',
      chartTitle: 'Activité opérationnelle en direct',
      liveOrder: 'Commande #4912 · Offre Pro',
      completed: 'Payé',
    },
    apiCore: {
      steps: ['Auth TLS', 'Validation', 'Enregistrement'],
      responseLabel: 'Réponse JSON · 9 ms',
    },
    mobileSdk: {
      deviceTitle: 'KoraApp Android',
      items: ['Commandes du jour', 'Catalogue client', 'Stock en direct'],
      syncTitle: 'Mode hors-ligne',
      syncDetail: 'Cache local synchronisé',
      fpsTitle: 'Interface 120 Hz',
      cacheTitle: 'Démarrage instantané',
    },
    aiScenarios: [
      {
        id: 'invoice',
        tab: 'Documents',
        inputLabel: 'PDF reçu',
        inputText: 'Facture_T4_842.pdf (3 pages)',
        steps: ['Lire PDF', 'Extraire', 'Enregistrer'],
        outputs: [
          ['Fournisseur', 'Nordik Supply Co.'],
          ['Montant total', '12 480,00 €'],
        ],
        doneBadge: 'Synchronisé en comptabilité',
      },
      {
        id: 'db',
        tab: 'Base SQL',
        inputLabel: 'Question équipe',
        inputText: '« Commandes > 5k€ en attente ? »',
        steps: ['Requête BD', 'Vérifier', 'Résumer'],
        outputs: [
          ['Résultats', '3 commandes en cours'],
          ['Valeur totale', '18 950,00 €'],
        ],
        doneBadge: 'Rapport prêt à l’envoi',
      },
      {
        id: 'support',
        tab: 'Support',
        inputLabel: 'Message client',
        inputText: '« Changer l’adresse de la commande #419 »',
        steps: ['Analyser', 'Vérifier', 'Répondre'],
        outputs: [
          ['Catégorie', 'Logistique · Prioritaire'],
          ['Action', 'Adresse mise à jour'],
        ],
        doneBadge: 'Client notifié',
      },
    ],
    db: {
      customersTitle: 'clients',
      ordersTitle: 'commandes',
      indexLabel: 'Index B-Tree · 0.8 ms',
      backupLabel: 'Sauvegarde chiffrée · OK',
      paid: 'Payé',
    },
    cloud: {
      edgeProtocol: 'HTTP/3 · TLS 1.3',
      nodesOnline: 'Nœuds auto-scalables',
      cacheHit: '99.2% cache edge',
    },
    automationPayloads: [
      'event: "nouveau_lead" · web',
      'priorite: "haute" · qualifie',
      'INSERT leads -> id #4821',
      'Email + CRM mis à jour · 0.4s',
    ],
  },
  pt: {
    softwareTabs: [
      { id: 'web', label: 'Web App' },
      { id: 'api', label: 'API Core' },
      { id: 'sdk', label: 'App Móvel' },
    ],
    webApp: {
      url: 'app.plataforma-cliente.io/painel',
      metric1Label: 'Usuários ativos',
      metric2Label: 'Receita mensal',
      metric3Label: 'Velocidade',
      chartTitle: 'Atividade operacional ao vivo',
      liveOrder: 'Pedido #4912 · Plano Empresa',
      completed: 'Pago',
    },
    apiCore: {
      steps: ['Segurança', 'Validação', 'Salvo no BD'],
      responseLabel: 'Resposta JSON · 9 ms',
    },
    mobileSdk: {
      deviceTitle: 'KoraApp Android',
      items: ['Pedidos do dia', 'Catálogo clientes', 'Estoque ao vivo'],
      syncTitle: 'Funciona offline',
      syncDetail: 'Dados locais sincronizados',
      fpsTitle: 'Interface fluida 120 Hz',
      cacheTitle: 'Abertura instantânea',
    },
    aiScenarios: [
      {
        id: 'invoice',
        tab: 'Documentos',
        inputLabel: 'PDF enviado',
        inputText: 'Fatura_Q4_842.pdf (3 págs.)',
        steps: ['Ler PDF', 'Extrair dados', 'Salvar'],
        outputs: [
          ['Fornecedor', 'Nordik Supply Co.'],
          ['Valor total', '$12,480.00 USD'],
        ],
        doneBadge: 'Sincronizado no financeiro',
      },
      {
        id: 'db',
        tab: 'Consultas',
        inputLabel: 'Pergunta da equipe',
        inputText: '“Quais pedidos acima de $5k estão pendentes?”',
        steps: ['Consultar BD', 'Validar totais', 'Resumir'],
        outputs: [
          ['Resultados', '3 pedidos pendentes'],
          ['Valor total', '$18,950.00 USD'],
        ],
        doneBadge: 'Relatório pronto',
      },
      {
        id: 'support',
        tab: 'Suporte',
        inputLabel: 'Mensagem do cliente',
        inputText: '“Preciso alterar o endereço do pedido #419”',
        steps: ['Classificar', 'Checar pedido', 'Responder'],
        outputs: [
          ['Categoria', 'Logística · Urgente'],
          ['Ação', 'Endereço atualizado'],
        ],
        doneBadge: 'Cliente avisado',
      },
    ],
    db: {
      customersTitle: 'clientes',
      ordersTitle: 'pedidos',
      indexLabel: 'Índice rápido · 0.8 ms',
      backupLabel: 'Backup criptografado · OK',
      paid: 'Pago',
    },
    cloud: {
      edgeProtocol: 'HTTP/3 · TLS 1.3',
      nodesOnline: 'Servidores escaláveis',
      cacheHit: '99.2% cache edge',
    },
    automationPayloads: [
      'evento: "novo_lead" · web',
      'prioridade: "alta" · validado',
      'INSERT leads -> id #4821',
      'E-mail + CRM sincronizado · 0.4s',
    ],
  },
  ja: {
    softwareTabs: [
      { id: 'web', label: 'Webアプリ' },
      { id: 'api', label: 'APIコア' },
      { id: 'sdk', label: 'モバイル' },
    ],
    webApp: {
      url: 'app.client-platform.io/dashboard',
      metric1Label: 'アクティブ',
      metric2Label: '月間売上',
      metric3Label: '応答速度',
      chartTitle: 'リアルタイム稼働状況',
      liveOrder: '注文 #4912 · 法人プラン',
      completed: '決済済',
    },
    apiCore: {
      steps: ['認証確認', 'データ検証', 'DB保存'],
      responseLabel: 'JSONレスポンス · 9 ms',
    },
    mobileSdk: {
      deviceTitle: 'KoraApp Android',
      items: ['本日の注文', '顧客カタログ', 'リアルタイム在庫'],
      syncTitle: 'オフライン対応',
      syncDetail: 'ローカルDB同期済',
      fpsTitle: '120Hz ネイティブUI',
      cacheTitle: '高速コールドスタート',
    },
    aiScenarios: [
      {
        id: 'invoice',
        tab: '書類解析',
        inputLabel: 'PDFアップロード',
        inputText: 'Q4_請求書_842.pdf (3ページ)',
        steps: ['PDF読取', '項目抽出', '会計連携'],
        outputs: [
          ['取引先', 'Nordik Supply Co.'],
          ['合計金額', '¥1,872,000'],
        ],
        doneBadge: '会計システムへ登録済',
      },
      {
        id: 'db',
        tab: 'DB検索',
        inputLabel: '社内からの質問',
        inputText: '「50万円以上の未処理注文は？」',
        steps: ['DB照会', '集計確認', '要約作成'],
        outputs: [
          ['該当件数', '未処理 3件'],
          ['合計額', '¥2,840,000'],
        ],
        doneBadge: 'レポート作成完了',
      },
      {
        id: 'support',
        tab: '顧客対応',
        inputLabel: '問い合わせ受信',
        inputText: '「注文 #419 の配送先を変更したい」',
        steps: ['意図判定', '注文確認', '返信作成'],
        outputs: [
          ['分類', '配送変更 · 優先'],
          ['処理', '配送先を更新完了'],
        ],
        doneBadge: '顧客へ通知送信済',
      },
    ],
    db: {
      customersTitle: 'customers',
      ordersTitle: 'orders',
      indexLabel: 'インデックスヒット · 0.8 ms',
      backupLabel: '暗号化バックアップ · 正常',
      paid: '済',
    },
    cloud: {
      edgeProtocol: 'HTTP/3 · TLS 1.3',
      nodesOnline: '自動スケール稼働中',
      cacheHit: '99.2% エッジキャッシュ',
    },
    automationPayloads: [
      'event: "new_inquiry" · web',
      'priority: "high" · AI判定済',
      'INSERT leads -> id #4821',
      'メール・CRM同期完了 · 0.4s',
    ],
  },
};

const CHART_BARS = [
  { day: 'M', h: 42, val: '$5.2k' },
  { day: 'T', h: 58, val: '$7.1k' },
  { day: 'W', h: 52, val: '$6.4k' },
  { day: 'T', h: 74, val: '$9.3k' },
  { day: 'F', h: 88, val: '$11.4k' },
  { day: 'S', h: 66, val: '$8.2k' },
  { day: 'S', h: 94, val: '$12.8k' },
];

const DB_ROWS = [
  { id: '#104', customer: 'Elena M.', orderId: 'ORD-891', amount: '$1,240' },
  { id: '#105', customer: 'Marco R.', orderId: 'ORD-892', amount: '$890' },
  { id: '#106', customer: 'Sofia K.', orderId: 'ORD-893', amount: '$2,150' },
];

const DB_QUERIES = [
  "SELECT id, amount FROM orders WHERE customer_id = '#104'",
  "SELECT id, amount FROM orders WHERE customer_id = '#105'",
  "SELECT id, amount FROM orders WHERE customer_id = '#106'",
];

// Clean dot-matrix world continent coordinates (viewBox 0 0 360 120)
const WORLD_MAP_DOTS: [number, number][] = [
  // North America
  [44, 24], [54, 22], [64, 22], [74, 24], [84, 26], [94, 28],
  [52, 32], [62, 32], [72, 32], [82, 34], [92, 36], [102, 34],
  [58, 42], [68, 42], [78, 42], [88, 44], [96, 44],
  [66, 52], [76, 52], [84, 54],
  [78, 62], [86, 62],
  // South America (LATAM)
  [98, 70], [108, 70], [116, 72],
  [96, 80], [106, 80], [116, 80], [124, 82],
  [102, 90], [112, 90], [120, 90],
  [104, 100], [112, 100],
  [106, 108],
  // Europe
  [174, 24], [184, 22], [194, 22], [204, 24], [214, 26],
  [170, 34], [180, 34], [190, 34], [200, 34], [210, 34], [220, 34],
  [172, 44], [182, 44], [192, 44], [202, 44], [212, 44],
  // Africa
  [174, 56], [184, 56], [194, 56], [204, 56], [214, 58],
  [176, 66], [186, 66], [196, 66], [206, 68], [216, 68],
  [186, 76], [196, 76], [206, 78],
  [190, 86], [200, 86],
  [194, 96],
  // Asia & Oceania
  [230, 26], [242, 26], [254, 26], [266, 28], [278, 28], [290, 30], [302, 32],
  [234, 36], [246, 36], [258, 36], [270, 38], [282, 38], [294, 40], [306, 42],
  [240, 46], [252, 46], [264, 48], [276, 48], [288, 50], [300, 52],
  [254, 58], [266, 58], [278, 60], [290, 62],
  [292, 84], [302, 84], [312, 86], [304, 94], [314, 94],
];

const CLOUD_NODES: Record<
  string,
  { x: number; y: number; hub: string; containers: [number, number, number, number] }
> = {
  latam: { x: 112, y: 82, hub: 'GRU · Edge', containers: [72, 64, 58, 68] },
  us: { x: 84, y: 40, hub: 'IAD · Origin', containers: [88, 82, 76, 84] },
  eu: { x: 194, y: 34, hub: 'FRA · Replica', containers: [64, 70, 62, 66] },
};

export function ServicesSection() {
  const { lang, t } = useLanguage();
  const v = VISUAL_COPY[lang];

  // Card 1: Software preview state
  const [softwareTarget, setSoftwareTarget] = useState<SoftwareTab>('web');
  const [chartActiveIdx, setChartActiveIdx] = useState<number>(6);
  const [apiPhase, setApiPhase] = useState<number>(0);
  const [mobileItemIdx, setMobileItemIdx] = useState<number>(0);

  // Card 2: AI assistant scenario state
  const [aiScenarioIdx, setAiScenarioIdx] = useState<number>(0);
  const [aiStep, setAiStep] = useState<number>(0);
  const [aiManualLock, setAiManualLock] = useState<boolean>(false);

  // Card 3: Database live query row state
  const [dbRowIdx, setDbRowIdx] = useState<number>(0);

  // Card 4: Cloud region state
  const [activeRegion, setActiveRegion] = useState<string>('latam');

  // Card 5: Automation workflow state
  const [simStep, setSimStep] = useState<number>(-1);
  const [simRunning, setSimRunning] = useState<boolean>(false);

  const automationNodes = t.services.automation.nodes;
  const cloudRegions = t.services.cloud.regions;
  const currentAiScenario = v.aiScenarios[aiScenarioIdx] ?? v.aiScenarios[0];
  const currentCloudNode = CLOUD_NODES[activeRegion] ?? CLOUD_NODES.latam;

  // Card 1 gentle internal motion depending on active tab
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (softwareTarget === 'web') {
        setChartActiveIdx((prev) => (prev + 1) % CHART_BARS.length);
      } else if (softwareTarget === 'api') {
        setApiPhase((prev) => (prev + 1) % 3);
      } else {
        setMobileItemIdx((prev) => (prev + 1) % 3);
      }
    }, 1750);
    return () => window.clearInterval(timer);
  }, [softwareTarget]);

  // Card 2 AI sequential step progression (0 -> 1 -> 2 -> 3 done)
  useEffect(() => {
    setAiStep(0);
    const t1 = window.setTimeout(() => setAiStep(1), 650);
    const t2 = window.setTimeout(() => setAiStep(2), 1400);
    const t3 = window.setTimeout(() => setAiStep(3), 2150);

    let nextTimer: number | undefined;
    if (!aiManualLock) {
      nextTimer = window.setTimeout(() => {
        setAiScenarioIdx((prev) => (prev + 1) % 3);
      }, 4600);
    }

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      if (nextTimer) window.clearTimeout(nextTimer);
    };
  }, [aiScenarioIdx, aiManualLock]);

  // Card 3 Database live query highlight cycle
  useEffect(() => {
    const dbTimer = window.setInterval(() => {
      setDbRowIdx((prev) => (prev + 1) % DB_ROWS.length);
    }, 2200);
    return () => window.clearInterval(dbTimer);
  }, []);

  // Card 5 Automation run handler
  const runAutomationDemo = useCallback(() => {
    if (simRunning) return;
    soundEngine.playClick();
    setSimRunning(true);
    setSimStep(0);

    automationNodes.forEach((_, idx) => {
      window.setTimeout(() => {
        setSimStep(idx);
        if (idx > 0) {
          soundEngine.playStepCheck();
        }
      }, idx * 540);
    });

    window.setTimeout(() => {
      setSimStep(automationNodes.length);
      soundEngine.playBuildSuccess();
      setSimRunning(false);
    }, automationNodes.length * 540 + 280);
  }, [simRunning, automationNodes]);

  const progressPercent =
    simStep < 0
      ? 0
      : simStep >= automationNodes.length
        ? 100
        : Math.round(((simStep + 0.5) / automationNodes.length) * 100);

  return (
    <section id="servicios" className="border-b border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#10B981]">{t.services.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl">
            {t.services.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
            {t.services.description}
          </p>
        </div>

        {/* Asymmetric Bento Grid — Real, Meaningful Interactive Simulations */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* =====================================================================
              CARD 1: Custom Software & Application Development (7 cols)
              Interactive Product Preview: Web Dashboard / API Inspector / Mobile App
             ===================================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => soundEngine.playHover()}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#161C1A] p-7 transition-colors duration-200 hover:border-[#10B981]/35 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10B981]/14 text-[#10B981]">
                  <Code2 className="h-5 w-5" />
                </span>

                {/* Interactive Deliverable Switcher */}
                <div className="flex items-center gap-1 rounded-lg bg-[#0D1110] p-1">
                  {v.softwareTabs.map((tab) => {
                    const active = softwareTarget === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playTab();
                          setSoftwareTarget(tab.id);
                        }}
                        className={`rounded-md px-3 py-1 font-mono-code text-[11px] font-medium whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-[#10B981] font-semibold text-[#0D1110]'
                            : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold text-[#F3F4F6]">
                {t.services.software.title}
              </h3>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
                {t.services.software.description}
              </p>
            </div>

            {/* Live Software Preview Stage — fills card cleanly with real product UI */}
            <div className="mt-6 overflow-hidden rounded-xl border border-white/[0.07] bg-[#0D1110]">
              <AnimatePresence mode="wait">
                {softwareTarget === 'web' && (
                  <motion.div
                    key="web"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col"
                  >
                    {/* Browser Chrome */}
                    <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#111614] px-3.5 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                      </div>
                      <div className="flex items-center gap-1.5 rounded bg-[#0D1110] px-2.5 py-0.5 font-mono-code text-[10px] text-[#9CA3AF]">
                        <Lock className="h-2.5 w-2.5 text-[#10B981]" />
                        <span className="truncate">{v.webApp.url}</span>
                      </div>
                      <span className="font-mono-code text-[10px] text-[#10B981]">HTTPS</span>
                    </div>

                    {/* Live Mini Web Dashboard */}
                    <div className="p-4">
                      {/* 3 KPI Strip */}
                      <div className="grid grid-cols-3 gap-2.5">
                        <div className="rounded-lg bg-[#141A18] px-3 py-2">
                          <p className="text-[10px] text-[#9CA3AF]">{v.webApp.metric1Label}</p>
                          <p className="mt-0.5 font-mono-code text-sm font-semibold text-[#F3F4F6]">
                            12,840
                          </p>
                        </div>
                        <div className="rounded-lg bg-[#141A18] px-3 py-2">
                          <p className="text-[10px] text-[#9CA3AF]">{v.webApp.metric2Label}</p>
                          <p className="mt-0.5 font-mono-code text-sm font-semibold text-[#A7F3D0]">
                            $48,920
                          </p>
                        </div>
                        <div className="rounded-lg bg-[#141A18] px-3 py-2">
                          <p className="text-[10px] text-[#9CA3AF]">{v.webApp.metric3Label}</p>
                          <p className="mt-0.5 font-mono-code text-sm font-semibold text-[#10B981]">
                            14 ms
                          </p>
                        </div>
                      </div>

                      {/* Interactive Live Bar Chart */}
                      <div className="mt-3 rounded-lg bg-[#121715] p-3">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[#9CA3AF]">{v.webApp.chartTitle}</span>
                          <span className="font-mono-code font-medium text-[#A7F3D0]">
                            {CHART_BARS[chartActiveIdx].val}
                          </span>
                        </div>
                        <div className="mt-3 flex h-[68px] items-end gap-2">
                          {CHART_BARS.map((bar, idx) => {
                            const active = idx === chartActiveIdx;
                            return (
                              <button
                                key={`${bar.day}-${idx}`}
                                type="button"
                                onClick={() => {
                                  soundEngine.playClick();
                                  setChartActiveIdx(idx);
                                }}
                                aria-label={`${bar.day} ${bar.val}`}
                                className="group/bar flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                              >
                                <motion.div
                                  initial={{ scaleY: 0.2 }}
                                  animate={{ scaleY: 1 }}
                                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                                  style={{ height: `${bar.h}%`, transformOrigin: 'bottom' }}
                                  className={`w-full rounded-t transition-colors duration-200 ${
                                    active
                                      ? 'bg-[#10B981]'
                                      : 'bg-white/[0.11] group-hover/bar:bg-[#10B981]/50'
                                  }`}
                                />
                                <span
                                  className={`font-mono-code text-[9px] ${
                                    active ? 'font-semibold text-[#A7F3D0]' : 'text-[#9CA3AF]/60'
                                  }`}
                                >
                                  {bar.day}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Live Transaction Strip */}
                      <div className="mt-3 flex items-center justify-between rounded-lg border border-white/[0.05] bg-[#141A18] px-3 py-2 text-xs">
                        <span className="truncate text-[#F3F4F6]">{v.webApp.liveOrder}</span>
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono-code text-[11px] font-medium text-[#10B981]">
                          <Check className="h-3.5 w-3.5" />
                          {v.webApp.completed}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {softwareTarget === 'api' && (
                  <motion.div
                    key="api"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="p-4"
                  >
                    {/* Request Bar */}
                    <div className="flex items-center justify-between gap-2 rounded-lg bg-[#141A18] px-3 py-2 font-mono-code text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-semibold text-[#10B981]">POST</span>
                        <span className="truncate text-[#F3F4F6]">/v1/orders/checkout</span>
                      </div>
                      <span className="shrink-0 text-[11px] text-[#A7F3D0]">200 OK</span>
                    </div>

                    {/* 3-Step Request Pipeline */}
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {v.apiCore.steps.map((stepLabel, idx) => {
                        const lit = idx <= apiPhase;
                        return (
                          <div
                            key={stepLabel}
                            className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-[11px] transition-colors duration-200 ${
                              lit
                                ? 'border-[#10B981]/45 bg-[#13221C] text-[#F3F4F6]'
                                : 'border-white/[0.06] bg-[#121715] text-[#9CA3AF]'
                            }`}
                          >
                            <span className="truncate">{stepLabel}</span>
                            <Check
                              className={`h-3.5 w-3.5 shrink-0 ${
                                lit ? 'text-[#10B981]' : 'text-white/15'
                              }`}
                            />
                          </div>
                        );
                      })}
                    </div>

                    {/* Structured JSON Output */}
                    <div className="mt-3 rounded-lg bg-[#111614] p-3 font-mono-code text-[11px] leading-relaxed">
                      <div className="mb-1.5 flex items-center justify-between border-b border-white/[0.06] pb-1.5 text-[10px] text-[#9CA3AF]">
                        <span>{v.apiCore.responseLabel}</span>
                        <span className="text-[#10B981]">TLS 1.3</span>
                      </div>
                      <p className="text-[#9CA3AF]">{'{'}</p>
                      <p className="pl-3">
                        <span className="text-[#A7F3D0]">"order_id"</span>
                        <span className="text-[#9CA3AF]">: </span>
                        <span className="text-[#F3F4F6]">"ord_9421"</span>
                        <span className="text-[#9CA3AF]">,</span>
                      </p>
                      <p className="pl-3">
                        <span className="text-[#A7F3D0]">"status"</span>
                        <span className="text-[#9CA3AF]">: </span>
                        <span className="text-[#10B981]">"confirmed"</span>
                        <span className="text-[#9CA3AF]">,</span>
                      </p>
                      <p className="pl-3">
                        <span className="text-[#A7F3D0]">"receipt_sent"</span>
                        <span className="text-[#9CA3AF]">: </span>
                        <span className="text-[#34D399]">true</span>
                      </p>
                      <p className="text-[#9CA3AF]">{'}'}</p>
                    </div>
                  </motion.div>
                )}

                {softwareTarget === 'sdk' && (
                  <motion.div
                    key="sdk"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="grid grid-cols-1 items-center gap-4 p-4 sm:grid-cols-12"
                  >
                    {/* Mini Android Device Frame */}
                    <div className="rounded-xl border border-white/[0.1] bg-[#121816] p-3 sm:col-span-6">
                      <div className="flex items-center justify-between text-[10px] text-[#9CA3AF]">
                        <span className="inline-flex items-center gap-1 font-medium text-[#F3F4F6]">
                          <Smartphone className="h-3 w-3 text-[#10B981]" />
                          {v.mobileSdk.deviceTitle}
                        </span>
                        <span className="font-mono-code">9:41</span>
                      </div>
                      <div className="mt-2.5 space-y-1.5">
                        {v.mobileSdk.items.map((item, idx) => {
                          const active = idx === mobileItemIdx;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => {
                                soundEngine.playClick();
                                setMobileItemIdx(idx);
                              }}
                              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                                active
                                  ? 'bg-[#10B981]/18 text-[#F3F4F6]'
                                  : 'bg-[#0D1110] text-[#9CA3AF] hover:text-[#F3F4F6]'
                              }`}
                            >
                              <span className="truncate font-medium">{item}</span>
                              <ArrowRight
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  active ? 'text-[#10B981]' : 'text-white/20'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Native Capabilities Column */}
                    <div className="space-y-2.5 sm:col-span-6">
                      <div className="rounded-lg bg-[#141A18] p-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-[#F3F4F6]">
                            {v.mobileSdk.syncTitle}
                          </span>
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                        </div>
                        <p className="mt-1 text-[11px] text-[#9CA3AF]">
                          {v.mobileSdk.syncDetail}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded-lg bg-[#141A18] p-2.5">
                          <p className="font-mono-code text-xs font-semibold text-[#A7F3D0]">
                            120 FPS
                          </p>
                          <p className="mt-0.5 text-[10px] text-[#9CA3AF]">
                            {v.mobileSdk.fpsTitle}
                          </p>
                        </div>
                        <div className="rounded-lg bg-[#141A18] p-2.5">
                          <p className="font-mono-code text-xs font-semibold text-[#10B981]">
                            Kotlin
                          </p>
                          <p className="mt-0.5 text-[10px] text-[#9CA3AF]">
                            {v.mobileSdk.cacheTitle}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.article>

          {/* =====================================================================
              CARD 2: Artificial Intelligence Integration (5 cols)
              Real-World AI Assistant: Documents / Data Query / Support Triage
             ===================================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => soundEngine.playHover()}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#161C1A] p-7 transition-colors duration-200 hover:border-[#10B981]/35 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10B981]/14 text-[#10B981]">
                  <Bot className="h-5 w-5" />
                </span>
                <span className="font-mono-code text-xs text-[#A7F3D0]/85">
                  LLMs · Agents · RAG
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold text-[#F3F4F6]">
                {t.services.ai.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                {t.services.ai.description}
              </p>
            </div>

            {/* Real Business AI Workflow Simulator */}
            <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#0D1110] p-4">
              {/* Scenario Tabs */}
              <div className="flex items-center gap-1 rounded-lg bg-[#141A18] p-1">
                {v.aiScenarios.map((scenario, idx) => {
                  const active = idx === aiScenarioIdx;
                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playTab();
                        setAiManualLock(true);
                        setAiScenarioIdx(idx);
                      }}
                      className={`flex-1 rounded-md px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#10B981] font-semibold text-[#0D1110]'
                          : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                      }`}
                    >
                      {scenario.tab}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentAiScenario.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3.5 space-y-3"
                >
                  {/* Step 1: Incoming Real Business Input */}
                  <div className="rounded-lg bg-[#141A18] px-3 py-2.5">
                    <div className="flex items-center gap-2 text-[10px] text-[#9CA3AF]">
                      {currentAiScenario.id === 'invoice' && (
                        <FileText className="h-3.5 w-3.5 text-[#A7F3D0]" />
                      )}
                      {currentAiScenario.id === 'db' && (
                        <Search className="h-3.5 w-3.5 text-[#A7F3D0]" />
                      )}
                      {currentAiScenario.id === 'support' && (
                        <MessageSquare className="h-3.5 w-3.5 text-[#A7F3D0]" />
                      )}
                      <span>{currentAiScenario.inputLabel}</span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#F3F4F6]">
                      {currentAiScenario.inputText}
                    </p>
                  </div>

                  {/* Step 2: Live AI Processing Steps + Smooth Progress Bar */}
                  <div>
                    <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                      {currentAiScenario.steps.map((label, idx) => {
                        const done = aiStep > idx;
                        const working = aiStep === idx;
                        return (
                          <div
                            key={label}
                            className={`flex items-center gap-1 rounded-md px-2 py-1.5 transition-colors ${
                              done
                                ? 'bg-[#10B981]/14 text-[#A7F3D0]'
                                : working
                                  ? 'bg-[#161C1A] text-[#F3F4F6]'
                                  : 'bg-[#121715] text-[#9CA3AF]/60'
                            }`}
                          >
                            {done ? (
                              <Check className="h-3 w-3 shrink-0 text-[#10B981]" />
                            ) : (
                              <Sparkles
                                className={`h-3 w-3 shrink-0 ${
                                  working ? 'text-[#10B981]' : 'text-white/15'
                                }`}
                              />
                            )}
                            <span className="truncate">{label}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        animate={{
                          width:
                            aiStep === 0
                              ? '24%'
                              : aiStep === 1
                                ? '58%'
                                : aiStep === 2
                                  ? '85%'
                                  : '100%',
                        }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-[#10B981]"
                      />
                    </div>
                  </div>

                  {/* Step 3: Clean Structured Output */}
                  <div
                    className={`rounded-lg border p-3 transition-all duration-300 ${
                      aiStep >= 2
                        ? 'border-[#10B981]/35 bg-[#12201B]'
                        : 'border-white/[0.05] bg-[#121715] opacity-50'
                    }`}
                  >
                    <div className="space-y-1.5">
                      {currentAiScenario.outputs.map(([k, val]) => (
                        <div
                          key={k}
                          className="flex items-center justify-between gap-3 text-xs"
                        >
                          <span className="text-[#9CA3AF]">{k}</span>
                          <span className="font-mono-code font-medium text-[#F3F4F6]">
                            {val}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-2.5 flex items-center justify-between border-t border-white/[0.06] pt-2 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#10B981]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {currentAiScenario.doneBadge}
                      </span>
                      <span className="font-mono-code text-[10px] text-[#A7F3D0]">
                        {aiStep >= 3 ? '0.3s' : '...'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.article>

          {/* =====================================================================
              CARD 3: Databases & Data Engineering (5 cols)
              Live Relational Tables & Indexed SQL Query Match
             ===================================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => soundEngine.playHover()}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#161C1A] p-7 transition-colors duration-200 hover:border-[#10B981]/35 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A7F3D0]/12 text-[#A7F3D0]">
                  <Database className="h-5 w-5" />
                </span>
                <span className="font-mono-code text-xs text-[#A7F3D0]/85">
                  PostgreSQL · SQL · NoSQL
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold text-[#F3F4F6]">
                {t.services.database.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                {t.services.database.description}
              </p>
            </div>

            {/* Live Relational Table & Query Lookup */}
            <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#0D1110] p-4">
              {/* Active SQL Query Bar */}
              <div className="rounded-lg bg-[#141A18] px-3 py-2 font-mono-code text-[10.5px] text-[#A7F3D0]">
                <span className="truncate block">{DB_QUERIES[dbRowIdx]}</span>
              </div>

              {/* Linked Tables Side-by-Side */}
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {/* Table 1: Customers */}
                <div className="rounded-lg bg-[#121715] p-2.5">
                  <p className="border-b border-white/[0.06] pb-1.5 font-mono-code text-[10px] font-semibold text-[#9CA3AF]">
                    {v.db.customersTitle}
                  </p>
                  <div className="mt-1.5 space-y-1">
                    {DB_ROWS.map((row, idx) => {
                      const matched = idx === dbRowIdx;
                      return (
                        <button
                          key={row.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setDbRowIdx(idx);
                          }}
                          className={`flex w-full items-center justify-between rounded px-2 py-1 text-left font-mono-code text-[10.5px] transition-colors ${
                            matched
                              ? 'bg-[#10B981]/18 text-[#F3F4F6]'
                              : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                          }`}
                        >
                          <span className={matched ? 'text-[#10B981]' : ''}>{row.id}</span>
                          <span className="truncate pl-1.5">{row.customer}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Table 2: Orders */}
                <div className="rounded-lg bg-[#121715] p-2.5">
                  <p className="border-b border-white/[0.06] pb-1.5 font-mono-code text-[10px] font-semibold text-[#9CA3AF]">
                    {v.db.ordersTitle}
                  </p>
                  <div className="mt-1.5 space-y-1">
                    {DB_ROWS.map((row, idx) => {
                      const matched = idx === dbRowIdx;
                      return (
                        <button
                          key={row.orderId}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setDbRowIdx(idx);
                          }}
                          className={`flex w-full items-center justify-between rounded px-2 py-1 text-left font-mono-code text-[10.5px] transition-colors ${
                            matched
                              ? 'bg-[#10B981]/18 text-[#F3F4F6]'
                              : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                          }`}
                        >
                          <span className={matched ? 'text-[#A7F3D0]' : ''}>{row.amount}</span>
                          <span className={matched ? 'text-[#10B981]' : 'text-[#9CA3AF]/60'}>
                            {v.db.paid}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Footer Telemetry Line */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5 font-mono-code text-[10.5px]">
                <span className="text-[#10B981]">{v.db.indexLabel}</span>
                <span className="text-[#9CA3AF]">{v.db.backupLabel}</span>
              </div>
            </div>
          </motion.article>

          {/* =====================================================================
              CARD 4: Cloud Infrastructure, Servers & Websites (7 cols)
              Dot-Matrix World Edge Map + Animated Routing Packets & Server Load
             ===================================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => soundEngine.playHover()}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#161C1A] p-7 transition-colors duration-200 hover:border-[#10B981]/35 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A7F3D0]/12 text-[#A7F3D0]">
                  <Cloud className="h-5 w-5" />
                </span>
                <span className="font-mono-code text-xs text-[#A7F3D0]/85">
                  Cloud · Linux · Docker · Web
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold text-[#F3F4F6]">
                {t.services.cloud.title}
              </h3>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
                {t.services.cloud.description}
              </p>
            </div>

            {/* Global Edge Map + Live Server Cluster Visualizer */}
            <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#0D1110] p-4">
              <div className="relative overflow-hidden rounded-lg bg-[#111614] px-3 py-2">
                <svg
                  className="h-[126px] w-full"
                  viewBox="0 0 360 120"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Stylized Dot-Matrix World Continents */}
                  {WORLD_MAP_DOTS.map(([cx, cy], idx) => (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r="1.8"
                      fill="rgba(167, 243, 208, 0.14)"
                    />
                  ))}

                  {/* Curved Edge Routing Arcs */}
                  <path
                    id="arc-us-eu"
                    d="M84 40 Q140 12 194 34"
                    stroke="rgba(16,185,129,0.4)"
                    strokeWidth="1.25"
                    strokeDasharray="3 4"
                  />
                  <path
                    id="arc-latam-us"
                    d="M112 82 Q84 62 84 40"
                    stroke="rgba(16,185,129,0.45)"
                    strokeWidth="1.25"
                    strokeDasharray="3 4"
                  />
                  <path
                    id="arc-latam-eu"
                    d="M112 82 Q160 66 194 34"
                    stroke="rgba(167,243,208,0.3)"
                    strokeWidth="1.25"
                    strokeDasharray="3 4"
                  />

                  {/* Traveling Data Packets along the live arcs */}
                  <circle r="2.6" fill="#A7F3D0">
                    <animateMotion dur="2.4s" repeatCount="indefinite">
                      <mpath href="#arc-us-eu" />
                    </animateMotion>
                  </circle>
                  <circle r="2.6" fill="#10B981">
                    <animateMotion dur="2.0s" repeatCount="indefinite">
                      <mpath href="#arc-latam-us" />
                    </animateMotion>
                  </circle>
                  <circle r="2.2" fill="#A7F3D0">
                    <animateMotion dur="3.0s" repeatCount="indefinite">
                      <mpath href="#arc-latam-eu" />
                    </animateMotion>
                  </circle>

                  {/* Expanding Signal Ring on Active Region */}
                  <motion.circle
                    key={`pulse-${activeRegion}`}
                    cx={currentCloudNode.x}
                    cy={currentCloudNode.y}
                    initial={{ r: 5, opacity: 0.8 }}
                    animate={{ r: 22, opacity: 0 }}
                    transition={{ duration: 1.9, repeat: Infinity, ease: 'easeOut' }}
                    stroke="#10B981"
                    strokeWidth="1.4"
                  />

                  {/* Clickable Edge Region Markers */}
                  {Object.entries(CLOUD_NODES).map(([id, node]) => {
                    const selected = id === activeRegion;
                    return (
                      <g
                        key={id}
                        className="cursor-pointer"
                        onClick={() => {
                          soundEngine.playTab();
                          setActiveRegion(id);
                        }}
                      >
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={selected ? 5.5 : 3.8}
                          fill={selected ? '#10B981' : '#161C1A'}
                          stroke={selected ? '#A7F3D0' : '#10B981'}
                          strokeWidth="1.6"
                        />
                        <text
                          x={node.x + 9}
                          y={node.y + 3}
                          fill={selected ? '#F3F4F6' : 'rgba(156,163,175,0.75)'}
                          fontSize="8.5"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {node.hub}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Region Selector + Active Server Health */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 rounded-lg bg-[#161C1A] p-1">
                  {cloudRegions.map((reg) => {
                    const active = activeRegion === reg.id;
                    return (
                      <button
                        key={reg.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playTab();
                          setActiveRegion(reg.id);
                        }}
                        className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-[#10B981] font-semibold text-[#0D1110]'
                            : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                        }`}
                      >
                        {reg.name}
                      </button>
                    );
                  })}
                </div>

                {cloudRegions
                  .filter((r) => r.id === activeRegion)
                  .map((reg) => (
                    <div
                      key={reg.id}
                      className="flex items-center gap-3 font-mono-code text-xs"
                    >
                      <span className="inline-flex items-center gap-1.5 text-[#A7F3D0]">
                        <Server className="h-3.5 w-3.5 text-[#10B981]" />
                        {reg.route}
                      </span>
                      <span className="text-[#10B981] font-semibold">{reg.latency}</span>
                    </div>
                  ))}
              </div>

              {/* Scaled Container Replicas Bar */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-2.5 text-[11px] text-[#9CA3AF]">
                <div className="flex items-center gap-3">
                  <span>{v.cloud.nodesOnline}</span>
                  <div className="flex items-end gap-1 h-3.5">
                    {currentCloudNode.containers.map((level, idx) => (
                      <motion.span
                        key={idx}
                        animate={{ height: `${Math.round(level / 6.5)}px` }}
                        transition={{ duration: 0.35 }}
                        className="w-2 rounded-xs bg-[#10B981]"
                      />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono-code text-[10.5px]">
                  <span className="text-[#A7F3D0]">{v.cloud.cacheHit}</span>
                  <span aria-hidden="true" className="text-white/20">
                    ·
                  </span>
                  <span>{v.cloud.edgeProtocol}</span>
                </div>
              </div>
            </div>
          </motion.article>

          {/* =====================================================================
              CARD 5: End-to-End Connected Automations (12 cols)
              Live Data-Payload Flow Across 4 Connected Workflow Steps
             ===================================================================== */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-white/[0.08] bg-[#161C1A] p-7 lg:col-span-12"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10B981]/14 text-[#10B981]">
                    <Workflow className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#F3F4F6]">
                    {t.services.automation.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                  {t.services.automation.description}
                </p>
              </div>

              <button
                type="button"
                onClick={runAutomationDemo}
                onMouseEnter={() => soundEngine.playHover()}
                disabled={simRunning}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#10B981]/45 bg-[#10B981]/14 px-5 py-2.5 text-sm font-semibold text-[#F3F4F6] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#10B981]/22 disabled:opacity-60"
              >
                <Play className="h-4 w-4 text-[#10B981]" />
                {simRunning
                  ? t.services.automation.runningBtn
                  : t.services.automation.runBtn}
              </button>
            </div>

            {/* Live Progress Track */}
            <div className="mt-7 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#10B981] to-[#A7F3D0]"
              />
            </div>

            {/* 4 Connected Workflow Stages with Live Data Transformation */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {automationNodes.map((node, idx) => {
                const isActive = simStep === idx;
                const isDone = simStep > idx;

                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSimStep(idx + 1);
                    }}
                    animate={{ y: isActive ? -3 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`relative rounded-xl border p-4 text-left transition-all duration-200 ${
                      isActive
                        ? 'border-[#10B981] bg-[#14231E]'
                        : isDone
                          ? 'border-[#10B981]/45 bg-[#121D19]'
                          : 'border-white/[0.07] bg-[#0D1110] hover:border-white/[0.14]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-xs text-[#A7F3D0]">
                        {t.services.automation.stepPrefix} 0{idx + 1}
                      </span>
                      {isDone ? (
                        <motion.span
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="text-[#10B981]"
                        >
                          <Check className="h-4 w-4" />
                        </motion.span>
                      ) : (
                        idx < automationNodes.length - 1 && (
                          <ArrowRight className="hidden h-3.5 w-3.5 text-white/20 lg:block" />
                        )
                      )}
                    </div>
                    <p className="mt-2 font-display text-base font-semibold text-[#F3F4F6]">
                      {node.label}
                    </p>
                    <p className="mt-1 text-xs text-[#9CA3AF]">{node.detail}</p>

                    {/* Live Data Payload Transformation Preview */}
                    <div
                      className={`mt-3 rounded-md px-2.5 py-1.5 font-mono-code text-[10.5px] transition-colors ${
                        isActive || isDone
                          ? 'bg-[#0D1110] text-[#A7F3D0]'
                          : 'bg-[#141A18] text-[#9CA3AF]/75'
                      }`}
                    >
                      <span className="block truncate">{v.automationPayloads[idx]}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
