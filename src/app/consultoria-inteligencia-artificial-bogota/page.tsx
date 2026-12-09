import Link from "next/link";

const sections = [
  {
    title: "Servicios de consultoría en IA",
    description: "Consultoría estratégica, automatización de procesos, chatbots y agentes de IA, y software a la medida, con enfoque en retorno de inversión medible.",
    href: "/admin/contenido",
    icon: "edit_note",
  },
  {
    title: "Logo",
    description: "Cambiar el logo del sitio en navbar y footer",
    href: "/admin/logo",
    icon: "image",
  },
  {
    title: "Enlaces legales",
    description: "Consulta nuestras políticas legales y de privacidad",
    href: "/admin/footer",
    icon: "link",
  },
  {
    title: "Proyectos de IA para empresas",
    description: "Conoce cómo hemos implementado IA en empresas de fintech, e-commerce, retail y servicios",
    href: "/admin/cases",
    icon: "work",
  },
  {
    title: "Blog",
    description: "Importar y actualizar la copia de los artículos de HubSpot",
    href: "/admin/blog",
    icon: "article",
  },
  {
    title: "Chat",
    description: "Configurar el chat flotante del sitio",
    href: "/admin/chat",
    icon: "chat",
  },
  {
    title: "Usuarios",
    description: "Gestionar accesos al panel de administración",
    href: "/admin/users",
    icon: "people",
  },
];

export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
          Consultoría de inteligencia artificial en Bogotá
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Altotráfico es una consultoría de inteligencia artificial con sede en Bogotá. Ayudamos a empresas B2B medianas y grandes de Colombia a implementar modelos de lenguaje y automatizaciones que resuelven problemas reales y optimizan sus procesos.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md hover:border-gray-300 transition-all group"
          >
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <span className="material-icons text-primary">
                {section.icon}
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">
              {section.title}
            </h3>
            <p className="text-sm text-gray-500">{section.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
