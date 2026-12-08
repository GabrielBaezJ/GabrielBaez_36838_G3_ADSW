package decorador;

import logica.OperacionesEstudiante;
import logica.ResultadoOperacion;
import java.util.ArrayList;
import java.util.List;

public class AuditoriaDecorator
        extends EstudianteDecorator {

    private final List<RegistroAuditoria> historial;

    public AuditoriaDecorator(
            OperacionesEstudiante componente) {

        super(componente);

        historial = new ArrayList<>();
    }

    // Registrar estudiante con auditoría
    @Override
    public ResultadoOperacion agregarEstudiante(
            String id, String nombre, String edad) {

        ResultadoOperacion resultado =
                super.agregarEstudiante(id, nombre, edad);

        registrarAuditoria("REGISTRO", id, resultado);

        return resultado;
    }

    // Actualizar estudiante con auditoría
    @Override
    public ResultadoOperacion actualizarEstudiante(
            String id, String nombre, String edad) {

        ResultadoOperacion resultado =
                super.actualizarEstudiante(id, nombre, edad);

        registrarAuditoria("ACTUALIZACION", id, resultado);

        return resultado;
    }

    // Eliminar estudiante con auditoría
    @Override
    public ResultadoOperacion eliminarEstudiante(String id) {

        ResultadoOperacion resultado =
                super.eliminarEstudiante(id);

        registrarAuditoria("ELIMINACION", id, resultado);

        return resultado;
    }

    // Guardar operación en el historial
    private void registrarAuditoria(
            String operacion, String id,
            ResultadoOperacion resultado) {

        RegistroAuditoria registro = new RegistroAuditoria(
                operacion,
                id,
                resultado.isExitoso(),
                resultado.getMensaje()
        );

        historial.add(registro);
    }

    // Obtener historial de operaciones
    public List<RegistroAuditoria> obtenerHistorial() {

        return new ArrayList<>(historial);
    }
}