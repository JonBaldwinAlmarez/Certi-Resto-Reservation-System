import { NavLink } from "react-router-dom"

const Navbar = () => {
  const links = [
    { to: "/", label: "Home" },
    { to: "/new", label: "New Reservation" },
    { to: "/manage", label: "Manage" },
  ]

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <NavLink to="/" className="text-lg font-semibold text-slate-900">
          Certi Resto
        </NavLink>

        <div className="flex gap-4">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm transition ${isActive ? "font-semibold text-amber-600" : "text-slate-600 hover:text-slate-900"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar