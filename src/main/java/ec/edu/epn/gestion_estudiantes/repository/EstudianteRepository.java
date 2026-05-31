package ec.edu.epn.gestion_estudiantes.repository;

import ec.edu.epn.gestion_estudiantes.entity.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {
    Optional<Estudiante> findByCedula(String cedula);
    boolean existsByCedula(String cedula);
}
