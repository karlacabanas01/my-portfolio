// From Uiverse.io by htwarriors108 - https://uiverse.io/htwarriors108/clever-swan-80
// MIT License, Copyright (c) htwarriors108 (HT WARRIORS)

import React from "react";
import "./glow-card.css";

type Props = { children: React.ReactNode };

const GlowCard: React.FC<Props> = ({ children }) => {
  return (
    <div className="kc-glow-card">
      <div className="kc-glow-card__content">{children}</div>
      <div className="kc-glow-card__shadow"></div>
    </div>
  );
};

export default GlowCard;
