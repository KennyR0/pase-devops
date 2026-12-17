import {test} from 'node:test'
import assert from 'node:assert/strict'
import {registrarIngreso} from './acceso.js'
import {example} from './server/domain.mjs'

test('Un QR permite un solo ingreso aunque cambien las mayúsculas', () => {
  const {tickets} = structuredClone(example)
  const primero = registrarIngreso(tickets, 'e1', 'EJEMPLO-01')
  assert.equal(primero.ticket.checkedIn, true)
  const segundo = registrarIngreso(tickets, 'e1', ' ejemplo-01 ')
  assert.match(segundo.error, /segundo ingreso/)
  assert.equal(segundo.ticket, undefined)
  assert.equal(tickets.filter(t => t.checkedIn).length, 1)
})

test('Un evento ajeno o un código inexistente no consumen la entrada', () => {
  const {tickets} = structuredClone(example)
  assert.ok(registrarIngreso(tickets, 'e2', 'EJEMPLO-01').error)
  assert.ok(registrarIngreso(tickets, 'e1', 'DESCONOCIDO').error)
  assert.deepEqual(tickets, example.tickets)
})
