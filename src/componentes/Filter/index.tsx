import React from 'react';
import { TouchableOpacity, TouchableOpacityProps, Text } from "react-native";


import styles from "./styles";
import { FilterStatus } from "../../Types/FilterStatus";
import { StatusIcon } from "../StatusIcon";

type Props = TouchableOpacityProps & {
  status: FilterStatus;
  isActive?: boolean;
}

export function Filter({ status, isActive, ...rest }: Props){
  return(
    <TouchableOpacity 
      style={[styles.container, isActive && styles.containerActive]}
      activeOpacity={0.7} 
      {...rest}>
        
      <StatusIcon status={status} isActive={isActive} />
      <Text style={[styles.title, isActive && styles.titleActive]}>
        {status === FilterStatus.PRODUTO ? 'Produto' : 'Serviço'}
      </Text>
    </TouchableOpacity>
  )
}