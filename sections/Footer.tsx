const Footer = () => {
  return (
    <footer className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Kimovil */}
          <div>
            <h3 className="text-kimovil-purple text-xl font-semibold mb-4">Kimovil</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Empresa de tecnologia voltada ao setor imobiliário, especializada no 
              desenvolvimento de ferramentas inteligentes para automação de processos.
            </p>
          </div>
          
          {/* Localização */}
          <div>
            <h3 className="text-gray-600 text-lg font-medium mb-4">Localização</h3>
            <p className="text-gray-500 text-sm">
              Kimovil Brasil, São Paulo
            </p>
          </div>
          
          {/* Serviços */}
          <div>
            <h3 className="text-gray-600 text-lg font-medium mb-4">Serviços</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>• Controle de contratos e documentos</li>
              <li>• Gestão financeira simplificada</li>
              <li>• Alertas inteligentes para evitar falhas e atrasos</li>
              <li>• Interface prática e intuitiva para facilitar o dia a dia do usuário</li>
            </ul>
          </div>
          
          {/* Contato */}
          <div>
            <h3 className="text-gray-600 text-lg font-medium mb-4">Contato</h3>
            <p className="text-kimovil-purple text-sm font-medium underline cursor-pointer">
              WhatsApp
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer