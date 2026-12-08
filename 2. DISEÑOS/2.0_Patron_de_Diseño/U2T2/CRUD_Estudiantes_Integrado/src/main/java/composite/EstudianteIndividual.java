package composite;

import modelo.Estudiante;

public class EstudianteIndividual
        implements ComponenteEstudiante {

    private final Estudiante estudiante;

    public EstudianteIndividual(Estudiante estudiante) {
        this.estudiante = estudiante;
    }

    @Override
    public int contarEstudiantes() {
        return 1;
    }

    @Override
    public int contarMayoresEdad() {

        if (estudiante.getEdad() >= 18) {
            return 1;
        }

        return 0;
    }

    @Override
    public int contarMenoresEdad() {

        if (estudiante.getEdad() < 18) {
            return 1;
        }

        return 0;
    }

    @Override
    public String mostrarInformacion() {

        return estudiante.getId() + " - "
                + estudiante.getNombre() + " - "
                + estudiante.getEdad() + " años";
    }
}