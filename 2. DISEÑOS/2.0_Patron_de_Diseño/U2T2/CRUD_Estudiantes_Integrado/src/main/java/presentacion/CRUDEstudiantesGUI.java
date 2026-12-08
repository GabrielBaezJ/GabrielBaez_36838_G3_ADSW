package presentacion;

import fachada.EstudiantesFacade;

import javax.swing.*;
import java.awt.*;

public class CRUDEstudiantesGUI extends JFrame {

    private final EstudiantesFacade fachada;

    private final PanelEstudiantes panelEstudiantes;
    private final PanelReportes panelReportes;
    private final PanelAuditoria panelAuditoria;

    public CRUDEstudiantesGUI() {

        // Una sola instancia de la fachada
        fachada = new EstudiantesFacade();

        // Configuración de la ventana
        setTitle("Sistema de Gestión Estudiantil");

        setSize(1000, 650);

        setMinimumSize(new Dimension(800, 500));

        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

        setLocationRelativeTo(null);

        setLayout(new BorderLayout());

        // Encabezado
        JPanel encabezado = new JPanel(new BorderLayout());

        encabezado.setBackground(new Color(30, 41, 59));

        encabezado.setBorder(
                BorderFactory.createEmptyBorder(18, 20, 18, 20)
        );

        JLabel titulo = new JLabel("Sistema de Gestión Estudiantil");

        titulo.setForeground(Color.WHITE);

        titulo.setFont(
                new Font("SansSerif", Font.BOLD, 25)
        );

        JLabel subtitulo = new JLabel(
                "CRUD - Facade | Decorator | Composite"
        );

        subtitulo.setForeground(new Color(203, 213, 225));

        subtitulo.setFont(
                new Font("SansSerif", Font.PLAIN, 14)
        );

        encabezado.add(titulo, BorderLayout.NORTH);
        encabezado.add(subtitulo, BorderLayout.SOUTH);

        // Crear paneles con la misma fachada
        panelEstudiantes = new PanelEstudiantes(fachada);

        panelReportes = new PanelReportes(fachada);

        panelAuditoria = new PanelAuditoria(fachada);

        // Crear pestañas
        JTabbedPane pestanas = new JTabbedPane();

        pestanas.setFont(
                new Font("SansSerif", Font.PLAIN, 15)
        );

        pestanas.addTab("Estudiantes", panelEstudiantes);

        pestanas.addTab("Reportes", panelReportes);

        pestanas.addTab("Historial", panelAuditoria);

        // Actualizar información al cambiar de pestaña
        pestanas.addChangeListener(e -> {

            int seleccion = pestanas.getSelectedIndex();

            switch (seleccion) {

                case 1:
                    panelReportes.actualizarReporte();
                    break;

                case 2:
                    panelAuditoria.actualizarHistorial();
                    break;
            }
        });

        add(encabezado, BorderLayout.NORTH);

        add(pestanas, BorderLayout.CENTER);

        // Pie de página
        JLabel pie = new JLabel(
                "Gestión de estudiantes - Patrones de diseño estructurales",
                SwingConstants.CENTER
        );

        pie.setBorder(
                BorderFactory.createEmptyBorder(10, 10, 10, 10)
        );

        pie.setForeground(Color.GRAY);

        add(pie, BorderLayout.SOUTH);
    }
}