export interface EstudianteRequest {
  nombre: string
  apellido: string
  paisNacimiento: string
  ciudadNacimiento: string
  cedula: string
  fechaNacimiento: string
  direccion: string
  telefono: string
}

export interface ApiResponse {
  mensaje: string
  estudiante?: EstudianteRequest
  error?: string
}
