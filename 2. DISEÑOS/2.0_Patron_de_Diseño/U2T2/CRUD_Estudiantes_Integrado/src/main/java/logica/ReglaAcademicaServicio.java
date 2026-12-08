package logica;

import modelo.Estudiante;

public class ReglaAcademicaServicio {

    public ResultadoOperacion validarEliminacion(
            Estudiante estudiante) {

        if (estudiante == null) {
            return new ResultadoOperacion(
                    false, "El estudiante no existe");
        }

        if (estudiante.getEdad() < 18) {
            return new ResultadoOperacion(
                    false,
                    "No se puede eliminar a "
                    + estudiante.getNombre()
                    + " porque es menor de edad");
        }

        return new ResultadoOperacion(
                true, "Eliminación permitida");
    }
}