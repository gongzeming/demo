import { FC, ReactNode } from 'react'
import './style.css'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  width: number
  height: number
  children: ReactNode
}

const Modal: FC<ModalProps> = ({ isOpen, onClose, title, width, height, children }) => {
  if (!isOpen) return null

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ width: `${width}px`, height: `${height}px` }}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  )
}

export default Modal
