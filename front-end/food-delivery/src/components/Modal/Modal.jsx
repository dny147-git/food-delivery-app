import React, { useEffect, useRef } from "react"
import { createPortal } from "react-dom"

const Modal = ({ open, children, onClose }) => {
  const dialog = useRef()

  useEffect(() => {
    if (open) {
      dialog.current.showModal()
    } else {
      dialog.current.close()
    }
  }, [open])

  return createPortal(
    <dialog
      ref={dialog}
      onClose={onClose}
      className="fixed z-2 top-[50%] translate-y-[-50%] left-[50%] translate-x-[-50%]
       backdrop:bg-black/60 p-0 border-none rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.26)]
     h-[full] animate-slide-down-fade-in open:opacity-100 open:scale-100 bg-transparent"
    >
      {open ? children : null}
    </dialog>,
    document.getElementById("modal")
  )
}

export default Modal
