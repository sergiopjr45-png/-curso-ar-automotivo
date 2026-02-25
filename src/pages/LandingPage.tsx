import React, { useState } from 'react';
import { HeroSection } from '../components/organisms/HeroSection';
import { ProblemSection } from '../components/organisms/ProblemSection';
import { SolutionSection } from '../components/organisms/SolutionSection';
import { FAQSection } from '../components/organisms/FAQSection';
import { PricingCTA } from '../components/organisms/PricingCTA';

const LandingPage: React.FC = () => {
  const [promoEndDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 7); // 7 days promo
    return date;
  });

  const handleFormSubmit = async (data: any) => {
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, variant: 'default' }),
      });

      if (!response.ok) throw new Error('Falha ao enviar formulário');

      // Redirect to checkout
      const result = await response.json();
      window.location.href = result.checkoutUrl;
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const handleFormError = (error: Error) => {
    console.error('Form error:', error);
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      'Olá! Tenho dúvidas sobre o curso de AR Automotivo. Pode me ajudar?'
    );
    window.open(`https://wa.me/551198765432?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="font-bold text-xl text-gray-900">
            Curso AR Automotivo
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#curriculum" className="text-gray-700 hover:text-red-600">
              Currículo
            </a>
            <a href="#faq" className="text-gray-700 hover:text-red-600">
              Dúvidas
            </a>
            <a href="#pricing" className="text-gray-700 hover:text-red-600">
              Preços
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20">
        {/* Hero Section */}
        <HeroSection
          headline="Do Zero ao Profissional em AR Automotivo — Em 30 Dias"
          subheading="R$ 347 agora apenas R$ 23"
          tagline="93% desconto - Válido por 7 dias"
          ctaText="SIM, QUERO MEU DESCONTO"
          countdownEndDate={promoEndDate}
          onFormSubmit={handleFormSubmit}
          onFormError={handleFormError}
        />

        {/* Problem Section */}
        <ProblemSection
          title="Seus Clientes Pedem AR... E Você Redireciona?"
          problems={[
            'Clientes pedem reparo de AR, mas você não sabe fazer',
            'Você redireciona para concorrente e perde a venda',
            'Perde R$ 300-500 por cliente em comissão',
            'Se tivesse conhecimento, dobraria sua renda',
          ]}
        />

        {/* Solution Section */}
        <SolutionSection
          title="A Solução: Especialize-se em AR"
          instructorName="João Silva — 20 anos ganhando R$ 15.000+/mês"
          instructorQuote="Vou te mostrar exatamente como fazer"
          benefits={[
            'Aprenda diagnóstico profissional (não é difícil)',
            'Aprenda reparo seguro e eficiente',
            'Aprenda precificação estratégica',
            'Aprenda manutenção preventiva (cliente recorrente)',
          ]}
        />

        {/* Curriculum Preview */}
        <section id="curriculum" className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 md:px-0 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
              O Que Você Vai Receber
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <div className="text-4xl mb-4">📚</div>
                <h3 className="font-bold text-xl mb-2">40+ Video Lessons</h3>
                <p className="text-gray-600">1-2 horas cada, aprenda no seu ritmo</p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm">
                <div className="text-4xl mb-4">👥</div>
                <h3 className="font-bold text-xl mb-2">Community WhatsApp</h3>
                <p className="text-gray-600">Dicas diárias e networking com colegas</p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm">
                <div className="text-4xl mb-4">📜</div>
                <h3 className="font-bold text-xl mb-2">Certificado</h3>
                <p className="text-gray-600">Reconhecido no mercado de trabalho</p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-sm">
                <div className="text-4xl mb-4">♾️</div>
                <h3 className="font-bold text-xl mb-2">Lifetime Access</h3>
                <p className="text-gray-600">Acesso permanente + atualizações grátis</p>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof / Testimonials */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 md:px-0 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
              Profissionais Ganhando com AR
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="aspect-video bg-gray-300 rounded mb-4 flex items-center justify-center">
                  <span className="text-white text-3xl">▶️</span>
                </div>
                <p className="font-bold text-gray-900">João - Brasília</p>
                <p className="text-gray-600 italic mt-2">
                  "Ganhei R$ 3.000 no meu primeiro mês"
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="aspect-video bg-gray-300 rounded mb-4 flex items-center justify-center">
                  <span className="text-white text-3xl">▶️</span>
                </div>
                <p className="font-bold text-gray-900">Maria - São Paulo</p>
                <p className="text-gray-600 italic mt-2">
                  "Minha oficina cresceu 40% em 3 meses"
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="aspect-video bg-gray-300 rounded mb-4 flex items-center justify-center">
                  <span className="text-white text-3xl">▶️</span>
                </div>
                <p className="font-bold text-gray-900">Carlos - RJ</p>
                <p className="text-gray-600 italic mt-2">
                  "Agora ganho R$ 500 por reparo"
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-3xl font-bold text-red-600">847</p>
                <p className="text-gray-600">Profissionais certificados</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-red-600">R$ 2.3M</p>
                <p className="text-gray-600">Renda gerada</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-red-600">4.8/5</p>
                <p className="text-gray-600">312 avaliações</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          id="faq"
          title="Dúvidas Frequentes"
          items={[
            {
              id: 'exp',
              question: 'Preciso de experiência prévia?',
              answer:
                'Não! O curso começa do zero. Se você já conhece automóveis, vai ficar mais fácil ainda.',
            },
            {
              id: 'time',
              question: 'Quanto tempo preciso dedicar por dia?',
              answer:
                'Mínimo 1-2 horas por dia. Você aprende no seu ritmo, sem pressão. Muitos fazem em 1 mês.',
            },
            {
              id: 'money',
              question: 'É garantido que vou ganhar dinheiro?',
              answer:
                'Oferecemos garantia de 7 dias. A renda depende de seu esforço, mas temos 847 profissionais que já lucraram.',
            },
            {
              id: 'cert',
              question: 'Como funciona o certificado?',
              answer:
                'Você recebe certificado digital após completar todos os módulos. É reconhecido em concessionárias e oficinas.',
            },
            {
              id: 'support',
              question: 'Vou ter suporte durante o curso?',
              answer:
                'Sim! Acesso ao grupo WhatsApp com dicas diárias, comunidade ativa e suporte direto 24/7.',
            },
          ]}
        />

        {/* Pricing & Final CTA */}
        <section id="pricing">
          <PricingCTA
            normalPrice={347}
            promoPrice={23}
            countdownEndDate={promoEndDate}
            onFormSubmit={handleFormSubmit}
            onFormError={handleFormError}
            onWhatsAppClick={handleWhatsAppClick}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-400">© 2026 Curso AR Automotivo. Todos os direitos reservados.</p>
          <div className="flex justify-center gap-6 mt-4 text-sm">
            <a href="#" className="text-gray-400 hover:text-white">
              Privacidade
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              Termos
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              Contato
            </a>
          </div>
          <p className="text-gray-500 mt-4">Feito com ❤️ para profissionais da automotiva</p>
          <p className="text-gray-600 text-xs mt-2">🔒 Pagamento seguro com Stripe (PCI-DSS compliant)</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
