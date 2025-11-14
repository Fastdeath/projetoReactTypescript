import { StyleSheet } from "react-native";

const BLUE = "#2348A6";      // ajustar se na Home estiver outro tom diferente
const BG_GRAY = "#E1E4EC";   // fundo geral
const RED = "#E53935";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_GRAY,
  },

  // topo com logo centralizado
  header: {
    paddingTop: 40,
    paddingBottom: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  logo: {
    width: 550,
    height: 175,
  },

  // card branco principal (igual bloco da Home)
  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: BLUE,
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 13,
    color: "#6B6B6B",
    marginBottom: 16,
  },

  // lista
  listContent: {
    paddingBottom: 16,
  },

  itemRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  itemBox: {
    flex: 1,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#7BC67B",
    backgroundColor: "#E9F8E9", // verdinho suave tipo "disponível"
  },

  itemName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },

  itemInfo: {
    fontSize: 12,
    color: "#666",
  },

  itemSubtotal: {
    fontSize: 13,
    marginTop: 4,
    fontWeight: "600",
    color: "#2E7D32",
  },

  removeButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginLeft: 8,
    alignSelf: "center",
  },

  removeText: {
    fontSize: 12,
    color: RED,
    fontWeight: "600",
  },

  separator: {
    height: 1,
    backgroundColor: "#EEEEEE",
  },

  // estado vazio
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  emptyText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#555",
    marginBottom: 8,
  },

  emptyHint: {
    fontSize: 13,
    color: "#888",
    textAlign: "center",
    marginBottom: 16,
  },

  emptyButtonWrapper: {
    width: "70%",
  },

  // resumo
  summary: {
    marginTop: 8,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },

  summaryText: {
    fontSize: 14,
    color: "#555",
    marginBottom: 4,
  },

  summaryValue: {
    fontWeight: "700",
    color: "#333",
  },

  // botões finais
  actions: {
    marginTop: 12,
    gap: 10,
  },

  // rodapé igual home
  footer: {
    backgroundColor: BLUE,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  footerText: {
    color: "#FFFFFF",
    fontSize: 12,
  },

  // ...imports e estilos que já existem

   itemActionsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
  },

  itemMinusButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E53935",
  },

  itemMinusText: {
    color: "#E53935",
    fontWeight: "600",
    fontSize: 13,
  },

  itemPlusButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#2E7D32",
  },

  itemPlusText: {
    color: "#2E7D32",
    fontWeight: "600",
    fontSize: 13,
  },

    actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    paddingHorizontal: 10,
    gap: 10,
  },

  actionSquare: {
    flex: 1,
    backgroundColor: "#2746D1",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  actionSquareText: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
});
