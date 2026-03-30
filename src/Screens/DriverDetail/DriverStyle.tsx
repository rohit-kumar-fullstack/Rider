import {  StyleSheet } from 'react-native';
import { colors } from '../../Constant/AllImports';
const DriverStyle = StyleSheet.create({
  container: {
        flex: 1,
        backgroundColor: '#f2f4f7',
    },

    header: {
        backgroundColor: colors.primary,
        alignItems: 'center',
        paddingTop: 60,
        paddingBottom: 40,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },

    profileImage: {
        width: 110,
        height: 110,
        borderRadius: 55,
        borderWidth: 4,
        borderColor: '#fff',
        marginBottom: 10,
    },

    name: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },

    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6,
    },

    ratingText: {
        marginLeft: 6,
        color: '#fff',
        fontSize: 13,
    },

    card: {
        backgroundColor: '#fff',
        marginTop: -30,
        marginHorizontal: 16,
        borderRadius: 16,
        padding: 16,
        elevation: 5,
    },

    row: {
        marginBottom: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap:10,
    },

    label: {
        fontSize: 12,
        color: '#888',
    },

    value: {
        fontSize: 15,
        fontWeight: '600',
        marginTop: 3,
    },

    bottomBar: {
        flexDirection: 'row',
        padding: 15,
        backgroundColor: '#fff',
        borderTopWidth: 0.5,
        borderColor: '#ddd',
    },

    callBtn: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: colors.primary,
        padding: 14,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },

    callText: {
        color: '#fff',
        marginLeft: 8,
        fontWeight: '600',
    },

    favBtn: {
        marginLeft: 10,
        backgroundColor: '#f1f1f1',
        padding: 14,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
export default DriverStyle;
