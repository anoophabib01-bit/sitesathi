import * as React from 'react';
/** Chat composer (G5 .chat-input): surface2 field, radius 12, solid accent send, quick hint chips below. */
export interface ChatInputProps {
  value?: string;
  onChange?: (v: string) => void;
  onSend?: () => void;
  placeholder?: string;
  hints?: string[];
  onHint?: (h: string) => void;
  style?: React.CSSProperties;
}
export function ChatInput(props: ChatInputProps): JSX.Element;
