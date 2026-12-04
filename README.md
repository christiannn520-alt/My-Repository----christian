import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
public class Main extends JFrame {
   Color bg = new Color(10, 7, 20);
   Color panel = new Color(23, 14, 39);
   Color purple = new Color(153, 72, 255);
   Color white = new Color(240, 235, 255);
   JTextField idField, nameField, contactField, searchField;
   JComboBox<String> courseBox, yearBox;
   JTable table;
   DefaultTableModel model;
   public Main() {
       setTitle("Shadow Student System");
       setSize(1000, 650);
       setDefaultCloseOperation(EXIT_ON_CLOSE);
       setLocationRelativeTo(null);
       setLayout(new BorderLayout());
       getContentPane().setBackground(bg);
       // SIDEBAR
       JPanel sidebar = new JPanel();
       sidebar.setPreferredSize(new Dimension(210, 650));
       sidebar.setBackground(panel);
       sidebar.setLayout(new BoxLayout(sidebar, BoxLayout.Y_AXIS));
       JLabel logo = new JLabel("  SHADOW SYSTEM");
       logo.setFont(new Font("Arial", Font.BOLD, 20));
       logo.setForeground(purple);
       logo.setBorder(BorderFactory.createEmptyBorder(35, 10, 40, 5));
       JLabel menu = new JLabel("  STUDENT INFORMATION");
       menu.setForeground(white);
       menu.setFont(new Font("Arial", Font.BOLD, 14));
       JLabel records = new JLabel("  STUDENT RECORDS");
       records.setForeground(white);
       records.setFont(new Font("Arial", Font.BOLD, 14));
       records.setBorder(BorderFactory.createEmptyBorder(25, 0, 0, 0));
       JLabel about = new JLabel("  ABOUT");
       about.setForeground(white);
       about.setFont(new Font("Arial", Font.BOLD, 14));
       about.setBorder(BorderFactory.createEmptyBorder(25, 0, 0, 0));
       sidebar.add(logo);
       sidebar.add(menu);
       sidebar.add(records);
       sidebar.add(about);
       // MAIN PANEL
       JPanel main = new JPanel(new BorderLayout(15, 20));
       main.setBackground(bg);
       main.setBorder(BorderFactory.createEmptyBorder(25, 25, 25, 25));
       JLabel title = new JLabel("STUDENT INFORMATION");
       title.setFont(new Font("Arial", Font.BOLD, 27));
       title.setForeground(white);
       JLabel subtitle = new JLabel(
           "Manage your student records"
       );
       subtitle.setForeground(purple);
       JPanel heading = new JPanel(new GridLayout(2, 1, 0, 5));
       heading.setBackground(bg);
       heading.add(title);
       heading.add(subtitle);
       // FORM
       JPanel form = new JPanel(new GridLayout(3, 4, 12, 15));
       form.setBackground(panel);
       form.setBorder(BorderFactory.createTitledBorder(
           BorderFactory.createLineBorder(purple),
           "Student Details",
           0, 0,
           new Font("Arial", Font.BOLD, 15),
           purple
       ));
       idField = new JTextField();
       nameField = new JTextField();
       contactField = new JTextField();
       courseBox = new JComboBox<>(
           new String[]{"BSIT", "BSCS", "BSBA", "BSED"}
       );
       yearBox = new JComboBox<>(
           new String[]{"1st Year", "2nd Year",
                        "3rd Year", "4th Year"}
       );
       addField(form, "Student ID", idField);
       addField(form, "Full Name", nameField);
       addField(form, "Course", courseBox);
       addField(form, "Year Level", yearBox);
       addField(form, "Contact No.", contactField);
       form.add(new JLabel(""));
       // BUTTONS
       JButton add = makeButton("ADD");
       JButton update = makeButton("UPDATE");
       JButton delete = makeButton("DELETE");
       JButton clear = makeButton("CLEAR");
       JPanel buttons = new JPanel(new FlowLayout());
       buttons.setBackground(bg);
       buttons.add(add);
       buttons.add(update);
       buttons.add(delete);
       buttons.add(clear);
       // TABLE
       String[] columns = {
           "Student ID", "Full Name",
           "Course", "Year Level", "Contact No."
       };
       model = new DefaultTableModel(columns, 0);
       table = new JTable(model);
       table.setBackground(panel);
       table.setForeground(white);
       table.setGridColor(purple);
       table.setRowHeight(30);
       table.setSelectionBackground(purple);
       table.getTableHeader().setBackground(
           new Color(65, 25, 100)
       );
       table.getTableHeader().setForeground(white);
       JScrollPane scroll = new JScrollPane(table);
       scroll.getViewport().setBackground(panel);
       scroll.setBorder(BorderFactory.createLineBorder(purple));
       // SEARCH
       searchField = new JTextField(15);
       JButton search = makeButton("SEARCH");
       JPanel searchPanel = new JPanel();
       searchPanel.setBackground(bg);
       searchPanel.add(new JLabel("Search ID:"));
       searchPanel.add(searchField);
       searchPanel.add(search);
       JLabel searchLabel = (JLabel) searchPanel.getComponent(0);
       searchLabel.setForeground(white);
       // BUTTON ACTIONS
       add.addActionListener(e -> addStudent());
       update.addActionListener(e -> updateStudent());
       delete.addActionListener(e -> deleteStudent());
       clear.addActionListener(e -> clearFields());
       search.addActionListener(e -> searchStudent());
       table.getSelectionModel().addListSelectionListener(e -> {
           if (!e.getValueIsAdjusting()
&& table.getSelectedRow() != -1) {
               int row = table.getSelectedRow();
               idField.setText(model.getValueAt(row, 0).toString());
               nameField.setText(model.getValueAt(row, 1).toString());
               courseBox.setSelectedItem(model.getValueAt(row, 2));
               yearBox.setSelectedItem(model.getValueAt(row, 3));
               contactField.setText(model.getValueAt(row, 4).toString());
           }
       });
       JPanel top = new JPanel(new BorderLayout(0, 15));
       top.setBackground(bg);
       top.add(heading, BorderLayout.NORTH);
       top.add(form, BorderLayout.CENTER);
       top.add(buttons, BorderLayout.SOUTH);
       JPanel bottom = new JPanel(new BorderLayout(0, 10));
       bottom.setBackground(bg);
       bottom.add(searchPanel, BorderLayout.NORTH);
       bottom.add(scroll, BorderLayout.CENTER);
       main.add(top, BorderLayout.NORTH);
       main.add(bottom, BorderLayout.CENTER);
       add(sidebar, BorderLayout.WEST);
       add(main, BorderLayout.CENTER);
       setVisible(true);
   }
   void addField(JPanel panel, String label, JComponent field) {
       JLabel text = new JLabel(label);
       text.setForeground(white);
       panel.add(text);
       field.setBackground(new Color(35, 22, 55));
       field.setForeground(white);
       panel.add(field);
   }
   JButton makeButton(String text) {
       JButton button = new JButton(text);
       button.setBackground(new Color(90, 35, 150));
       button.setForeground(white);
       button.setFocusPainted(false);
       button.setBorder(BorderFactory.createLineBorder(purple));
       button.setFont(new Font("Arial", Font.BOLD, 12));
       button.setPreferredSize(new Dimension(105, 35));
       return button;
   }
   void addStudent() {
       if (idField.getText().trim().isEmpty()
           || nameField.getText().trim().isEmpty()) {
           JOptionPane.showMessageDialog(
               this, "Please enter Student ID and Name."
           );
           return;
       }
       model.addRow(new Object[]{
           idField.getText(),
           nameField.getText(),
           courseBox.getSelectedItem(),
           yearBox.getSelectedItem(),
           contactField.getText()
       });
       clearFields();
   }
   void updateStudent() {
       int row = table.getSelectedRow();
       if (row == -1) {
           JOptionPane.showMessageDialog(this, "Select a student first.");
           return;
       }
       model.setValueAt(idField.getText(), row, 0);
       model.setValueAt(nameField.getText(), row, 1);
       model.setValueAt(courseBox.getSelectedItem(), row, 2);
       model.setValueAt(yearBox.getSelectedItem(), row, 3);
       model.setValueAt(contactField.getText(), row, 4);
       clearFields();
   }
   void deleteStudent() {
       int row = table.getSelectedRow();
       if (row == -1) {
           JOptionPane.showMessageDialog(this, "Select a student first.");
           return;
       }
       model.removeRow(row);
       clearFields();
   }
   void clearFields() {
       idField.setText("");
       nameField.setText("");
       contactField.setText("");
       courseBox.setSelectedIndex(0);
       yearBox.setSelectedIndex(0);
       table.clearSelection();
   }
   void searchStudent() {
       String keyword = searchField.getText().trim();
       for (int i = 0; i < model.getRowCount(); i++) {
           if (model.getValueAt(i, 0).toString()
               .equalsIgnoreCase(keyword)) {
               table.setRowSelectionInterval(i, i);
               return;
           }
       }
       JOptionPane.showMessageDialog(this, "Student not found.");
   }
   public static void main(String[] args) {
       SwingUtilities.invokeLater(() -> new Main());
   }
}
