import { TouchableOpacity, TouchableOpacityProps, Text } from "react-native";
import { FilterStatus } from "@/types/FilterStatus";
import { styles } from "./styles";
import { StatusIcon } from "../StatusIcons";

type Props = TouchableOpacityProps & {
  status: FilterStatus;
  isActive: boolean;
};

export function Filter({ status, isActive, ...res }: Props) {
  return (
    <TouchableOpacity
      style={[styles.container, { opacity: isActive ? 1 : 0.5 }]}
      {...res}
      activeOpacity={0.8}
    >
      <StatusIcon status={status} />
      <Text style={styles.title}>
        {status === FilterStatus.PENDING ? "Comprados" : "Pendentes"}
      </Text>
    </TouchableOpacity>
  );
}
