import { FilterStatus } from "../../Types/FilterStatus";
import { CircleDashed, CircleCheck } from "lucide-react-native";
import React from "react";

export function StatusIcon({status}: {status: FilterStatus}) {
  return status === FilterStatus.AVAILABLE ? (
    <CircleCheck size={18} color="#2c46b1" />
  ) : (
    <CircleDashed size={18} color="#000000"/>
  )
}