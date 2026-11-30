import React from 'react'

export default function Button({ text, handleClick, disabled = false }) {
  const onClick = (e) => {
    e.preventDefault()
    if (disabled) return
    handleClick()
  }

  const stateClasses = disabled
    ? 'o-30 gray'
    : 'black bg-animate hover-bg-black hover-white pointer'

  return (
    <a
      href="#"
      className={`f5 no-underline inline-flex items-center pa3 ba border-box mr4 ${stateClasses}`}
      onClick={onClick}
      aria-disabled={disabled}
      style={disabled ? { cursor: 'not-allowed' } : undefined}
    >
      <span className="pl1">{text}</span>
    </a>
  )
}