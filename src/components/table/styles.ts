import styled from "styled-components";

export const TableContainer = styled.div`
  width: 100%;
  overflow-x: auto;
  background: ${(props) => props.theme.colors.card};
  border-radius: 12px;
  box-shadow: ${(props) => props.theme.shadow};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;

  @media (max-width: 768px) {
    display: block;
    width: 100%;
  }
`;

export const Thead = styled.thead`
  background: ${(props) =>
    props.theme.colors.background === "#0F172A"
      ? props.theme.colors.input
      : props.theme.colors.light};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};

  @media (max-width: 768px) {
    display: none; /* Hide headers on mobile */
  }
`;

export const Tbody = styled.tbody`
  @media (max-width: 768px) {
    display: block;
    width: 100%;
  }
`;

export const Th = styled.th`
  padding: 16px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
`;

export const Tr = styled.tr`
  border-bottom: 1px solid ${(props) => props.theme.colors.border};

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    padding: 16px;
    border-bottom: 8px solid ${(props) =>
    props.theme.colors.background === "#0F172A"
      ? props.theme.colors.background
      : props.theme.colors.light}; /* Separator between cards */
    
    &:last-child {
      border-bottom: none;
    }
  }
`;

export const Td = styled.td`
  padding: 16px;
  color: ${(props) => props.theme.colors.gray};

  @media (max-width: 768px) {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 0;
    font-size: 0.95rem;
    border-bottom: 1px solid ${(props) => props.theme.colors.border};

    &:last-child {
      border-bottom: none;
      padding-top: 16px;
      justify-content: flex-end; /* Actions at right or center */
      gap: 8px;
    }

    /* Add label from data-label prop */
    &::before {
      content: attr(data-label);
      font-weight: 600;
      color: ${(props) => props.theme.colors.text};
      margin-right: 16px;
    }
  }
`;
