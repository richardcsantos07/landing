import { HeroButton } from "@/components/ui/hero-button"
import buildingHero from "/lovable-uploads/79e8d9e3-125b-4802-a20e-a1cadc4a11bd.png"

const HeroSection = () => {
  return (
    <section className="min-h-screen bg-kimovil-dark flex items-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="text-white space-y-8">
          <h1 className="text-5xl lg:text-6xl font-light leading-tight">
            <span className="text-kimovil-purple">Simplifique</span> sua gestão
            <br />
            imobiliária.
          </h1>
          
          <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
            Kimovil oferece uma solução completa para gerenciar seu negócio de forma 
            eficiente e intuitiva.
          </p>
          
          <HeroButton>
            SOLICITAR DEMONSTRAÇÃO
          </HeroButton>
          
          <div className="flex items-center space-x-3 pt-8">
            <div className="w-6 h-6 border border-gray-400 flex items-center justify-center">
              <div className="w-3 h-3 border border-gray-400"></div>
            </div>
            <p className="text-gray-400 text-sm">
              Descubra como o Kimovil pode transformar sua gestão.
            </p>
          </div>
        </div>
        
        {/* Right Content - Building Image */}
        <div className="relative">
          <div className="relative">
            <img 
              src={buildingHero}
              alt="Modern building representing real estate management"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection