// Se modifica únicamente el borrador que la interfaz va a guardar.
export function registrarIngreso(tickets, evento, codigo) {
  const clave = codigo.trim().toUpperCase()
  const ticket = tickets.find(t => t.eventId === evento && t.code.toUpperCase() === clave)
  if (!ticket) return {error: 'El código no corresponde a este evento.'}
  if (ticket.checkedIn) return {error: 'Esta entrada ya se utilizó. Se rechazó el segundo ingreso.'}
  ticket.checkedIn = true
  return {ticket}
}
