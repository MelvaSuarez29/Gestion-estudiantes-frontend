package ec.edu.epn.gestion_estudiantes.controller;

import ec.edu.epn.gestion_estudiantes.dto.EstudianteRequest;
import ec.edu.epn.gestion_estudiantes.entity.Estudiante;
import ec.edu.epn.gestion_estudiantes.service.EstudianteService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/estudiantes")
public class EstudianteController {

    private final EstudianteService service;

    public EstudianteController(EstudianteService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> registrar(@Valid @RequestBody EstudianteRequest request) {
        Estudiante estudiante = service.registrar(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of(
                        "mensaje", "Estudiante registrado correctamente",
                        "estudiante", estudiante
                ));
    }
}
