import { ReactNode, TableHTMLAttributes } from "react";
import {
  TableContainer,
  StyledTable,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
} from "./styles";

// Export styled components directly for usage
export { TableContainer, Thead, Tbody, Tr, Th, Td };

interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  children: ReactNode;
}

export const Table = ({ children, ...props }: TableProps) => {
  return (
    <TableContainer>
      <StyledTable {...props}>{children}</StyledTable>
    </TableContainer>
  );
};
