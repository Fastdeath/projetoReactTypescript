import { View , Image, TouchableOpacity, Text, FlatList, Alert, Modal} from "react-native"
import styles from "./styles"
import { Button } from "@/componentes/Button";
import React, { useMemo, useState } from "react";

type CartItem = {id: string; name: string; quantity: number; price: number;};

// itens iniciais só pra exemplo no front
const INITIAL_ITEMS: CartItem[] = [
  { id: "1", name: "Mesa de canto / lateral em madeira", quantity: 1, price: 539.9 },
  { id: "2", name: "Cadeira - design moderno", quantity: 2, price: 149.99 },
  { id: "3", name: "Serviço de montagem", quantity: 3, price: 80.0 },
];

export function Cart() {
  const [items, setItems] = useState<CartItem[]>(INITIAL_ITEMS);

  const totalItems = useMemo(
    () => items.reduce((acc, it) => acc + it.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((acc, it) => acc + it.price * it.quantity, 0),
    [items]
  );

  function handleAddOne(id: string) {
    setItems(prev =>
      prev.map(it =>
        it.id === id ? { ...it, quantity: it.quantity + 1 } : it
      )
    );
  }

  function handleRemoveOne(id: string) {
    setItems(prev =>
      prev
        .map(it =>
          it.id === id ? { ...it, quantity: it.quantity - 1 } : it
        )
        .filter(it => it.quantity > 0) // remove da lista se chegar a 0
    );
  }

  function handleClearCart() {
    setItems([]);
  }

  function handleFinalize() {
    if (items.length === 0) {
      Alert.alert("Carrinho vazio", "Adicione itens antes de finalizar.");
      return;
    }

    const resumo = items
      .map(
        it =>
          `- ${it.name} (x${it.quantity}) - R$ ${(it.price * it.quantity).toFixed(2)}`
      )
      .join("\n");

    Alert.alert(
      "Pedido finalizado",
      `Itens no carrinho: ${totalItems}\n${resumo}\n\nTotal: R$ ${totalPrice.toFixed(
        2
      )}`
    );
  }

  function handleReturnHome() {
    // aqui é só front-end mostrando uma mensagem
    Alert.alert(
      "Retornar à Home",
      "Aqui, na versão final, o app levaria o usuário de volta para a tela inicial."
    );
  }

  return (
    <View style={styles.container}>
      {/* Topo com logo, igual no Home */}
      <View style={styles.header}>
        <Image
          source={require("@/assets/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Área branca principal */}
      <View style={styles.card}>
        <Text style={styles.title}>Meu Carrinho</Text>
        <Text style={styles.subtitle}>
          Confira os produtos e serviços selecionados antes de finalizar seu pedido.
        </Text>

        {items.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Seu carrinho está vazio.</Text>
            <Text style={styles.emptyHint}>
              Volte para a tela inicial e adicione itens para visualizá-los aqui.
            </Text>

            <View style={styles.emptyButtonWrapper}>
              <Button title="Retornar à Home" onPress={handleReturnHome} />
            </View>
          </View>
        ) : (
          <>
            {/* Lista de itens */}
            <FlatList
              data={items}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listContent}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
              renderItem={({ item }) => (
                <View style={styles.itemRow}>
                  <View style={styles.itemBox}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemInfo}>
                      Quantidade: {item.quantity}
                    </Text>
                    <Text style={styles.itemInfo}>
                      Preço unitário: R$ {item.price.toFixed(2)}
                    </Text>
                    <Text style={styles.itemSubtotal}>
                      Subtotal: R$ {(item.price * item.quantity).toFixed(2)}
                    </Text>

                    {/* botões de adicionar / remover unidade */}
                    <View style={styles.itemActionsRow}>
                      <TouchableOpacity
                        style={styles.itemMinusButton}
                        activeOpacity={0.7}
                        onPress={() => handleRemoveOne(item.id)}
                      >
                        <Text style={styles.itemMinusText}>Remover</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.itemPlusButton}
                        activeOpacity={0.7}
                        onPress={() => handleAddOne(item.id)}
                      >
                        <Text style={styles.itemPlusText}>Adicionar</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            />

            {/* Resumo */}
            <View style={styles.summary}>
              <Text style={styles.summaryText}>
                Itens no carrinho:{" "}
                <Text style={styles.summaryValue}>{totalItems}</Text>
              </Text>
              <Text style={styles.summaryText}>
                Valor total:{" "}
                <Text style={styles.summaryValue}>
                  R$ {totalPrice.toFixed(2)}
                </Text>
              </Text>
            </View>

            {/* Ações finais */}
            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.actionSquare} onPress={handleFinalize}>
                <Text style={styles.actionSquareText}>Finalizar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionSquare} onPress={handleClearCart}>
                <Text style={styles.actionSquareText}>Limpar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionSquare} onPress={handleReturnHome}>
                <Text style={styles.actionSquareText}>Home</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>

      {/* Rodapé igual no Home */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2025 - Todos os direitos reservados
        </Text>
      </View>
    </View>
  );
}
