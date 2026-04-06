import { useState, useLayoutEffect, useRef } from "react";
import styled from "styled-components";
import { MessageContent } from "../../pages/clientPages/clientChat/styles";
import { ChevronDown, ChevronUp } from "lucide-react";

interface ExpandableMessageProps {
  content: string;
  sender: "client" | "psychologist";
}

const TextContainer = styled.div<{ $lineClamp: number; $isExpanded: boolean }>`
  display: -webkit-box;
  -webkit-line-clamp: ${(props) =>
    props.$isExpanded ? "unset" : props.$lineClamp};
  -webkit-box-orient: vertical;
  overflow: hidden;
  white-space: pre-wrap;
  word-break: break-word;
`;

const ToggleButton = styled.button<{ $sender: "client" | "psychologist" }>`
  background: none;
  border: none;
  color: ${(props) =>
    props.$sender === "client"
      ? "rgba(255, 255, 255, 1)"
      : props.theme.colors.text}; /* Theme-aware neutral color */
  font-size: 0.75rem;
  font-weight: 700; /* Bolder */
  cursor: pointer;
  padding: 4px 0;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 4px;

  &:hover {
    text-decoration: underline;
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

export const ExpandableMessage = ({
  content,
  sender,
}: ExpandableMessageProps) => {
  const [linesToShow, setLinesToShow] = useState(4);
  const [showButton, setShowButton] = useState(false);
  const [buttonType, setButtonType] = useState<"more" | "less">("more");

  const textRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (textRef.current) {
      const { scrollHeight, clientHeight } = textRef.current;

      // Logic to determine button state based on current render
      if (scrollHeight > clientHeight) {
        // If overflowing, we definitely need a 'More' button
        setShowButton(true);
        setButtonType("more");
      } else {
        // If not overflowing (fits in current container)

        // Check if we are in an "expanded" state (more than 4 lines allowed)
        if (linesToShow > 4) {
          // If we allow more than 4 lines and it fits, it means it's fully visible.
          // Show 'Less' button.
          setShowButton(true);
          setButtonType("less");
        } else {
          // If we are at base 4 lines and it fits, no button needed.
          setShowButton(false);
        }
      }
    }
  }, [linesToShow, content]);

  const handleToggle = () => {
    if (buttonType === "less") {
      // Collapse: Reset lines AND force button type to 'more' immediately
      // so that the next render clamps the text, enabling the effect to correct itself if needed.
      setLinesToShow(4);
      setButtonType("more");
    } else {
      setLinesToShow((prev) => prev + 4);
    }
  };

  return (
    <MessageContent $sender={sender}>
      <TextContainer
        ref={textRef}
        $lineClamp={linesToShow}
        $isExpanded={buttonType === "less"}
      >
        {content}
      </TextContainer>

      {showButton && (
        <ToggleButton $sender={sender} onClick={handleToggle}>
          {buttonType === "more" ? (
            <>
              Mostrar mais <ChevronDown />
            </>
          ) : (
            <>
              Mostrar menos <ChevronUp />
            </>
          )}
        </ToggleButton>
      )}
    </MessageContent>
  );
};
