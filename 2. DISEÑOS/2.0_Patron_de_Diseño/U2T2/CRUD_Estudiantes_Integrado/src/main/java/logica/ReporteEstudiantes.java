package logica;

import composite.ColeccionEstudiantes;
import composite.EstudianteIndividual;
import modelo.Estudiante;
import java.util.List;

public class ReporteEstudiantes {

    public ColeccionEstudiantes construirColeccion(
            List<Estudiante> estudiantes) {

        ColeccionEstudiantes todos =
                new ColeccionEstudiantes(
                        "Todos los estudiantes");

        ColeccionEstudiantes mayores =
                new ColeccionEstudiantes(
                        "Mayores de edad");

        ColeccionEstudiantes menores =
                new ColeccionEstudiantes(
                        "Menores de edad");

        for (Estudiante estudiante : estudiantes) {

            EstudianteIndividual individual =
                    new EstudianteIndividual(estudiante);

            if (estudiante.getEdad() >= 18) {

                mayores.agregar(individual);

            } else {

                menores.agregar(individual);
            }
        }

        todos.agregar(mayores);
        todos.agregar(menores);

        return todos;
    }

    public String generarReporte(
            List<Estudiante> estudiantes) {

        ColeccionEstudiantes todos =
                construirColeccion(estudiantes);

        StringBuilder reporte = new StringBuilder();

        reporte.append("REPORTE DE ESTUDIANTES\n");
        reporte.append("========================\n");

        reporte.append("Total de estudiantes: ")
                .append(todos.contarEstudiantes())
                .append("\n");

        reporte.append("Mayores de edad: ")
                .append(todos.contarMayoresEdad())
                .append("\n");

        reporte.append("Menores de edad: ")
                .append(todos.contarMenoresEdad())
                .append("\n\n");

        reporte.append("DETALLE DE ESTUDIANTES\n");
        reporte.append("========================\n");

        reporte.append(todos.mostrarInformacion());

        return reporte.toString();
    }
}