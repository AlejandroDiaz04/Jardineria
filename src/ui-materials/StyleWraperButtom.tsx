import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

interface VerMasButtomProps {
  href?: string;
}

const VerMasButtom: React.FC<VerMasButtomProps> = ({ href = "#" }) => {
  return (
    <StyledWrapper>
      <Link to={href} className="cta">
        <span>más información</span>
        <svg width="15px" height="10px" viewBox="0 0 13 10">
          <path d="M1,5 L11,5" />
          <polyline points="8 1 12 5 8 9" />
        </svg>
      </Link>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .cta {
    position: relative;
    margin: auto;
    padding: 12px 18px;
    transition: all 0.2s ease;
    border: none;
    background: none;
    cursor: pointer;
    text-decoration: none;
    display: inline-block;
  }

  .cta:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    border-radius: 50px;
    background: #2c5f2d;
    width: 45px;
    height: 45px;
    transition: all 0.3s ease;
    display: block;
    overflow: hidden;
    z-index: 1;
  }

  .cta::after {
    content: "Más información";
    position: absolute;
    top: 0;
    left: 0;
    border-radius: 50px;
    background: #fff;
    width: 9px;
    height: 21px;
    transition: all 0.3s ease;
    font-family: "Ubuntu", sans-serif;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 0.05em;
    white-space: nowrap;
    padding: 12px 18px;
    z-index: 2;
    color: transparent;
    -webkit-background-clip: text;
    background-clip: text;
    text-align: left;
  }

  .cta span {
    position: relative;
    font-family: "Ubuntu", sans-serif;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: #2c5f2d;
  }

  .cta svg {
    position: relative;
    top: 0;
    margin-left: 10px;
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke: #2c5f2d;
    stroke-width: 2;
    transform: translateX(-5px);
    transition: all 0.3s ease;
    z-index: 2;
  }

  .cta:hover:before {
    width: 100%;
  }
  .cta:hover::after {
    width: 100%;
  }

  .cta:hover svg {
    transform: translateX(0);
    stroke: #fff;
  }

  .cta:active {
    transform: scale(0.95);
  }
`;

export default VerMasButtom;
