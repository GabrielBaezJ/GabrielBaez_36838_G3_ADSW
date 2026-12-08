package decorador;

import logica.OperacionesEstudiante;
import logica.ResultadoOperacion;
import modelo.Estudiante;
import java.util.List;

public abstract class EstudianteDecorator
        implements OperacionesEstudiante {

    protected final OperacionesEstudiante componente;

    public EstudianteDecorator(
            OperacionesEstudiante componente) {

        this.componente = componente;
    }

    @Override
    public ResultadoOperacion agregarEstudiante(
            String id, String nombre, String edad) {

        return componente.agregarEstudiante(
                id, nombre, edad);
    }

    @Override
    public ResultadoOperacion actualizarEstudiante(
            String id, String nombre, String edad) {

        return componente.actualizarEstudiante(
                id, nombre, edad);
    }

    @Override
    public ResultadoOperacion eliminarEstudiante(String id) {

        return componente.eliminarEstudiante(id);
    }

    @Override
    public List<Estudiante> listarTodos() {

        return componente.listarTodos();
    }
}