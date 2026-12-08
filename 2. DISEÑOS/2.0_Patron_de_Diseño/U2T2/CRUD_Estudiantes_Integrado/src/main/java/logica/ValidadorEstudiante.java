package logica;

public class ValidadorEstudiante {

    public ResultadoOperacion validarDatos(
            String id, String nombre, String edad) {

        if (id == null || id.trim().isEmpty()) {
            return new ResultadoOperacion(
                    false, "El ID es obligatorio");
        }

        if (nombre == null || nombre.trim().isEmpty()) {
            return new ResultadoOperacion(
                    false, "El nombre es obligatorio");
        }

        if (!nombre.trim().matches("[\\p{L}\\s]+")) {
            return new ResultadoOperacion(
                    false, "El nombre solo debe contener letras y espacios");
        }

        if (edad == null || edad.trim().isEmpty()) {
            return new ResultadoOperacion(
                    false, "La edad es obligatoria");
        }

        try {
            int edadNumerica = Integer.parseInt(edad.trim());

            if (edadNumerica <= 0 || edadNumerica > 120) {
                return new ResultadoOperacion(
                        false, "La edad debe estar entre 1 y 120");
            }

        } catch (NumberFormatException e) {
            return new ResultadoOperacion(
                    false, "La edad debe ser un número entero");
        }

        return new ResultadoOperacion(
                true, "Datos válidos");
    }
}