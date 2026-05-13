import type { Patologia } from '../types'

export const PATOLOGIAS: Patologia[] = [
  {
    code: 'SRP',
    nombre: 'Sarcoma retroperitoneal',
    nombreCompleto: 'Sarcoma retroperitoneal primario',
    nombreEn: 'Retroperitoneal sarcoma',
    nombreCompletoEn: 'Primary retroperitoneal sarcoma',
    icono: '🔬',
    descripcion: 'Resección multivisceral retroperitoneal',
    descripcionEn: 'Multivisceral retroperitoneal resection',
    color: '#6B3DAA',
    colorClaro: '#F0EBF9',
  },
]

export const getPatologia = (code: string): Patologia | undefined =>
  PATOLOGIAS.find((p) => p.code === code)
