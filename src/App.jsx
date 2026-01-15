import { useState } from "react";
import fotoRony from "./assets/Foto-RonyTorres.jpg";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
        <nav className="mx-auto max-w-6xl px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="text-lg font-bold tracking-tight">
              Rony<span className="text-blue-600">Dev</span>
            </a>

            {/* Links Desktop */}
            <ul className="hidden md:flex items-center gap-6 text-sm">
              <li>
                <a className="hover:text-blue-600" href="#inicio">
                  Inicio
                </a>
              </li>
              <li>
                <a className="hover:text-blue-600" href="#skills">
                  Skills
                </a>
              </li>
              <li>
                <a className="hover:text-blue-600" href="#proyectos">
                  Proyectos
                </a>
              </li>
              <li>
                <a className="hover:text-blue-600" href="#contacto">
                  Contacto
                </a>
              </li>
            </ul>

            {/* Botón Mobile */}
            <button
              className="md:hidden rounded-lg px-3 py-2 hover:bg-gray-100"
              onClick={() => setOpen(!open)}
              aria-label="Abrir menú"
            >
              ☰
            </button>
          </div>

          {/* Menu Mobile */}
          {open && (
            <div className="md:hidden mt-3 rounded-xl border bg-white p-3">
              <ul className="flex flex-col gap-2 text-sm">
                <li>
                  <a className="block rounded-lg px-3 py-2 hover:bg-gray-100" href="#inicio">
                    Inicio
                  </a>
                </li>
                <li>
                  <a className="block rounded-lg px-3 py-2 hover:bg-gray-100" href="#skills">
                    Skills
                  </a>
                </li>
                <li>
                  <a className="block rounded-lg px-3 py-2 hover:bg-gray-100" href="#proyectos">
                    Proyectos
                  </a>
                </li>
                <li>
                  <a className="block rounded-lg px-3 py-2 hover:bg-gray-100" href="#contacto">
                    Contacto
                  </a>
                </li>
              </ul>
            </div>
          )}
        </nav>
      </header>

      {/* HERO */}
      <section id="inicio" className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm text-blue-600 font-semibold">
              Portafolio personal
            </p>

            <h1 className="mt-2 text-4xl font-extrabold leading-tight md:text-5xl">
              Hola, soy{" "}
              <span className="text-blue-600">Ing. Rony Torres</span>
            </h1>

            <p className="mt-4 text-gray-600">
              Desarrollador en formación con enfoque en{" "}
              <b>C# (.NET)</b> y <b>React + Tailwind</b>. Me gusta crear
              aplicaciones modernas, limpias y funcionales.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#proyectos"
                className="rounded-xl bg-blue-600 px-5 py-3 text-white font-medium hover:bg-blue-700"
              >
                Ver proyectos
              </a>

              <a
                href="#contacto"
                className="rounded-xl border px-5 py-3 font-medium hover:bg-gray-100"
              >
                Contáctame
              </a>
            </div>
          </div>

          {/* Tarjeta derecha */}
         <div className="rounded-2xl border bg-white p-6 shadow-sm flex flex-col items-center text-center">
            <img
              src={fotoRony}
              alt="Foto de Ing. Rony Torres"
              className="w-32 h-32 rounded-full object-cover border-4 border-blue-600 shadow"
            />

            <h2 className="mt-4 text-lg font-bold">Ing. Rony Torres</h2>
            <p className="text-sm text-gray-600">C# | React | Tailwind</p>

            <ul className="mt-4 space-y-2 text-gray-700 text-sm text-left w-full">
              <li>💻 C#  / .NET (consola, WinForms, Web API)</li>
              <li>💻 Php / Laravel (PDO, Web API)</li>
              <li>🧠 POO, SQL Server, ADO.NET</li>
              <li>🎨 React + Tailwind (Frontend moderno)</li>
              <li>📊 BI, dashboards y sistemas empresariales</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="mx-auto max-w-6xl px-4 pb-14">
        <h2 className="text-2xl font-bold">Skills</h2>
        <p className="mt-2 text-gray-600">
          Tecnologías que estoy usando y aprendiendo.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {[
            "C# / .NET",
            "SQL Server",
            "POO / Arquitectura en capas",
            "React",
            "TailwindCSS",
            "Git / GitHub",
          ].map((skill) => (
            <div
              key={skill}
              className="rounded-2xl border bg-white p-4 shadow-sm hover:shadow-md transition"
            >
              <p className="font-semibold">{skill}</p>
              <p className="mt-1 text-sm text-gray-600">
                En práctica constante ✅
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PROYECTOS */}
      <section id="proyectos" className="mx-auto max-w-6xl px-4 pb-14">
        <h2 className="text-2xl font-bold">Proyectos</h2>
        <p className="mt-2 text-gray-600">
          Algunos proyectos que estoy construyendo.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Inventario (Consola C#)",
              desc: "CRUD de productos + stock, en capas.",
            },
            {
              title: "Sistema de Ventas (C# + SQL)",
              desc: "Registro de productos, clientes y ventas.",
            },
            {
              title: "Portafolio React + Tailwind",
              desc: "Página responsive con diseño moderno.",
            },
          ].map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border bg-white p-5 shadow-sm hover:shadow-md transition"
            >
              <h3 className="font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{p.desc}</p>

              <button className="mt-4 rounded-xl bg-gray-900 px-4 py-2 text-white hover:bg-black">
                Ver más
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="mx-auto max-w-6xl px-4 pb-14">
        <h2 className="text-2xl font-bold">Contacto</h2>
        <p className="mt-2 text-gray-600">
          ¿Quieres conversar o colaborar? Escríbeme.
        </p>

        <div className="mt-6 rounded-2xl border bg-white p-6 shadow-sm">
          <form className="grid gap-4 md:grid-cols-2">
            <input
              className="rounded-xl border p-3 outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Tu nombre"
            />
            <input
              className="rounded-xl border p-3 outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Tu correo"
            />
            <textarea
              className="md:col-span-2 rounded-xl border p-3 outline-none focus:ring-2 focus:ring-blue-600"
              rows="4"
              placeholder="Escribe tu mensaje..."
            />
            <button
              type="button"
              className="md:col-span-2 rounded-xl bg-blue-600 px-5 py-3 text-white font-medium hover:bg-blue-700"
            >
              Enviar mensaje
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-gray-600">
          © {new Date().getFullYear()} Ing. Rony Torres — Portafolio React + Tailwind ✅
        </div>
      </footer>
    </div>
  );
}

