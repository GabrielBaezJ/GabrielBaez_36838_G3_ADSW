package pruebas;

import fachada.EstudiantesFacade;
import logica.ResultadoOperacion;
import decorador.RegistroAuditoria;
import modelo.Estudiante;
import java.util.List;

public class PruebaCrudEstudiantes {

    private static int aprobadas = 0;
    private static int fallidas = 0;

    public static void main(String[] args) {

        EstudiantesFacade fachada = new EstudiantesFacade();

        ResultadoOperacion resultado;

        System.out.println("=== PRUEBAS DEL CRUD INTEGRADO ===");

        // RF-01: Registrar estudiantes
        System.out.println("\n--- RF-01: Registrar ---");

        resultado = fachada.agregarEstudiante(
                "001", "Ana Torres", "20");

        verificar("CP-01: Registrar estudiante mayor",
                resultado.isExitoso());

        resultado = fachada.agregarEstudiante(
                "002", "Luis Perez", "17");

        verificar("CP-02: Registrar estudiante menor",
                resultado.isExitoso());

        resultado = fachada.agregarEstudiante(
                "001", "Maria Lopez", "21");

        verificar("CP-03: Rechazar ID duplicado",
                !resultado.isExitoso());


        // RF-02: Actualizar estudiante
        System.out.println("\n--- RF-02: Actualizar ---");

        resultado = fachada.actualizarEstudiante(
                "001", "Ana Maria Torres", "22");

        verificar("CP-04: Actualizar estudiante existente",
                resultado.isExitoso());

        Estudiante actualizado = fachada.listarTodos()
                .stream()
                .filter(e -> e.getId().equals("001"))
                .findFirst()
                .orElse(null);

        verificar("CP-05: Comprobar datos actualizados",
                actualizado != null
                && actualizado.getNombre().equals("Ana Maria Torres")
                && actualizado.getEdad() == 22);

        resultado = fachada.actualizarEstudiante(
                "999", "Carlos Perez", "25");

        verificar("CP-06: Rechazar ID inexistente",
                !resultado.isExitoso());


        // RF-03: Eliminar estudiante
        System.out.println("\n--- RF-03: Eliminar ---");

        resultado = fachada.eliminarEstudiante("002");

        verificar("CP-07: Impedir eliminar a un menor",
                !resultado.isExitoso());

        resultado = fachada.eliminarEstudiante("001");

        verificar("CP-08: Eliminar estudiante mayor",
                resultado.isExitoso());

        resultado = fachada.eliminarEstudiante("999");

        verificar("CP-09: Rechazar eliminacion inexistente",
                !resultado.isExitoso());


        // RF-04: Consultar estudiantes
        System.out.println("\n--- RF-04: Consultar ---");

        List<Estudiante> estudiantes = fachada.listarTodos();

        verificar("CP-10: Comprobar cantidad de estudiantes",
                estudiantes.size() == 1);

        verificar("CP-11: Comprobar estudiante restante",
                estudiantes.size() == 1
                && estudiantes.get(0).getId().equals("002"));

        for (Estudiante estudiante : estudiantes) {
            System.out.println(estudiante);
        }


        // RF-05: Validar datos
        System.out.println("\n--- RF-05: Validaciones ---");

        resultado = fachada.agregarEstudiante(
                "", "Carlos Perez", "20");

        verificar("CP-12: Rechazar ID vacio",
                !resultado.isExitoso());

        resultado = fachada.agregarEstudiante(
                "003", "", "20");

        verificar("CP-13: Rechazar nombre vacio",
                !resultado.isExitoso());

        resultado = fachada.agregarEstudiante(
                "003", "Carlos123", "20");

        verificar("CP-14: Rechazar numeros en el nombre",
                !resultado.isExitoso());

        resultado = fachada.agregarEstudiante(
                "003", "Carlos Perez", "-5");

        verificar("CP-15: Rechazar edad negativa",
                !resultado.isExitoso());

        resultado = fachada.agregarEstudiante(
                "003", "Carlos Perez", "abc");

        verificar("CP-16: Rechazar edad no numerica",
                !resultado.isExitoso());

        resultado = fachada.agregarEstudiante(
                "003", "Carlos Perez", "121");

        verificar("CP-17: Rechazar edad fuera del rango",
                !resultado.isExitoso());

        resultado = fachada.actualizarEstudiante(
                "002", "", "17");

        verificar("CP-18: Rechazar actualizacion invalida",
                !resultado.isExitoso());


        // PATRON COMPOSITE
        System.out.println("\n--- PATRON COMPOSITE ---");

        resultado = fachada.agregarEstudiante(
                "003", "Maria Lopez", "21");

        verificar("CP-19: Registrar estudiante para reporte",
                resultado.isExitoso());

        String reporte = fachada.generarReporte();

        verificar("CP-20: Total de estudiantes",
                reporte.contains("Total de estudiantes: 2"));

        verificar("CP-21: Total de mayores de edad",
                reporte.contains("Mayores de edad: 1"));

        verificar("CP-22: Total de menores de edad",
                reporte.contains("Menores de edad: 1"));

        System.out.println("\n" + reporte);


        // PATRON DECORATOR
        System.out.println("\n--- PATRON DECORATOR ---");

        List<RegistroAuditoria> historial =
                fachada.obtenerHistorial();

        verificar("CP-23: Historial generado automaticamente",
                historial.size() == 17);

        boolean registroExitoso = historial.stream()
                .anyMatch(r -> r.getOperacion().equals("REGISTRO")
                && r.isExitoso());

        verificar("CP-24: Auditoria de operaciones exitosas",
                registroExitoso);

        boolean eliminacionRechazada = historial.stream()
                .anyMatch(r -> r.getOperacion().equals("ELIMINACION")
                && "002".equals(r.getIdEstudiante())
                && !r.isExitoso());

        verificar("CP-25: Auditoria de operaciones rechazadas",
                eliminacionRechazada);


        // PATRON FACADE
        System.out.println("\n--- PATRON FACADE ---");

        verificar("CP-26: Acceso al CRUD desde la fachada",
                fachada.listarTodos().size() == 2);

        verificar("CP-27: Acceso al reporte desde la fachada",
                fachada.generarReporte().equals(reporte));

        verificar("CP-28: Acceso al historial desde la fachada",
                fachada.obtenerHistorial().size() == 17);


        // RESULTADOS FINALES
        System.out.println("\n==============================");
        System.out.println("RESULTADOS FINALES");
        System.out.println("==============================");

        System.out.println("Pruebas ejecutadas: "
                + (aprobadas + fallidas));

        System.out.println("Pruebas aprobadas: " + aprobadas);

        System.out.println("Pruebas fallidas: " + fallidas);

        if (fallidas > 0) {
            throw new AssertionError("Existen pruebas fallidas");
        }

        System.out.println("Todas las pruebas fueron aprobadas.");
    }

    // Metodo para comprobar los resultados
    private static void verificar(
            String descripcion, boolean condicion) {

        if (condicion) {

            aprobadas++;

            System.out.println("[OK] " + descripcion);

        } else {

            fallidas++;

            System.out.println("[ERROR] " + descripcion);
        }
    }
}