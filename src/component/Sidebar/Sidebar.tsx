import type React from "react"
import type { ReactNode } from "react";
import style from "./Sidebar.module.scss"

type Sidebar = {
  children: React.ReactNode
}

function Sidebar({children}: Sidebar) {
  return (
    <aside className={style.sidebar}>
      {children}
    </aside>
  )
}

export default Sidebar;