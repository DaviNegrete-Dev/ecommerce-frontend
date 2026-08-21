import menuItems from "../constants/menuItems"
import NavItem from "./NavItem"
import { useState } from 'react'

import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

import'./LogoutButton.scss'

const Navbar = () => {
  const [activeItem, setActiveItem] = useState(null)

  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleItemClick = (item) => {
    setActiveItem(item)
  }

  const visibleMenuItems = isAuthenticated
    ? menuItems
    : menuItems.filter(item => item.ruta !== '/alta')

  const handleLogout = () => {
    logout()
    setActiveItem(null)
    navigate('/login')
  }

  return (
    <nav className="nav-bar">
      <ul className="nav-bar__nav-list">

        {
          visibleMenuItems.map(item => (
            <NavItem
              item={item}
              key={item.id}
              activeItem={activeItem}
              handleItemClick={handleItemClick}
            />
          ))
        }

        {
          !isAuthenticated && (
            <NavItem
              item={{
                id: 6,
                nombre: 'Admin Login',
                ruta: '/login'
              }}
              activeItem={activeItem}
              handleItemClick={handleItemClick}
            />
          )
        }

        {
          isAuthenticated && (
            <li className="nav-bar__nav-item">
              <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          )
        }

      </ul>
    </nav>
  )
}

export default Navbar
