package presentacion;

import fachada.EstudiantesFacade;

import javax.swing.*;
import java.awt.*;

public class PanelReportes extends JPanel {

    private final EstudiantesFacade fachada;

    private final JTextArea areaReporte;

    public PanelReportes(EstudiantesFacade fachada) {

        this.fachada = fachada;

        setLayout(new BorderLayout(15, 15));

        setBorder(
                BorderFactory.createEmptyBorder(20, 20, 20, 20)
        );

        // Título
        JLabel titulo = new JLabel("Reporte general de estudiantes");

        titulo.setFont(new Font("SansSerif", Font.BOLD, 22));

        // Área de texto
        areaReporte = new JTextArea();

        areaReporte.setEditable(false);

        areaReporte.setFont(
                new Font("Monospaced", Font.PLAIN, 15)
        );

        areaReporte.setMargin(new Insets(15, 15, 15, 15));

        areaReporte.setBackground(new Color(248, 250, 252));

        // Botón para generar reporte
        JButton btnGenerar = new JButton("Generar reporte");

        // Estilo del botón Generar reporte
        btnGenerar.setBackground(new Color(37, 99, 235));
        btnGenerar.setForeground(Color.WHITE);
        btnGenerar.setContentAreaFilled(false);
        btnGenerar.setOpaque(true);
        btnGenerar.setBorderPainted(false);
        btnGenerar.setFocusPainted(false);

        btnGenerar.addActionListener(e -> actualizarReporte());

        add(titulo, BorderLayout.NORTH);

        add(new JScrollPane(areaReporte), BorderLayout.CENTER);

        add(btnGenerar, BorderLayout.SOUTH);

        actualizarReporte();
    }

    // Obtener reporte actualizado
    public void actualizarReporte() {

        String reporte = fachada.generarReporte();

        areaReporte.setText(reporte);

        areaReporte.setCaretPosition(0);
    }
}
