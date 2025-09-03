import casinoChips from "/lovable-uploads/94d8f0c9-33aa-48d9-b359-5fd450bedf15.png"

const AntiGamblingSection = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${casinoChips})` }}
      >
        <div className="absolute inset-0 bg-kimovil-dark/80"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="bg-kimovil-navy/90 backdrop-blur-sm rounded-lg px-8 py-12">
          <h2 className="text-3xl lg:text-4xl font-light text-white leading-tight">
            Pare de apostar em sistemas aleatórios que não levam à{" "}
            <span className="text-kimovil-purple">solução que você busca.</span>
          </h2>
        </div>
      </div>
    </section>
  )
}

export default AntiGamblingSection