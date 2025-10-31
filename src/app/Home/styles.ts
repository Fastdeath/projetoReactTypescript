import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#d0d2d8',
    paddingTop: 62,
  },
  cartButton: {
    backgroundColor: '#2C46B1',
    height: 48,
    width: '100%',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cartButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  cartBadge: {
    position: 'absolute',
    right: 10,
    top: -5,
    backgroundColor: '#FF4444',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#2C46B1',
    padding: 10,
    alignItems: 'center',
  },
  footerText: {
    color: '#FFF',
    fontSize: 12,
  },
  logo: {
    height: 110, 
    width: 300,
    borderRadius: 12,
    overflow: 'hidden',
  }, 
  form: {
    width: '100%',
    paddingHorizontal: 16,
    gap: 7,
    marginTop: 42,
  }, 
  content: {
    flex: 1,
    width: '100%',
    backgroundColor: '#fff',
    padding: 24,
    paddingTop: 32,
    marginTop: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  }, 
  header: {
    width: '100%',
    flexDirection: 'row',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e4e6ec',
    paddingBottom: 12,
  }, 
  clearButton: {
    marginLeft: 'auto',
  },
  clearText: {
    fontSize: 12,
    color: '#828282',
    fontWeight: '600',
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: '#eef0f5',
    marginVertical: 16,
  }, 
  listContent: {
    paddingBottom: 62,
    paddingTop: 24,
  }, 
  empty: {
    fontSize: 14,
    color: '#808080',
    textAlign: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    marginTop: 8,
  },
  userEmail: {
    fontSize: 12,
    color: '#333',
    fontWeight: '600',
  },
  logoutButton: {
    color: '#2C46B1',
    fontSize: 12,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  }

});

export default styles;