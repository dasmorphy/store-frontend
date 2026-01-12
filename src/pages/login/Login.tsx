import { LoginForm } from "../../components/forms/login/LoginForm";

export function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg mx-auto flex items-center justify-center shadow-lg">
              <span className="text-2xl font-bold text-white">SM</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">StoreManager</h1>
          <p className="text-gray-600">Gestiona tu tienda de forma inteligente</p>
        </div>

        {/* Card with Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <LoginForm />
        </div>

        {/* Footer Links */}
        <div className="mt-8 flex justify-center gap-6 text-sm">
          <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
            Términos de uso
          </a>
          <span className="text-gray-300">•</span>
          <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
            Privacidad
          </a>
          <span className="text-gray-300">•</span>
          <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
            Soporte
          </a>
        </div>
      </div>
    </div>
  );
}
