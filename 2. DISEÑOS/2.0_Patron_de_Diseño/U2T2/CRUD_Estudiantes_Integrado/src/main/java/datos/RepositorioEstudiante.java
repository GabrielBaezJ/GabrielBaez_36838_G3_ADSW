package datos;

import modelo.Estudiante;
import java.util.ArrayList;
import java.util.List;

public class RepositorioEstudiante {

    private final List<Estudiante> estudiantes;

    // Constructor
    public RepositorioEstudiante() {
        estudiantes = new ArrayList<>();
    }

    // Registrar estudiante
    public void guardar(Estudiante estudiante) {
        estudiantes.add(estudiante);
    }

    // Buscar estudiante por ID
    public Estudiante buscarPorId(String id) {

        for (Estudiante estudiante : estudiantes) {

            if (estudiante.getId().equals(id)) {
                return estudiante;
            }
        }

        return null;
    }

    // Actualizar estudiante
    public boolean actualizar(Estudiante estudiante) {

        Estudiante existente = buscarPorId(estudiante.getId());

        if (existente != null) {
            existente.setNombre(estudiante.getNombre());
            existente.setEdad(estudiante.getEdad());

            return true;
        }

        return false;
    }

    // Eliminar estudiante
    public boolean eliminar(String id) {

        Estudiante estudiante = buscarPorId(id);

        if (estudiante != null) {
            return estudiantes.remove(estudiante);
        }

        return false;
    }

    // Listar todos los estudiantes
    public List<Estudiante> listarTodos() {
        return new ArrayList<>(estudiantes);
    }

    // Verificar si existe un estudiante
    public boolean existe(String id) {
        return buscarPorId(id) != null;
    }
}