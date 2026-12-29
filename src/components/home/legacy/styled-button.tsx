"use client";

import { styled } from "@compiled/react";

export const StyledButton = styled.button<{ color: string }>`
  color: ${(props) => props.color};
  background-color: transparent;
  padding: 6px 8px;
  border-radius: var(--radius-sm);
  width: 100%;
  font-family: inherit;
  font-size: 0.8125rem;
  font-weight: 600;
  border: 1px solid ${(props) => props.color};
`;
