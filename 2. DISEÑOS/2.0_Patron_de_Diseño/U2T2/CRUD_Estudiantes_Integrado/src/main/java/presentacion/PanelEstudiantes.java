package presentacion;

import fachada.EstudiantesFacade;
import logica.ResultadoOperacion;
import modelo.Estudiante;

import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;

public class PanelEstudiantes extends JPanel {

    private final EstudiantesFacade fachada;

    private final JTextField txtId;
    private final JTextField txtNombre;
    private final JTextField txtEdad;

    private final JTable tabla;
    private final DefaultTableModel modeloTabla;

    public PanelEstudiantes(EstudiantesFacade fachada) {

        this.fachada = fachada;

        setLayout(new BorderLayout(15, 15));
        setBorder(BorderFactory.createEmptyBorder(20, 20, 20, 20));

        // Campos del formulario
        txtId = new JTextField();
        txtNombre = new JTextField();
        txtEdad = new JTextField();

        JPanel formulario = new JPanel(new GridLayout(3, 2, 10, 10));

        formulario.setBorder(
                BorderFactory.createTitledBorder("Datos del estudiante")
        );

        formulario.add(new JLabel("ID:"));
        formulario.add(txtId);

        formulario.add(new JLabel("Nombre:"));
        formulario.add(txtNombre);

        formulario.add(new JLabel("Edad:"));
        formulario.add(txtEdad);

        // Botones
        JButton btnRegistrar = new JButton("Registrar");
        JButton btnActualizar = new JButton("Actualizar");
        JButton btnEliminar = new JButton("Eliminar");
        JButton btnLimpiar = new JButton("Limpiar");

        // Botón Registrar
        btnRegistrar.setBackground(new Color(37, 99, 235));
        btnRegistrar.setForeground(Color.WHITE);
        btnRegistrar.setContentAreaFilled(true);
        btnRegistrar.setOpaque(true);
        btnRegistrar.setBorderPainted(false);

// Botón Eliminar
        btnEliminar.setBackground(new Color(220, 38, 38));
        btnEliminar.setForeground(Color.WHITE);
        btnEliminar.setContentAreaFilled(true);
        btnEliminar.setOpaque(true);
        btnEliminar.setBorderPainted(false);

        JPanel panelBotones = new JPanel(new GridLayout(1, 4, 10, 10));

        panelBotones.add(btnRegistrar);
        panelBotones.add(btnActualizar);
        panelBotones.add(btnEliminar);
        panelBotones.add(btnLimpiar);

        // Panel superior
        JPanel panelSuperior = new JPanel(new BorderLayout(10, 10));

        panelSuperior.add(formulario, BorderLayout.CENTER);
        panelSuperior.add(panelBotones, BorderLayout.SOUTH);

        // Tabla de estudiantes
        modeloTabla = new DefaultTableModel(
                new String[]{"ID", "Nombre", "Edad"}, 0) {

            @Override
            public boolean isCellEditable(int fila, int columna) {
                return false;
            }
        };

        tabla = new JTable(modeloTabla);

        tabla.setRowHeight(28);
        tabla.setSelectionMode(
                ListSelectionModel.SINGLE_SELECTION
        );

        add(panelSuperior, BorderLayout.NORTH);
        add(new JScrollPane(tabla), BorderLayout.CENTER);

        // Eventos de los botones
        btnRegistrar.addActionListener(e -> registrar());

        btnActualizar.addActionListener(e -> actualizar());

        btnEliminar.addActionListener(e -> eliminar());

        btnLimpiar.addActionListener(e -> limpiarCampos());

        // Seleccionar estudiante de la tabla
        tabla.getSelectionModel().addListSelectionListener(e -> {

            if (!e.getValueIsAdjusting()) {
                seleccionarEstudiante();
            }
        });

        actualizarTabla();
    }

    // Registrar estudiante
    private void registrar() {

        ResultadoOperacion resultado
                = fachada.agregarEstudiante(
                        txtId.getText(),
                        txtNombre.getText(),
                        txtEdad.getText()
                );

        mostrarResultado(resultado);
    }

    // Actualizar estudiante
    private void actualizar() {

        if (tabla.getSelectedRow() == -1) {

            JOptionPane.showMessageDialog(
                    this,
                    "Seleccione un estudiante de la tabla"
            );

            return;
        }

        ResultadoOperacion resultado
                = fachada.actualizarEstudiante(
                        txtId.getText(),
                        txtNombre.getText(),
                        txtEdad.getText()
                );

        mostrarResultado(resultado);
    }

    // Eliminar estudiante
    private void eliminar() {

        if (tabla.getSelectedRow() == -1) {

            JOptionPane.showMessageDialog(
                    this,
                    "Seleccione un estudiante de la tabla"
            );

            return;
        }

        int confirmacion = JOptionPane.showConfirmDialog(
                this,
                "¿Desea eliminar al estudiante seleccionado?",
                "Confirmar eliminación",
                JOptionPane.YES_NO_OPTION
        );

        if (confirmacion == JOptionPane.YES_OPTION) {

            ResultadoOperacion resultado
                    = fachada.eliminarEstudiante(txtId.getText());

            mostrarResultado(resultado);
        }
    }

    // Mostrar estudiantes en la tabla
    public void actualizarTabla() {

        modeloTabla.setRowCount(0);

        for (Estudiante estudiante : fachada.listarTodos()) {

            modeloTabla.addRow(new Object[]{
                estudiante.getId(),
                estudiante.getNombre(),
                estudiante.getEdad()
            });
        }
    }

    // Obtener datos de la fila seleccionada
    private void seleccionarEstudiante() {

        int fila = tabla.getSelectedRow();

        if (fila != -1) {

            txtId.setText(
                    modeloTabla.getValueAt(fila, 0).toString()
            );

            txtNombre.setText(
                    modeloTabla.getValueAt(fila, 1).toString()
            );

            txtEdad.setText(
                    modeloTabla.getValueAt(fila, 2).toString()
            );

            // Impedir modificar el ID
            txtId.setEditable(false);
        }
    }

    // Mostrar resultado de una operación
    private void mostrarResultado(ResultadoOperacion resultado) {

        JOptionPane.showMessageDialog(
                this,
                resultado.getMensaje(),
                resultado.isExitoso() ? "Operación exitosa" : "Error",
                resultado.isExitoso()
                ? JOptionPane.INFORMATION_MESSAGE
                : JOptionPane.ERROR_MESSAGE
        );

        if (resultado.isExitoso()) {

            actualizarTabla();
            limpiarCampos();
        }
    }

    // Limpiar formulario
    private void limpiarCampos() {

        txtId.setText("");
        txtNombre.setText("");
        txtEdad.setText("");

        txtId.setEditable(true);

        tabla.clearSelection();

        txtId.requestFocusInWindow();
    }
}
