/* ---------- Barra de navegação inferior ---------- */
import { StyleSheet } from 'react-native';
 const styles = StyleSheet.create({
    tabBar: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        flexDirection: 'row',
        paddingTop: 10,
        paddingHorizontal: 12,
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        shadowColor: '#0B3FA8',
        shadowOffset: { width: 0, height: -8 },
        shadowOpacity: 0.08,
        shadowRadius: 18,
        elevation: 16,
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
    },
    tabIconWrap: {
        width: 52,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabIconWrapActive: {
        backgroundColor: '#EAF2FF',
    },
    tabLabel: {
        marginTop: 4,
        fontSize: 11.5,
        fontWeight: '500',
        color: '#8A97AB',
    },
    tabLabelActive: {
        fontWeight: '700',
        color: '#1E6BFF',
    },
})

export default styles;