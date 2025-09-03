import { Zap, Clock, Users } from "lucide-react"

const stats = [
  {
    icon: Zap,
    percentage: "80%",
    label: "Aumento de produtividade"
  },
  {
    icon: Clock,
    percentage: "95%",
    label: "Economia mensal de tempo"
  },
  {
    icon: Users,
    percentage: "100%",
    label: "Satisfação dos clientes"
  }
]

const StatsSection = () => {
  return (
    <section className="py-20 bg-kimovil-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-white">
            <h2 className="text-4xl lg:text-5xl font-light leading-tight mb-8">
              Somos uma <span className="text-kimovil-purple">empresa de tecnologia</span> aplicada ao 
              setor imobiliário, desenvolvendo 
              <span className="text-kimovil-purple"> ferramentas inteligentes</span> que <span className="text-kimovil-purple">automatizam.</span>
            </h2>
          </div>
          
          {/* Right Content - Stats */}
          <div className="space-y-12">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center space-x-6">
                <div className="flex items-center justify-center w-16 h-16 border-2 border-kimovil-purple rounded-full">
                  <stat.icon className="w-8 h-8 text-kimovil-purple" />
                </div>
                <div className="text-white">
                  <div className="text-4xl font-bold text-kimovil-purple mb-2">
                    {stat.percentage}
                  </div>
                  <div className="text-lg text-gray-300">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Bottom Border */}
        <div className="mt-20 pt-8 border-t border-gray-600"></div>
      </div>
    </section>
  )
}

export default StatsSection