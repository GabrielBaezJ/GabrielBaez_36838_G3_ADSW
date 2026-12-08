package logica;

import datos.RepositorioEstudiante;
import modelo.Estudiante;
import java.util.ArrayList;
import java.util.List;

public class ControlEstudiante implements OperacionesEstudiante {

    private final RepositorioEstudiante repositorio;
    private final ValidadorEstudiante validador;
    private final ReglaAcademicaServicio reglaAcademica;

    public ControlEstudiante(RepositorioEstudiante repositorio) {

        this.repositorio = repositorio;
        this.validador = new ValidadorEstudiante();
        this.reglaAcademica = new ReglaAcademicaServicio();
    }

    // RF-01: Registrar estudiante
    @Override
    public ResultadoOperacion agregarEstudiante(
            String id, String nombre, String edad) {

        ResultadoOperacion validacion =
                validador.validarDatos(id, nombre, edad);

        if (!validacion.isExitoso()) {
            return validacion;
        }

        if (repositorio.existe(id.trim())) {
            return new ResultadoOperacion(
                    false, "Ya existe un estudiante con ese ID");
        }

        Estudiante estudiante = new Estudiante(
                id.trim(),
                nombre.trim(),
                Integer.parseInt(edad.trim())
        );

        repositorio.guardar(estudiante);

        return new ResultadoOperacion(
                true, "Estudiante registrado correctamente");
    }

    // RF-02: Actualizar estudiante
    @Override
    public ResultadoOperacion actualizarEstudiante(
            String id, String nombre, String edad) {

        ResultadoOperacion validacion =
                validador.validarDatos(id, nombre, edad);

        if (!validacion.isExitoso()) {
            return validacion;
        }

        if (!repositorio.existe(id.trim())) {
            return new ResultadoOperacion(
                    false, "El estudiante no existe");
        }

        Estudiante estudiante = new Estudiante(
                id.trim(),
                nombre.trim(),
                Integer.parseInt(edad.trim())
        );

        repositorio.actualizar(estudiante);

        return new ResultadoOperacion(
                true, "Estudiante actualizado correctamente");
    }

    // RF-03: Eliminar estudiante
    @Override
    public ResultadoOperacion eliminarEstudiante(String id) {

        if (id == null || id.trim().isEmpty()) {
            return new ResultadoOperacion(
                    false, "El ID es obligatorio");
        }

        Estudiante estudiante =
                repositorio.buscarPorId(id.trim());

        ResultadoOperacion validacion =
                reglaAcademica.validarEliminacion(estudiante);

        if (!validacion.isExitoso()) {
            return validacion;
        }

        repositorio.eliminar(id.trim());

        return new ResultadoOperacion(
                true, "Estudiante eliminado correctamente");
    }

    // RF-04: Consultar estudiantes
    @Override
    public List<Estudiante> listarTodos() {

        List<Estudiante> resultado = new ArrayList<>();

        for (Estudiante estudiante : repositorio.listarTodos()) {
            resultado.add(new Estudiante(
                    estudiante.getId(),
                    estudiante.getNombre(),
                    estudiante.getEdad()
            ));
        }

        return resultado;
    }
}