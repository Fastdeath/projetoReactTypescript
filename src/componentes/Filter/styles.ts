import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#2c46b1',
    backgroundColor: '#fff',
    gap: 8,
    marginVertical: 8,
  },
  containerActive: {
    backgroundColor: '#2c46b1',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c46b1',
  },
  titleActive: {
    color: '#fff',
  }
});

export default styles;
