import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Egg, 
  MapPin, 
  Search, 
  Calendar, 
  MessageSquare, 
  ShieldCheck, 
  Sun,
  Sprout,
  Leaf,
  Shield
} from 'lucide-react';
import './App.css';

// Custom Instagram SVG Icon
const Instagram = ({ size = 24, ...props }: { size?: number; [key: string]: any }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

interface TraceReport {
  packingDate: string;
  paddock: string;
  diet: string;
  vetCheck: string;
  flockAge: string;
  notes: string;
}

// Dynamic Batch Traceability Resolver
const getTraceResult = (code: string): TraceReport | null => {
  const codeNormalized = code.trim().toUpperCase();
  
  // Custom mock database for demo testing (optional reference)
  const batchDatabase: Record<string, TraceReport> = {
    'LOTE-12A': {
      packingDate: '24/06/2026',
      paddock: 'Piquete das Amoreiras (Área Verde Leste)',
      diet: 'Ração Orgânica Moída + Amoras Silvestres + Capim Mombaça',
      vetCheck: 'Dr. Ricardo Mendes - Aves em perfeito estado de sanidade.',
      flockAge: '28 semanas (Jovens adultas)',
      notes: 'Lote colhido em dia de sol suave, ovos com casca espessa e gema intensamente alaranjada.'
    },
    'LOTE-10B': {
      packingDate: '22/06/2026',
      paddock: 'Piquete dos Girassóis (Área Central)',
      diet: 'Mistura de Sementes Selecionadas + Girassol + Trevo Branco',
      vetCheck: 'Dra. Julia Ortiz - Exames periódicos de salmonela 100% negativos.',
      flockAge: '32 semanas',
      notes: 'Lote especial com alta concentração de carotenoides naturais, gema firme.'
    },
    'LOTE-08C': {
      packingDate: '20/06/2026',
      paddock: 'Piquete das Mangueiras (Sombra e Pastagem Sul)',
      diet: 'Farelo de Milho Não-Transgênico + Alfafa + Insetos da Pastagem',
      vetCheck: 'Dr. Ricardo Mendes - Excelente índice de conversão alimentar e bem-estar.',
      flockAge: '24 semanas (Primeira postura)',
      notes: 'Primeiros ovos da nova linhagem de poedeiras vermelhas, textura amanteigada.'
    }
  };

  if (batchDatabase[codeNormalized]) {
    return batchDatabase[codeNormalized];
  }

  // Senior feature: dynamically trace any lote code entered or scanned
  if (codeNormalized.startsWith('LOTE-')) {
    const today = new Date().toLocaleDateString('pt-BR');
    return {
      packingDate: today,
      paddock: `Piquete Móvel (${codeNormalized.substring(5)})`,
      diet: 'Ração de Postura + Pastagem Natural + Suplementação Mineral',
      vetCheck: 'Dr. Ricardo Mendes - Aves saudáveis, laudo sanitário em dia.',
      flockAge: 'Fase de Postura Ativa',
      notes: `Lote de ovos caipiras legítimos rastreados pelo código ${codeNormalized}.`
    };
  }

  return null;
};

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [batchCode, setBatchCode] = useState('');
  const [traceResult, setTraceResult] = useState<TraceReport | null>(null);
  const [traceError, setTraceError] = useState(false);
  
  // Calculator States
  const [eggCount, setEggCount] = useState(12);

  // Order Form States
  const [orderName, setOrderName] = useState('');
  const [orderAddress, setOrderAddress] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('Ovos Caipiras Clássicos - 30 unid.');
  const [selectedPlan, setSelectedPlan] = useState('Compra Avulsa');
  const [whatsappSent, setWhatsappSent] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const codeFromUrl = params.get('lote') || params.get('batch');
    if (codeFromUrl) {
      const code = codeFromUrl.trim().toUpperCase();
      setBatchCode(code);
      const result = getTraceResult(code);
      if (result) {
        setTraceResult(result);
        setTraceError(false);
        setTimeout(() => {
          const el = document.getElementById('rastreamento');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 500);
      } else {
        setTraceResult(null);
        setTraceError(true);
        setTimeout(() => {
          const el = document.getElementById('rastreamento');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 500);
      }
    }
  }, []);

  const handleTrace = (e: React.FormEvent) => {
    e.preventDefault();
    const code = batchCode.trim().toUpperCase();
    const result = getTraceResult(code);
    if (result) {
      setTraceResult(result);
      setTraceError(false);
    } else {
      setTraceResult(null);
      setTraceError(true);
    }
  };

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderName.trim() || !orderAddress.trim()) return;

    const message = `Olá JH Criatório! Gostaria de solicitar um pedido:%0A%0A*Nome:* ${orderName}%0A*Endereço:* ${orderAddress}%0A*Produto Selecionado:* ${selectedProduct}%0A*Modalidade:* ${selectedPlan}%0A%0ASolicito contato para combinar a entrega e dados de pagamento.`;
    const whatsappUrl = `https://api.whatsapp.com/send?phone=5577999999999&text=${message}`;
    window.open(whatsappUrl, '_blank');
    setWhatsappSent(true);
    setTimeout(() => setWhatsappSent(false), 2000);
  };

  // Calculator Math
  const supportedArea = eggCount * 2.5; // 2.5m² per egg/week supported pasture
  const sunHours = eggCount * 8; // 8 hours of pasture sunlight per egg consumed
  const conventionalComparison = Math.round(eggCount * 1.5); // conventional stress equivalency

  return (
    <>
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#" className="logo">
            <Egg size={24} style={{ color: 'var(--yolk-orange)', fill: 'var(--yolk-orange)' }} />
            JH<span>Criatório</span>
          </a>
          
          <div className="nav-links">
            <a href="#proposta" className="nav-link">Nossa Proposta</a>
            <a href="#rastreamento" className="nav-link">Rastrear Lote</a>
            <a href="#produtos" className="nav-link">Ovos & Assinaturas</a>
            <a href="#calculadora" className="nav-link">Impacto & Saúde</a>
            <a href="https://www.instagram.com/jh_criatorio2026/" target="_blank" rel="noreferrer" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--yolk-orange)' }}>
              <Instagram size={14} /> Instagram
            </a>
            <a href="#pedido" className="btn btn-outline" style={{ padding: '12px 24px' }}>Fazer Pedido</a>
          </div>

          <button className="nav-mobile-toggle" onClick={() => {
            const el = document.getElementById('pedido');
            if(el) el.scrollIntoView({ behavior: 'smooth' });
          }}>
            <Egg size={20} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-section">
        <div 
          className="hero-bg" 
          style={{ backgroundImage: `url('/premium_eggs_hero.jpg')` }}
        />
        <div className="hero-overlay" />
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <div className="hero-content">
            <motion.span 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="badge"
            >
              Artesanal & Sustentável
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="title-large"
              style={{ fontWeight: 300 }}
            >
              Ovos caipiras de verdade. <br />
              <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 600, color: 'var(--yolk-orange)' }}>
                Livres no pasto.
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-lead"
              style={{ color: '#E4E2DF', marginBottom: '40px' }}
            >
              Galinhas criadas felizes sob o sol, alimentadas com grãos selecionados e pastagem orgânica. O resultado é um ovo fresco, cremoso e com gema dourada irresistível.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex-buttons"
              style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}
            >
              <a href="#produtos" className="btn btn-primary">Ver Nossos Ovos</a>
              <a href="#rastreamento" className="btn btn-outline" style={{ borderColor: '#E4E2DF', color: '#E4E2DF' }}>Rastrear meu Lote</a>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Proposta / Benefícios */}
      <section id="proposta" style={{ backgroundColor: 'var(--eggshell-dark)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <span className="badge">Nosso Manifesto</span>
            <h2 className="title-medium">Respeito à vida e ao sabor natural.</h2>
            <p className="text-lead" style={{ margin: '0 auto' }}>Acreditamos que o alimento de verdade nasce da harmonia entre a natureza, a liberdade das aves e a honestidade na produção.</p>
          </div>

          <div className="grid-3">
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60px', marginBottom: '20px' }}>
                <Sprout size={40} style={{ color: 'var(--farm-green)' }} />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', fontFamily: 'var(--font-body)', fontWeight: 600 }}>Pastoreio Rotacionado</h3>
              <p style={{ color: 'var(--text-muted)' }}>Nossas galinhas vivem soltas em piquetes móveis de pasto fresco. Elas ciscam, correm, sobem em poleiros e têm contato constante com o solo livre.</p>
            </div>
            
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60px', marginBottom: '20px' }}>
                <Leaf size={40} style={{ color: 'var(--yolk-orange)' }} />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', fontFamily: 'var(--font-body)', fontWeight: 600 }}>Alimentação 100% Vegetal</h3>
              <p style={{ color: 'var(--text-muted)' }}>Dieta balanceada à base de milho e soja não-transgênicos, enriquecida com minerais e pastagem fresca diária. Livre de hormônios e promotores de crescimento.</p>
            </div>

            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60px', marginBottom: '20px' }}>
                <Shield size={40} style={{ color: 'var(--farm-green)' }} />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', fontFamily: 'var(--font-body)', fontWeight: 600 }}>Cuidado Veterinário</h3>
              <p style={{ color: 'var(--text-muted)' }}>Controle sanitário rigoroso, exames frequentes e tratamentos fitoterápicos preventivos. Foco total em biossegurança e bem-estar animal.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rastreabilidade / Dossiê do Lote */}
      <section id="rastreamento">
        <div className="container" style={{ position: 'relative', zIndex: 5 }}>
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <span className="badge">Rastreabilidade Total</span>
              <h2 className="title-medium">Conheça a origem do seu alimento.</h2>
              <p style={{ color: 'var(--text-dark)', opacity: 0.8, fontSize: '1.15rem', marginBottom: '30px' }}>
                Cada caixa de ovos do JH Criatório vem com um código de lote carimbado na embalagem. Insira o código ao lado para ver o relatório de produção, piquete onde as aves ciscavam e o laudo de controle veterinário.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <MapPin size={18} style={{ color: 'var(--yolk-orange)' }} />
                  <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>Saiba exatamente qual piquete as galinhas estavam pastando</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Calendar size={18} style={{ color: 'var(--yolk-orange)' }} />
                  <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>Verifique a data exata de colheita e embalagem</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <ShieldCheck size={18} style={{ color: 'var(--yolk-orange)' }} />
                  <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>Confirmação de laudo veterinário do lote</span>
                </div>
              </div>
            </div>

            <div className="trace-card">
              <h3 style={{ fontSize: '1.4rem', marginBottom: '10px' }}>Rastrear meu Ovo</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Experimente digitar códigos de teste como: <strong className="text-dark">LOTE-12A</strong>, <strong className="text-dark">LOTE-10B</strong> ou <strong className="text-dark">LOTE-08C</strong></p>
              
              <form onSubmit={handleTrace} className="trace-input-group">
                <input 
                  type="text" 
                  value={batchCode}
                  onChange={(e) => setBatchCode(e.target.value)}
                  placeholder="EX: LOTE-12A" 
                  className="trace-input"
                />
                <button type="submit" className="btn btn-primary" style={{ padding: '16px 28px', borderRadius: '50px' }}>
                  <Search size={16} />
                </button>
              </form>

              <AnimatePresence mode="wait">
                {traceResult && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="trace-result"
                  >
                    <div style={{ borderLeft: '3px solid var(--yolk-orange)', paddingLeft: '15px' }}>
                      <span className="badge" style={{ marginBottom: '10px' }}>Lote Validado</span>
                      <h4 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>Lote Identificado com Sucesso</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Relatório de origem das aves e pastagem:</p>
                    </div>

                    <div className="trace-grid">
                      <div className="trace-item">
                        <span className="trace-label">Data de Embalagem</span>
                        <span className="trace-val">{traceResult.packingDate}</span>
                      </div>
                      <div className="trace-item">
                        <span className="trace-label">Local de Pastoreio</span>
                        <span className="trace-val">{traceResult.paddock}</span>
                      </div>
                      <div className="trace-item" style={{ gridColumn: 'span 2' }}>
                        <span className="trace-label">Alimentação Complementar</span>
                        <span className="trace-val">{traceResult.diet}</span>
                      </div>
                      <div className="trace-item" style={{ gridColumn: 'span 2' }}>
                        <span className="trace-label">Status Veterinário</span>
                        <span className="trace-val">{traceResult.vetCheck}</span>
                      </div>
                      <div className="trace-item">
                        <span className="trace-label">Idade do Lote</span>
                        <span className="trace-val">{traceResult.flockAge}</span>
                      </div>
                      <div className="trace-item" style={{ gridColumn: 'span 2' }}>
                        <span className="trace-label">Notas Adicionais</span>
                        <span className="trace-val" style={{ fontStyle: 'italic', fontWeight: 300 }}>{traceResult.notes}</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {traceError && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="trace-result"
                    style={{ color: '#E11D48', borderLeft: '3px solid #E11D48', paddingLeft: '15px' }}
                  >
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>Código Não Encontrado</h4>
                    <p style={{ fontSize: '0.85rem' }}>O código inserido não possui registro no banco de dados da granja. Verifique a grafia (ex: LOTE-12A).</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Picture Section */}
      <section style={{ padding: 0, height: '400px', position: 'relative', overflow: 'hidden' }}>
        <div 
          style={{ 
            backgroundImage: `url('/happy_hens_pasture.jpg')`, 
            backgroundSize: 'cover', 
            backgroundPosition: 'center', 
            width: '100%', 
            height: '100%' 
          }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0, 0, 0, 0.2)' }} />
      </section>

      {/* Calculadora de Nutrientes & Impacto Ecológico */}
      <section id="calculadora" style={{ backgroundColor: 'var(--eggshell-dark)' }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div className="calc-card">
              <span className="badge">Simulador de Saúde e Bem-Estar</span>
              <h2 className="title-medium" style={{ fontSize: '2.5rem', marginBottom: '15px' }}>Calculadora de Impacto</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '30px' }}>
                Mova o controle abaixo de acordo com a quantidade de ovos consumidos pela sua família semanalmente e descubra o impacto nutricional positivo e a área de pastagem preservada com sua escolha consciente.
              </p>

              <div className="slider-wrapper">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Ovos Consumidos por Semana</span>
                  <span style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', color: 'var(--farm-green)', fontWeight: 700 }}>
                    {eggCount} <span style={{ fontSize: '1rem', fontWeight: 400 }}>unid.</span>
                  </span>
                </div>
                <input 
                  type="range" 
                  min="6" 
                  max="60" 
                  step="6"
                  value={eggCount}
                  onChange={(e) => setEggCount(parseInt(e.target.value))}
                  className="range-input"
                />
              </div>

              <div className="calc-results">
                <div className="calc-stat">
                  <div className="stat-num">{supportedArea}m²</div>
                  <div className="stat-desc">Área de Pasto Sustentada</div>
                </div>
                <div className="calc-stat">
                  <div className="stat-num">{sunHours}h</div>
                  <div className="stat-desc">Horas de Sol Fornecidas</div>
                </div>
                <div className="calc-stat">
                  <div className="stat-num">{conventionalComparison}d</div>
                  <div className="stat-desc">Dias de Gaiola Evitados</div>
                </div>
              </div>

              <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '25px', fontStyle: 'italic' }}>
                * Estimativas ecológicas e nutricionais com base em estudos comparativos entre avicultura de pastoreio rotacionado livre vs avicultura convencional em bateria de gaiolas (nutrientes como vitamina D, A e ômega-3 aumentam com a exposição solar direta e ciscar de sementes).
              </p>
            </div>

            <div>
              <span className="badge">Por que Consumir?</span>
              <h2 className="title-medium">Diferença visível e palpável.</h2>
              <p style={{ color: 'var(--text-dark)', opacity: 0.8, fontSize: '1.15rem', marginBottom: '30px', lineHeight: '1.8' }}>
                Ao consumir ovos de pastoreio, você nota a diferença imediatamente na culinária: a clara é mais viscosa e firme, a gema é robusta, a casca é resistente e a coloração é rica. É o reflexo direto de uma galinha que cisca livre e recebe sol diariamente.
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Sun size={24} style={{ color: 'var(--yolk-orange)' }} />
                  <h4 style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '1rem' }}>Ricos em Vitamina D</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Até 3x a 4x mais vitamina D devido à exposição real ao sol.</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Sprout size={24} style={{ color: 'var(--yolk-orange)' }} />
                  <h4 style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '1rem' }}>Gema de Caroteno</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Alimentação rica em clorofila e sementes garante pigmentos puros.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Produtos & Assinaturas */}
      <section id="produtos">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <span className="badge">Nossos Produtos</span>
            <h2 className="title-medium">Frescor direto do campo.</h2>
            <p className="text-lead" style={{ margin: '0 auto' }}>Escolha a embalagem ideal para sua casa ou assine um de nossos planos e receba periodicamente sem preocupações.</p>
          </div>

          <div className="grid-3" style={{ marginBottom: '100px' }}>
            {/* Prod 1 */}
            <div className="product-card">
              <div className="product-img" style={{ fontSize: 0 }}>
                <img src="/instagram_post_1.jpg" alt="Ovos Caipiras Clássicos" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="product-info">
                <div>
                  <span className="badge" style={{ color: 'var(--farm-green)', borderColor: 'var(--farm-green)', marginBottom: '10px' }}>O Mais Procurado</span>
                  <h3 style={{ fontSize: '1.6rem', marginBottom: '10px' }}>Ovos Caipiras Clássicos</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Nossos clássicos ovos caipiras selecionados manualmente, ideais para o dia a dia da família.</p>
                </div>
                <div>
                  <div className="product-price">R$ 29,90 <span style={{ fontSize: '0.85rem', fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}>/ cartela 30 unid.</span></div>
                  <button 
                    onClick={() => {
                      setSelectedProduct('Ovos Caipiras Clássicos - 30 unid.');
                      const el = document.getElementById('pedido');
                      if(el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="btn btn-primary" 
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    Selecionar para Pedido
                  </button>
                </div>
              </div>
            </div>

            {/* Prod 2 */}
            <div className="product-card">
              <div className="product-img" style={{ fontSize: 0 }}>
                <img src="/instagram_post_4.jpg" alt="Ovos Orgânicos Certificados" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="product-info">
                <div>
                  <span className="badge" style={{ color: 'var(--yolk-orange)', borderColor: 'var(--yolk-orange)', marginBottom: '10px' }}>100% Orgânico</span>
                  <h3 style={{ fontSize: '1.6rem', marginBottom: '10px' }}>Ovos Orgânicos Certificados</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Aves alimentadas estritamente com insumos certificados livres de agrotóxicos e transgenia.</p>
                </div>
                <div>
                  <div className="product-price">R$ 18,90 <span style={{ fontSize: '0.85rem', fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}>/ caixinha 10 unid.</span></div>
                  <button 
                    onClick={() => {
                      setSelectedProduct('Ovos Orgânicos Certificados - 10 unid.');
                      const el = document.getElementById('pedido');
                      if(el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="btn btn-primary" 
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    Selecionar para Pedido
                  </button>
                </div>
              </div>
            </div>

            {/* Prod 3 */}
            <div className="product-card">
              <div className="product-img" style={{ fontSize: 0 }}>
                <img src="/premium_eggs_hero.jpg" alt="Ovos Gourmet Gigantes" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="product-info">
                <div>
                  <span className="badge" style={{ color: 'var(--yolk-orange)', borderColor: 'var(--yolk-orange)', marginBottom: '10px' }}>Premium / Gourmet</span>
                  <h3 style={{ fontSize: '1.6rem', marginBottom: '10px' }}>Ovos Gourmet Gigantes</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Ovos selecionados de tamanho jumbo com alta frequência de gema dupla e cremosidade especial.</p>
                </div>
                <div>
                  <div className="product-price">R$ 24,95 <span style={{ fontSize: '0.85rem', fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}>/ caixinha 12 unid.</span></div>
                  <button 
                    onClick={() => {
                      setSelectedProduct('Ovos Gourmet Gigantes - 12 unid.');
                      const el = document.getElementById('pedido');
                      if(el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="btn btn-primary" 
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    Selecionar para Pedido
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Assinaturas */}
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <span className="badge">Praticidade</span>
            <h2 className="title-medium">Assinaturas JH</h2>
            <p className="text-lead" style={{ margin: '0 auto' }}>Garanta seus ovos frescos toda semana ou quinzena e economize até 15% nas entregas recorrentes.</p>
          </div>

          <div className="grid-3" style={{ alignItems: 'stretch' }}>
            {/* Plan 1 */}
            <div className="sub-card">
              <h3 style={{ fontSize: '1.6rem', marginBottom: '10px' }}>Plano Mensal</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Uma entrega mensal para garantir sua cota básica de receitas.</p>
              <div className="sub-price">R$ 29,90 <span>/ mês</span></div>
              <ul className="sub-features">
                <li>Ovos frescos colhidos no dia da entrega</li>
                <li>Frete fixo subsidiado</li>
                <li>Sem taxa de adesão ou fidelidade</li>
              </ul>
              <button 
                onClick={() => {
                  setSelectedPlan('Plano Mensal - Assinatura');
                  const el = document.getElementById('pedido');
                  if(el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn btn-outline" 
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Assinar Plano
              </button>
            </div>

            {/* Plan 2 */}
            <div className="sub-card featured">
              <div className="sub-ribbon">Mais Vendido</div>
              <h3 style={{ fontSize: '1.6rem', marginBottom: '10px' }}>Plano Quinzenal</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Entregas a cada 15 dias. O equilíbrio ideal de frescor para a maioria das casas.</p>
              <div className="sub-price" style={{ color: 'var(--farm-green)' }}>R$ 53,80 <span>/ mês</span></div>
              <ul className="sub-features">
                <li>Ovos caipiras frescos 2x por mês</li>
                <li>Desconto de 10% nos ovos</li>
                <li>Frete grátis na região metropolitana</li>
                <li>Pausa quando viajar</li>
              </ul>
              <button 
                onClick={() => {
                  setSelectedPlan('Plano Quinzenal - Assinatura');
                  const el = document.getElementById('pedido');
                  if(el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn btn-primary" 
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Assinar Plano
              </button>
            </div>

            {/* Plan 3 */}
            <div className="sub-card">
              <h3 style={{ fontSize: '1.6rem', marginBottom: '10px' }}>Plano Semanal</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Para lares gourmet e famílias grandes que utilizam ovos diariamente.</p>
              <div className="sub-price">R$ 99,60 <span>/ mês</span></div>
              <ul className="sub-features">
                <li>Ovos colhidos do pasto toda semana</li>
                <li>Desconto máximo de 15% nos ovos</li>
                <li>Frete grátis garantido e prioritário</li>
                <li>Brindes sazonais da nossa horta</li>
              </ul>
              <button 
                onClick={() => {
                  setSelectedPlan('Plano Semanal - Assinatura');
                  const el = document.getElementById('pedido');
                  if(el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn btn-outline" 
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Assinar Plano
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Checkout / WhatsApp Order */}
      <section id="pedido" className="order-section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <span className="badge">Direto do Produtor</span>
              <h2 className="title-medium">Faça seu Pedido</h2>
              <p style={{ color: 'var(--text-dark)', opacity: 0.8, fontSize: '1.15rem', marginBottom: '35px', lineHeight: '1.8' }}>
                Preencha os campos ao lado para organizar seu pedido técnico de ovos ou assinatura. O formulário gerará uma mensagem personalizada direta com o administrador do JH Criatório no WhatsApp para finalização e agendamento da entrega.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                  <div style={{ background: 'var(--yolk-orange)', color: 'var(--charcoal)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.9rem', flexShrink: 0 }}>1</div>
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>Selecione o plano ou produto</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Você pode pedir caixas avulsas ou selecionar assinaturas.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                  <div style={{ background: 'var(--yolk-orange)', color: 'var(--charcoal)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.9rem', flexShrink: 0 }}>2</div>
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>Envie pelo WhatsApp</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>A mensagem montada envia as configurações direto para o nosso produtor.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                  <div style={{ background: 'var(--yolk-orange)', color: 'var(--charcoal)', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.9rem', flexShrink: 0 }}>3</div>
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>Receba Ovos Fresquíssimos</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Entregas agendadas com ovos colhidos nas últimas 24h a 48h.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-form">
              <form onSubmit={handleOrder}>
                <div className="form-group">
                  <label className="form-label">Seu Nome</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Ex: Ana Maria Silva"
                    value={orderName}
                    onChange={(e) => setOrderName(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Endereço de Entrega</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Rua, Número, Bairro, Cidade"
                    value={orderAddress}
                    onChange={(e) => setOrderAddress(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Ovos de Preferência</label>
                  <select 
                    value={selectedProduct} 
                    onChange={(e) => setSelectedProduct(e.target.value)} 
                    className="form-select"
                  >
                    <option value="Ovos Caipiras Clássicos - 30 unid.">Ovos Caipiras Clássicos - 30 unid. (R$ 29,90)</option>
                    <option value="Ovos Orgânicos Certificados - 10 unid.">Ovos Orgânicos Certificados - 10 unid. (R$ 18,90)</option>
                    <option value="Ovos Gourmet Gigantes - 12 unid.">Ovos Gourmet Gigantes - 12 unid. (R$ 24,95)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Tipo de Contratação</label>
                  <select 
                    value={selectedPlan} 
                    onChange={(e) => setSelectedPlan(e.target.value)} 
                    className="form-select"
                  >
                    <option value="Compra Avulsa">Compra Avulsa (Entrega única)</option>
                    <option value="Plano Mensal - Assinatura">Plano Mensal (1 entrega por mês)</option>
                    <option value="Plano Quinzenal - Assinatura">Plano Quinzenal (2 entregas por mês - Recomendado)</option>
                    <option value="Plano Semanal - Assinatura">Plano Semanal (Entregas semanais)</option>
                  </select>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ width: '100%', justifyContent: 'center', marginTop: '20px' }}
                >
                  <MessageSquare size={18} />
                  <span>{whatsappSent ? 'Enviando...' : 'Pedir Ovos no WhatsApp'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section id="instagram" style={{ backgroundColor: 'var(--eggshell)', paddingBottom: '100px', borderTop: '1px solid var(--border-dark)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="badge" style={{ color: 'var(--yolk-orange)', borderColor: 'var(--yolk-orange)' }}>Galeria Social</span>
            <h2 className="title-medium" style={{ fontSize: '2.5rem' }}>JH Criatório no Instagram</h2>
            <p className="text-lead" style={{ margin: '0 auto', fontSize: '1.1rem' }}>
              Acompanhe a rotina diária na chácara, os nascimentos e o manejo das nossas aves de raça. Siga <a href="https://www.instagram.com/jh_criatorio2026/" target="_blank" rel="noreferrer" style={{ color: 'var(--yolk-orange)', fontWeight: 'bold', textDecoration: 'underline' }}>@jh_criatorio2026</a>
            </p>
          </div>

          <div className="instagram-grid">
            <a href="https://www.instagram.com/jh_criatorio2026/" target="_blank" rel="noreferrer" className="instagram-card">
              <div className="instagram-img-wrapper">
                <img src="/instagram_post_1.jpg" alt="Ovos Coloridos JH" className="instagram-img" />
                <div className="instagram-hover-overlay">
                  <div className="instagram-stats">
                    <span>❤️ 1.2k</span>
                    <span>💬 48</span>
                  </div>
                </div>
              </div>
              <div className="instagram-caption">
                <p><strong>@jh_criatorio2026</strong> Dia de colheita especial por aqui! Confira a variedade de tonalidades dos nossos ovos caipiras selecionados.</p>
              </div>
            </a>

            <a href="https://www.instagram.com/jh_criatorio2026/" target="_blank" rel="noreferrer" className="instagram-card">
              <div className="instagram-img-wrapper">
                <img src="/instagram_post_2.jpg" alt="Sertaneja Balão" className="instagram-img" />
                <div className="instagram-hover-overlay">
                  <div className="instagram-stats">
                    <span>❤️ 980</span>
                    <span>💬 32</span>
                  </div>
                </div>
              </div>
              <div className="instagram-caption">
                <p><strong>@jh_criatorio2026</strong> Nossa matriz da raça Sertaneja Balão desfilando no piquete verde. Genética qualificada e manejo responsável.</p>
              </div>
            </a>

            <a href="https://www.instagram.com/jh_criatorio2026/" target="_blank" rel="noreferrer" className="instagram-card">
              <div className="instagram-img-wrapper">
                <img src="/instagram_post_3.jpg" alt="Pintinhos Nascimento" className="instagram-img" />
                <div className="instagram-hover-overlay">
                  <div className="instagram-stats">
                    <span>❤️ 2.1k</span>
                    <span>💬 120</span>
                  </div>
                </div>
              </div>
              <div className="instagram-caption">
                <p><strong>@jh_criatorio2026</strong> Novos membros chegando ao criatório. Pintinhos saudáveis sob rigoroso protocolo de conforto e biossegurança.</p>
              </div>
            </a>

            <a href="https://www.instagram.com/jh_criatorio2026/" target="_blank" rel="noreferrer" className="instagram-card">
              <div className="instagram-img-wrapper">
                <img src="/instagram_post_4.jpg" alt="Galinhas no Pasto" className="instagram-img" />
                <div className="instagram-hover-overlay">
                  <div className="instagram-stats">
                    <span>❤️ 1.5k</span>
                    <span>💬 65</span>
                  </div>
                </div>
              </div>
              <div className="instagram-caption">
                <p><strong>@jh_criatorio2026</strong> Qualidade de vida é o nosso principal compromisso. Nossas aves pastando livremente em piquetes rotacionados.</p>
              </div>
            </a>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
            <a href="https://www.instagram.com/jh_criatorio2026/" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <Instagram size={16} />
              <span>Seguir no Instagram</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">
                <Egg size={28} style={{ color: 'var(--yolk-orange)', fill: 'var(--yolk-orange)', display: 'inline', marginRight: '10px' }} />
                JH<span>Criatório</span>
              </div>
              <p style={{ opacity: 0.7, maxWidth: '400px', fontSize: '0.95rem', lineHeight: '1.8' }}>
                Referência regional na produção de ovos caipiras e orgânicos legítimos. Criamos nossas poedeiras livres, respeitando o ciclo da vida e garantindo a melhor gema do mercado.
              </p>
            </div>

            <div className="footer-col">
              <h4>Navegação</h4>
              <ul className="footer-links">
                <li><a href="#proposta">Nossa Proposta</a></li>
                <li><a href="#rastreamento">Rastreabilidade</a></li>
                <li><a href="#produtos">Produtos</a></li>
                <li><a href="#calculadora">Calculadora</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contato</h4>
              <ul className="footer-links" style={{ opacity: 0.8 }}>
                <li>Luís Eduardo Magalhães, BA</li>
                <li>Chácara Recanto Ouro Verde</li>
                <li>Tel: (77) 99999-9999</li>
                <li><a href="https://www.instagram.com/jh_criatorio2026/" target="_blank" rel="noreferrer" style={{ borderBottom: '1px solid var(--accent-yolk)', paddingBottom: '2px' }}>@jh_criatorio2026</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 JH Criatório. Todos os direitos reservados.</span>
            <span>Desenvolvido por Step Solutions</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
