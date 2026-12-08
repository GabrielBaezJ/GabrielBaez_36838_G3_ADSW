package decorador;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class RegistroAuditoria {

    private final LocalDateTime fecha;
    private final String operacion;
    private final String idEstudiante;
    private final boolean exitoso;
    private final String mensaje;

    public RegistroAuditoria(String operacion,
            String idEstudiante, boolean exitoso,
            String mensaje) {

        this.fecha = LocalDateTime.now();
        this.operacion = operacion;
        this.idEstudiante = idEstudiante;
        this.exitoso = exitoso;
        this.mensaje = mensaje;
    }

    public LocalDateTime getFecha() {
        return fecha;
    }

    public String getFechaFormateada() {
        DateTimeFormatter formato =
                DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm:ss");

        return fecha.format(formato);
    }

    public String getOperacion() {
        return operacion;
    }

    public String getIdEstudiante() {
        return idEstudiante;
    }

    public boolean isExitoso() {
        return exitoso;
    }

    public String getMensaje() {
        return mensaje;
    }
}