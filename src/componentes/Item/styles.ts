
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        backgroundColor: '#F5F5F5',
        paddingTop: 50,
        paddingHorizontal: 20,
    },
    logo: {
        width: 100,
        height: 100,
        alignSelf: 'center',
        marginBottom: 20,
    },
    form: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    content: {
        flex: 1, 
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    clearButton: {
        padding: 8,
    },
    clearText: {
        color: '#999',
        fontSize: 14,
    },
    empty: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: '#666',
    },
    separator: {
        height: 1,
        backgroundColor: '#E0E0E0',
        marginVertical: 5,
    },
    listContent: {
        paddingBottom: 20
    },
});

export default styles;