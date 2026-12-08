package principal;

import presentacion.CRUDEstudiantesGUI;

import javax.swing.SwingUtilities;
import javax.swing.UIManager;

public class Main {

    public static void main(String[] args) {

        // Apariencia de la interfaz gráfica
        try {

            UIManager.setLookAndFeel(
                    UIManager.getCrossPlatformLookAndFeelClassName()
            );

        } catch (Exception e) {

            System.out.println(
                    "No se pudo configurar la apariencia"
            );
        }

        // Iniciar la interfaz gráfica
        SwingUtilities.invokeLater(() -> {

            CRUDEstudiantesGUI ventana
                    = new CRUDEstudiantesGUI();

            ventana.setVisible(true);
        });
    }
}
