package composite;

import java.util.ArrayList;
import java.util.List;

public class ColeccionEstudiantes
        implements ComponenteEstudiante {

    private final String nombre;

    private final List<ComponenteEstudiante> componentes;

    public ColeccionEstudiantes(String nombre) {
        this.nombre = nombre;
        this.componentes = new ArrayList<>();
    }

    // Agregar un componente
    public void agregar(ComponenteEstudiante componente) {
        componentes.add(componente);
    }

    // Retirar un componente de la colección
    public void eliminar(ComponenteEstudiante componente) {
        componentes.remove(componente);
    }

    @Override
    public int contarEstudiantes() {

        int total = 0;

        for (ComponenteEstudiante componente : componentes) {
            total += componente.contarEstudiantes();
        }

        return total;
    }

    @Override
    public int contarMayoresEdad() {

        int total = 0;

        for (ComponenteEstudiante componente : componentes) {
            total += componente.contarMayoresEdad();
        }

        return total;
    }

    @Override
    public int contarMenoresEdad() {

        int total = 0;

        for (ComponenteEstudiante componente : componentes) {
            total += componente.contarMenoresEdad();
        }

        return total;
    }

    @Override
    public String mostrarInformacion() {

        StringBuilder informacion = new StringBuilder();

        informacion.append(nombre).append("\n");

        for (ComponenteEstudiante componente : componentes) {

            informacion.append(
                    componente.mostrarInformacion()
            ).append("\n");
        }

        return informacion.toString();
    }
}