
// Exportamos este componente como página de Next.js
export default function Contacto() {
    return (
      <div className="max-w-2xl mx-auto p-6">
        {/* Título principal */}
        <h1 className="text-3xl font-bold mb-4">Contacto</h1>
        <p className="text-gray-600 mb-6">
          Déjanos un mensaje y te responderemos pronto.
        </p>
  
        {/* Formulario */}
        <form className="space-y-4">
          {/* Campo nombre */}
          <div>
            <label className="block text-sm font-medium">Nombre</label>
            <input
              type="text"
              className="w-full border rounded-lg p-2 mt-1"
              placeholder="Escribe tu nombre"
            />
          </div>
  
          {/* Campo email */}
          <div>
            <label className="block text-sm font-medium">Correo</label>
            <input
              type="email"
              className="w-full border rounded-lg p-2 mt-1"
              placeholder="tucorreo@ejemplo.com"
            />
          </div>
  
          {/* Campo mensaje */}
          <div>
            <label className="block text-sm font-medium">Mensaje</label>
            <textarea
              className="w-full border rounded-lg p-2 mt-1"
              rows={4}
              placeholder="Escribe tu mensaje"
            ></textarea>
          </div>
  
          {/* Botón enviar */}
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Enviar
          </button>
        </form>
      </div>
    );
  }
  