package logica;

import modelo.Estudiante;
import java.util.List;

public interface OperacionesEstudiante {

    ResultadoOperacion agregarEstudiante(
            String id, String nombre, String edad);

    ResultadoOperacion actualizarEstudiante(
            String id, String nombre, String edad);

    ResultadoOperacion eliminarEstudiante(String id);

    List<Estudiante> listarTodos();
}