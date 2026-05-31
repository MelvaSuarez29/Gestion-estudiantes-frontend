import { useState } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import type { EstudianteRequest } from '../types'

type FormErrors = Partial<Record<keyof EstudianteRequest, string>>

const initialForm: EstudianteRequest = {
  nombre: '',
  apellido: '',
  paisNacimiento: '',
  ciudadNacimiento: '',
  cedula: '',
  fechaNacimiento: '',
  direccion: '',
  telefono: '',
}

function validarCedulaEcuatoriana(cedula: string): boolean {
  if (!/^\d{10}$/.test(cedula)) return false
  const coeficientes = [2, 1, 2, 1, 2, 1, 2, 1, 2]
  let suma = 0
  for (let i = 0; i < coeficientes.length; i++) {
    let valor = parseInt(cedula.charAt(i)) * coeficientes[i]
    suma += valor >= 10 ? valor - 9 : valor
  }
  const digitoVerificador = parseInt(cedula.charAt(9))
  const residuo = suma % 10
  const resultado = residuo === 0 ? 0 : 10 - residuo
  return resultado === digitoVerificador
}

export default function EstudianteForm() {
  const [form, setForm] = useState<EstudianteRequest>({ ...initialForm })
  const [errors, setErrors] = useState<FormErrors>({})
  const [success, setSuccess] = useState('')
  const [apiError, setApiError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const set = (field: keyof EstudianteRequest, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validate = (): FormErrors => {
    const errs: FormErrors = {}
    const fields: (keyof EstudianteRequest)[] = [
      'nombre', 'apellido', 'paisNacimiento', 'ciudadNacimiento',
      'cedula', 'fechaNacimiento', 'direccion', 'telefono',
    ]
    for (const f of fields) {
      if (!form[f].trim()) {
        errs[f] = 'Este campo es obligatorio'
      }
    }
    if (form.cedula) {
      if (!/^\d{10}$/.test(form.cedula)) {
        errs.cedula = 'La cédula debe tener 10 dígitos'
      } else if (!validarCedulaEcuatoriana(form.cedula)) {
        errs.cedula = 'La cédula ingresada no es válida'
      }
    }
    if (form.fechaNacimiento) {
      const d = new Date(form.fechaNacimiento)
      if (d > new Date()) {
        errs.fechaNacimiento = 'La fecha de nacimiento no puede ser una fecha futura'
      }
    }
    if (form.telefono && !/^\d{7,}$/.test(form.telefono)) {
      errs.telefono = 'Ingrese un número de teléfono válido'
    }
    return errs
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSuccess('')
    setApiError('')

    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setSubmitting(true)
    try {
      const res = await fetch('http://localhost:8080/api/estudiantes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSuccess('Estudiante registrado correctamente')
        setForm({ ...initialForm })
      } else if (res.status === 409) {
        const data = await res.json()
        setApiError(data.error || 'Ya existe un estudiante registrado con ese número de documento')
      } else {
        const data = await res.json()
        setApiError(data.error || 'Error al registrar el estudiante')
      }
    } catch {
      setApiError('No se pudo conectar con el servidor. Intente nuevamente.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="epn-form" onSubmit={handleSubmit} noValidate>
      {success && <div className="epn-success">{success}</div>}
      {apiError && <div className="epn-error">{apiError}</div>}

      <div className="epn-grid">
        <div>
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            className={`epn-input${errors.nombre ? ' error' : ''}`}
            value={form.nombre}
            onChange={e => set('nombre', e.target.value)}
          />
          {errors.nombre && <div className="field-error">{errors.nombre}</div>}
        </div>

        <div>
          <label htmlFor="apellido">Apellido</label>
          <input
            id="apellido"
            className={`epn-input${errors.apellido ? ' error' : ''}`}
            value={form.apellido}
            onChange={e => set('apellido', e.target.value)}
          />
          {errors.apellido && <div className="field-error">{errors.apellido}</div>}
        </div>

        <div>
          <label htmlFor="paisNacimiento">País de nacimiento</label>
          <input
            id="paisNacimiento"
            className={`epn-input${errors.paisNacimiento ? ' error' : ''}`}
            value={form.paisNacimiento}
            onChange={e => set('paisNacimiento', e.target.value)}
          />
          {errors.paisNacimiento && <div className="field-error">{errors.paisNacimiento}</div>}
        </div>

        <div>
          <label htmlFor="ciudadNacimiento">Ciudad de nacimiento</label>
          <input
            id="ciudadNacimiento"
            className={`epn-input${errors.ciudadNacimiento ? ' error' : ''}`}
            value={form.ciudadNacimiento}
            onChange={e => set('ciudadNacimiento', e.target.value)}
          />
          {errors.ciudadNacimiento && <div className="field-error">{errors.ciudadNacimiento}</div>}
        </div>

        <div>
          <label htmlFor="cedula">Cédula</label>
          <input
            id="cedula"
            className={`epn-input${errors.cedula ? ' error' : ''}`}
            value={form.cedula}
            onChange={e => set('cedula', e.target.value)}
            maxLength={10}
          />
          {errors.cedula && <div className="field-error">{errors.cedula}</div>}
        </div>

        <div>
          <label htmlFor="fechaNacimiento">Fecha de nacimiento</label>
          <DatePicker
            id="fechaNacimiento"
            className={`epn-input${errors.fechaNacimiento ? ' error' : ''}`}
            selected={form.fechaNacimiento ? new Date(form.fechaNacimiento) : null}
            onChange={date =>
              set('fechaNacimiento', date ? date.toISOString().split('T')[0] : '')
            }
            dateFormat="dd/MM/yyyy"
            placeholderText="dd/mm/aaaa"
            maxDate={new Date()}
          />
          {errors.fechaNacimiento && <div className="field-error">{errors.fechaNacimiento}</div>}
        </div>

        <div>
          <label htmlFor="direccion">Dirección</label>
          <input
            id="direccion"
            className={`epn-input${errors.direccion ? ' error' : ''}`}
            value={form.direccion}
            onChange={e => set('direccion', e.target.value)}
          />
          {errors.direccion && <div className="field-error">{errors.direccion}</div>}
        </div>

        <div>
          <label htmlFor="telefono">Teléfono</label>
          <input
            id="telefono"
            className={`epn-input${errors.telefono ? ' error' : ''}`}
            value={form.telefono}
            onChange={e => set('telefono', e.target.value)}
          />
          {errors.telefono && <div className="field-error">{errors.telefono}</div>}
        </div>

        <div className="form-actions">
          <button type="submit" className="epn-btn" disabled={submitting}>
            {submitting ? 'Registrando...' : 'Registrar Estudiante'}
          </button>
        </div>
      </div>
    </form>
  )
}
