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
    borderColor: '#8B4513',
    backgroundColor: '#fff',
    gap: 8,
    marginVertical: 8,
  },
  containerActive: {
    backgroundColor: '#8B4513',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B4513',
  },
  titleActive: {
    color: '#fff',
  }
});

export default styles;
