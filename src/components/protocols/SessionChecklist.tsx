import React, { useState, useEffect } from "react";
import styled from "styled-components";
import {
  Protocol,
  ProtocolStage,
  ProtocolItem,
} from "../../services/protocols/protocols.service";
import { CheckSquare, Square, ChevronRight, ChevronDown } from "lucide-react";

const Container = styled.div`
  background: ${(props) => props.theme.colors.card};
  border-radius: 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
  padding: 20px;
  margin-bottom: 24px;
`;

const Title = styled.h3`
  font-size: 1.1rem;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const StageContainer = styled.div`
  margin-bottom: 16px;
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 8px;
  overflow: hidden;
`;

const StageHeader = styled.div<{ $isOpen: boolean }>`
  background: ${(props) => props.theme.colors.light};
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};

  &:hover {
    background: ${(props) => props.theme.colors.border};
  }
`;

const ItemsList = styled.div<{ $isOpen: boolean }>`
  display: ${(props) => (props.$isOpen ? "block" : "none")};
  padding: 12px 16px;
  background: ${(props) => props.theme.colors.card};
`;

const ItemRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};

  &:last-child {
    border-bottom: none;
  }
`;

const Checkbox = styled.div<{ $checked: boolean }>`
  cursor: pointer;
  color: ${(props) =>
    props.$checked ? props.theme.colors.success : props.theme.colors.gray};
  margin-top: 2px;
`;

const ItemText = styled.span<{ $checked: boolean }>`
  color: ${(props) =>
    props.$checked ? props.theme.colors.gray : props.theme.colors.text};
  text-decoration: ${(props) => (props.$checked ? "line-through" : "none")};
  font-size: 0.95rem;
  flex: 1;
`;

const MandatoryBadge = styled.span`
  font-size: 0.7rem;
  background: #fee2e2;
  color: #ef4444;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 600;
  margin-left: 8px;
`;

interface SessionChecklistProps {
  protocol: Protocol;
  onChange?: (checkedItems: { [key: number]: boolean }) => void;
}

const SessionChecklist: React.FC<SessionChecklistProps> = ({
  protocol,
  onChange,
}) => {
  // State to track checked items: { [itemId]: boolean }
  const [checkedItems, setCheckedItems] = useState<{ [key: number]: boolean }>(
    {},
  );
  // State to track open stages: { [stageId]: boolean }
  const [openStages, setOpenStages] = useState<{ [key: number]: boolean }>({});

  // Initialize open stages (first one open by default)
  useEffect(() => {
    if (protocol.stages.length > 0) {
      setOpenStages({ [protocol.stages[0].id]: true });
    }
  }, [protocol]);

  const toggleItem = (itemId: number) => {
    const newCheckedItems = {
      ...checkedItems,
      [itemId]: !checkedItems[itemId],
    };
    setCheckedItems(newCheckedItems);
    if (onChange) {
      onChange(newCheckedItems);
    }
  };

  const toggleStage = (stageId: number) => {
    setOpenStages((prev) => ({
      ...prev,
      [stageId]: !prev[stageId],
    }));
  };

  return (
    <Container>
      <Title>Procoloco: {protocol.name}</Title>
      {protocol.stages.map((stage) => {
        const completedCount = stage.items.filter(
          (item) => checkedItems[item.id],
        ).length;
        const totalCount = stage.items.length;
        const isComplete = completedCount === totalCount && totalCount > 0;

        return (
          <StageContainer key={stage.id}>
            <StageHeader
              $isOpen={openStages[stage.id]}
              onClick={() => toggleStage(stage.id)}
            >
              <span>
                {stage.order}. {stage.name}
                <span
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: "normal",
                    marginLeft: "8px",
                    color: "#666",
                  }}
                >
                  ({completedCount}/{totalCount})
                </span>
              </span>
              {openStages[stage.id] ? (
                <ChevronDown size={18} />
              ) : (
                <ChevronRight size={18} />
              )}
            </StageHeader>
            <ItemsList $isOpen={openStages[stage.id]}>
              {stage.items.map((item) => (
                <ItemRow key={item.id}>
                  <Checkbox
                    $checked={checkedItems[item.id] || false}
                    onClick={() => toggleItem(item.id)}
                  >
                    {checkedItems[item.id] ? (
                      <CheckSquare size={20} />
                    ) : (
                      <Square size={20} />
                    )}
                  </Checkbox>
                  <ItemText $checked={checkedItems[item.id] || false}>
                    {item.description}
                    {item.isMandatory && (
                      <MandatoryBadge>Obrigatório</MandatoryBadge>
                    )}
                  </ItemText>
                </ItemRow>
              ))}
            </ItemsList>
          </StageContainer>
        );
      })}
    </Container>
  );
};

export default SessionChecklist;
