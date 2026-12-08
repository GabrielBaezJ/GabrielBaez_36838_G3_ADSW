package fachada;

import datos.RepositorioEstudiante;
import modelo.Estudiante;
import logica.ControlEstudiante;
import logica.OperacionesEstudiante;
import logica.ResultadoOperacion;
import logica.ReporteEstudiantes;
import decorador.AuditoriaDecorator;
import decorador.RegistroAuditoria;
import java.util.List;

public class EstudiantesFacade implements OperacionesEstudiante {

    private final OperacionesEstudiante operaciones;
    private final AuditoriaDecorator auditoria;
    private final ReporteEstudiantes reporte;

    // Constructor
    public EstudiantesFacade() {

        RepositorioEstudiante repositorio =
                new RepositorioEstudiante();

        ControlEstudiante control =
                new ControlEstudiante(repositorio);

        this.auditoria = new AuditoriaDecorator(control);

        this.operaciones = auditoria;

        this.reporte = new ReporteEstudiantes();
    }

    // RF-01: Registrar estudiante
    @Override
    public ResultadoOperacion agregarEstudiante(
            String id, String nombre, String edad) {

        return operaciones.agregarEstudiante(
                id, nombre, edad);
    }

    // RF-02: Actualizar estudiante
    @Override
    public ResultadoOperacion actualizarEstudiante(
            String id, String nombre, String edad) {

        return operaciones.actualizarEstudiante(
                id, nombre, edad);
    }

    // RF-03: Eliminar estudiante
    @Override
    public ResultadoOperacion eliminarEstudiante(String id) {

        return operaciones.eliminarEstudiante(id);
    }

    // RF-04: Listar estudiantes
    @Override
    public List<Estudiante> listarTodos() {

        return operaciones.listarTodos();
    }

    // Generar reporte utilizando Composite
    public String generarReporte() {

        List<Estudiante> estudiantes =
                operaciones.listarTodos();

        return reporte.generarReporte(estudiantes);
    }

    // Obtener historial utilizando Decorator
    public List<RegistroAuditoria> obtenerHistorial() {

        return auditoria.obtenerHistorial();
    }
}