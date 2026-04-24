import type { ReactNode } from "react"

type ButtonProps = {
  type: 'iconBtn' | 'textBtn'
  text?: string
  icon?: ReactNode
  onClick: () => void
  isActive?: boolean
}

export const Button = ({ type, text, icon, onClick, isActive }: ButtonProps) => {
  const activeClass = isActive ? 'active' : ''
  
  switch (type) {
    case 'iconBtn':
      return <button onClick={onClick} className={`btn icon ${activeClass}`}>{icon}</button>
    case 'textBtn':
      return <button onClick={onClick} className={`btn text ${activeClass}`}>{text}</button>
  }
}