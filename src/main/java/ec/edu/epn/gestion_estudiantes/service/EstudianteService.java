package ec.edu.epn.gestion_estudiantes.service;

import ec.edu.epn.gestion_estudiantes.dto.EstudianteRequest;
import ec.edu.epn.gestion_estudiantes.entity.Estudiante;
import ec.edu.epn.gestion_estudiantes.exception.DuplicadoCedulaException;
import ec.edu.epn.gestion_estudiantes.repository.EstudianteRepository;
import org.springframework.stereotype.Service;

@Service
public class EstudianteService {

    private final EstudianteRepository repository;

    public EstudianteService(EstudianteRepository repository) {
        this.repository = repository;
    }

    public Estudiante registrar(EstudianteRequest request) {
        if (repository.existsByCedula(request.getCedula())) {
            throw new DuplicadoCedulaException(
                    "Ya existe un estudiante registrado con ese número de documento"
            );
        }
        validarCedulaEcuatoriana(request.getCedula());

        Estudiante estudiante = new Estudiante();
        estudiante.setNombre(request.getNombre());
        estudiante.setApellido(request.getApellido());
        estudiante.setPaisNacimiento(request.getPaisNacimiento());
        estudiante.setCiudadNacimiento(request.getCiudadNacimiento());
        estudiante.setCedula(request.getCedula());
        estudiante.setFechaNacimiento(request.getFechaNacimiento());
        estudiante.setDireccion(request.getDireccion());
        estudiante.setTelefono(request.getTelefono());

        return repository.save(estudiante);
    }

    private void validarCedulaEcuatoriana(String cedula) {
        int[] coeficientes = {2, 1, 2, 1, 2, 1, 2, 1, 2};
        int suma = 0;

        for (int i = 0; i < coeficientes.length; i++) {
            int valor = Character.getNumericValue(cedula.charAt(i)) * coeficientes[i];
            suma += (valor >= 10) ? valor - 9 : valor;
        }

        int digitoVerificador = Character.getNumericValue(cedula.charAt(9));
        int residuo = suma % 10;
        int resultado = (residuo == 0) ? 0 : 10 - residuo;

        if (resultado != digitoVerificador) {
            throw new DuplicadoCedulaException("La cédula ingresada no es válida");
        }
    }
}
