import React, { useState, useEffect } from "react";
import styled from "styled-components";
import protocolsService, {
  Protocol,
} from "../../services/protocols/protocols.service";

const SelectContainer = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.text};
`;

const Select = styled.select`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background-color: ${(props) => props.theme.colors.input};
  color: ${(props) => props.theme.colors.text};
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
  }
`;

interface ProtocolSelectorProps {
  onSelect: (protocol: Protocol | null) => void;
  selectedProtocolId?: number;
}

const ProtocolSelector: React.FC<ProtocolSelectorProps> = ({
  onSelect,
  selectedProtocolId,
}) => {
  const [protocols, setProtocols] = useState<Protocol[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProtocols = async () => {
      try {
        const data = await protocolsService.findAll();
        setProtocols(data);
        if (data.length === 0) {
          await protocolsService.seed();
          const seededData = await protocolsService.findAll();
          setProtocols(seededData);
        }
      } catch (error) {
        console.error("Error fetching protocols", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProtocols();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = parseInt(e.target.value);
    if (isNaN(id)) {
      onSelect(null);
    } else {
      const protocol = protocols.find((p) => p.id === id) || null;
      onSelect(protocol);
    }
  };

  if (loading) return <div>Carregando protocolos...</div>;

  return (
    <SelectContainer>
      <Label>Protocolo Terapêutico</Label>
      <Select onChange={handleChange} value={selectedProtocolId || ""}>
        <option value="">Selecione um protocolo...</option>
        {protocols.map((protocol) => (
          <option key={protocol.id} value={protocol.id}>
            {protocol.name} ({protocol.approach})
          </option>
        ))}
      </Select>
    </SelectContainer>
  );
};

export default ProtocolSelector;
