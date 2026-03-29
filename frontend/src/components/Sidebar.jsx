import {
  Home,
  Users,
  Package,
  ShoppingCart,
  FileText,
  Settings,
  ChevronFirst,
  Package2
} from "lucide-react"
import { useState } from "react"

export default function Sidebar({ active, onNavigate }) {

  const [expanded, setExpanded] = useState(true)

  const menus = [
    { name: "Dashboard", icon: Home },
    { name: "Stocks", icon: Package2},
    { name: "Cashier", icon: ShoppingCart },
    { name: "Vendors", icon: Users },
    { name: "Products", icon: Package },
    { name: "Reports", icon: FileText },
    { name: "Settings", icon: Settings },
  ]

  return (
    <aside
      className={`h-screen sticky top-0 glass shadow-sm
      transition-all duration-300
      ${expanded ? "w-64" : "w-20"}`}
    >
      <nav className="h-full flex flex-col">

        {/* HEADER */}
        <div className="flex items-center justify-between p-4">

          <h3
            className={`font-semibold whitespace-nowrap overflow-hidden
            transition-all
            ${expanded ? "w-auto opacity-100" : "w-0 opacity-0"}`}
          >
            RIN Cashier
          </h3>

          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1.5 rounded-lg hover:bg-indigo-100"
          >
            <ChevronFirst
              className={`transition-transform ${!expanded && "rotate-180"}`}
            />
          </button>

        </div>

        {/* MENU */}
        <ul className="flex-1 px-2">

          {menus.map((menu) => {
            const Icon = menu.icon
            const isActive = active === menu.name

            return (
              <li
                key={menu.name}
                onClick={() => onNavigate(menu.name)}
                className={`relative flex items-center
                h-12 rounded-md cursor-pointer
                transition-all
                ${isActive ? "bg-indigo-200" : "hover:bg-indigo-100"}`}
              >

                {/* ACTIVE BAR */}
                {isActive && (
                  <div className="absolute left-0 w-1 h-6 bg-blue-500 rounded-r"/>
                )}

                {/* ICON */}
                <div className="flex items-center justify-center w-12">
                  <Icon size={22} />
                </div>

                {/* LABEL */}
                <span
                  className={`whitespace-nowrap overflow-hidden
                  transition-all duration-200
                  ${expanded ? "opacity-100 ml-2" : "opacity-0 w-0"}`}
                >
                  {menu.name}
                </span>

                {/* TOOLTIP */}
                {!expanded && (
                  <span
                    className="
                    absolute left-full ml-3
                    px-2 py-1 rounded-md
                    bg-indigo-800 text-white text-sm
                    opacity-0 group-hover:opacity-100
                    pointer-events-none
                    "
                  >
                    {menu.name}
                  </span>
                )}

              </li>
            )
          })}

        </ul>

      </nav>
    </aside>
  )
}