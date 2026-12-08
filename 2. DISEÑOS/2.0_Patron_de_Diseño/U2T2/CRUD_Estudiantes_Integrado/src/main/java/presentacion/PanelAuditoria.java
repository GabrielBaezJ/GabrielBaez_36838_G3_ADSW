package presentacion;

import fachada.EstudiantesFacade;
import decorador.RegistroAuditoria;

import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;

public class PanelAuditoria extends JPanel {

    private final EstudiantesFacade fachada;

    private final JTable tabla;

    private final DefaultTableModel modeloTabla;

    public PanelAuditoria(EstudiantesFacade fachada) {

        this.fachada = fachada;

        setLayout(new BorderLayout(15, 15));

        setBorder(
                BorderFactory.createEmptyBorder(20, 20, 20, 20)
        );

        // Título
        JLabel titulo = new JLabel("Historial de operaciones");

        titulo.setFont(
                new Font("SansSerif", Font.BOLD, 22)
        );

        // Modelo de la tabla
        modeloTabla = new DefaultTableModel(
                new String[]{
                    "Fecha y hora",
                    "Operación",
                    "ID",
                    "Estado",
                    "Mensaje"
                }, 0) {

            @Override
            public boolean isCellEditable(int fila, int columna) {
                return false;
            }
        };

        tabla = new JTable(modeloTabla);

        tabla.setRowHeight(28);

        tabla.getColumnModel().getColumn(0).setPreferredWidth(150);
        tabla.getColumnModel().getColumn(1).setPreferredWidth(110);
        tabla.getColumnModel().getColumn(2).setPreferredWidth(50);
        tabla.getColumnModel().getColumn(3).setPreferredWidth(90);
        tabla.getColumnModel().getColumn(4).setPreferredWidth(350);

        // Botón actualizar
        JButton btnActualizar = new JButton("Actualizar historial");

        // Estilo del botón Actualizar historial
        btnActualizar.setBackground(new Color(37, 99, 235));
        btnActualizar.setForeground(Color.WHITE);
        btnActualizar.setContentAreaFilled(false);
        btnActualizar.setOpaque(true);
        btnActualizar.setBorderPainted(false);
        btnActualizar.setFocusPainted(false);

        btnActualizar.addActionListener(e -> actualizarHistorial());

        add(titulo, BorderLayout.NORTH);

        add(new JScrollPane(tabla), BorderLayout.CENTER);

        add(btnActualizar, BorderLayout.SOUTH);

        actualizarHistorial();
    }

    // Mostrar registros de auditoría
    public void actualizarHistorial() {

        modeloTabla.setRowCount(0);

        for (RegistroAuditoria registro : fachada.obtenerHistorial()) {

            modeloTabla.addRow(new Object[]{
                registro.getFechaFormateada(),
                registro.getOperacion(),
                registro.getIdEstudiante(),
                registro.isExitoso() ? "EXITOSO" : "RECHAZADO",
                registro.getMensaje()
            });
        }
    }
}
