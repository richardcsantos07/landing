import { HeroButton } from "@/components/ui/hero-button"
import { ChevronDown } from "lucide-react"
import { useState } from "react"

const faqItems = [
  "Quanto tempo leva para implementar o Kimovil?",
  "Posso migrar meus dados de outro sistema?",
  "O sistema funciona em dispositivos móveis?",
  "Quais métodos de pagamento são aceitos?",
  "É possível cancelar a assinatura a qualquer momento?"
]

const CTASection = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <section className="py-20 bg-kimovil-dark relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main CTA */}
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-light text-white mb-6">
            <span className="text-kimovil-purple">Pronto para transformar</span> seu negócio?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Junte-se a milhares de empresas que já estão otimizando suas operações com o Kimovil.
          </p>
          <HeroButton>
            Solicitar demonstração
          </HeroButton>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* FAQ */}
          <div className="space-y-4">
            {faqItems.map((question, index) => (
              <div key={index} className="border-b border-gray-600">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full py-4 text-left text-white hover:text-kimovil-purple transition-colors flex justify-between items-center"
                >
                  <span>{question}</span>
                  <ChevronDown 
                    className={`w-5 h-5 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`} 
                  />
                </button>
              </div>
            ))}
          </div>
          
          {/* Side Content */}
          <div className="text-right">
            <div className="inline-block">
              <div className="space-y-4">
                <div className="bg-kimovil-navy px-6 py-3 rounded-full">
                  <span className="text-white font-medium">Tecnologia</span>
                </div>
                <div className="bg-kimovil-navy px-6 py-3 rounded-full">
                  <span className="text-white font-medium">para o</span>
                </div>
                <div className="bg-kimovil-navy px-6 py-3 rounded-full">
                  <span className="text-white font-medium">mercado</span>
                </div>
                <div className="bg-kimovil-navy px-6 py-3 rounded-full">
                  <span className="text-white font-medium">imobiliário,</span>
                </div>
                <div className="bg-kimovil-purple px-6 py-3 rounded-full">
                  <span className="text-white font-medium">com <span className="font-bold">KIMOVIL</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTASection