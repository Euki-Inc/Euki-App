import { StyleSheet } from "react-native";

export const NavBarButtonStyles = StyleSheet.create({
    tabLabel: {
        fontSize: 10, // NavTextNormal: 10sp
        color: '#000000', // NavTextNormal: @android:color/black
        textAlign: 'center',
        fontWeight: 'normal', // NavTextNormal: normal
        marginTop: 3, // 3dp como en el layout nativo
      },
      activeTabLabel: {
        color: '#000000', // NavTextSelected: @android:color/black (mismo color)
        fontWeight: 'normal', // NavTextSelected: normal
      },
      centerTabContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 25, // Para que sobresalga de la barra
      },
      tabItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingVertical: 8,
      },
      tabIcon: {
        width: 24, 
        height: 24,
      },
      activeTabIcon: {
        // El icono activo mantiene el mismo tamaño
      },
      
})