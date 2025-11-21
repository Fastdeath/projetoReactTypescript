import { FilterStatus } from "../../Types/FilterStatus";
import { Package, Wrench } from "lucide-react-native";
import React from "react";

export function StatusIcon({status, isActive}: {status: FilterStatus; isActive?: boolean}) {
  const color = isActive ? '#fff' : '#2c46b1';
  
  if (status === FilterStatus.PRODUTO) {
    return <Package size={20} color={color} />
  } else {
    return <Wrench size={20} color={color} />
  }
}