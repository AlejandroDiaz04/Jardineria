import React from "react";
import styled from "styled-components";

const ContactButton = () => {
  return (
    <StyledWrapper>
      <button className="cta">
        <span>Contact Us &nbsp;</span>
        <svg viewBox="0 0 13 10" height="10px" width="15px">
          <path d="M1,5 L11,5" />
          <polyline points="8 1 12 5 8 9" />
        </svg>
      </button>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .cta {
    position: relative;
    margin: auto;
    padding: 20px 30px;
    transition: all 0.2s ease;
    border: 3px solid #ffb7c5;
    border-radius: 50px;
    background: #ffffffff;
    cursor: pointer;
  }

  .cta:before {
    content: "";
    position: absolute;
    top: 4px;
    right: 0;
    display: block;
    border-radius: 50px;
    background: black;
    width: 60px;
    height: 60px;
    transition: all 0.8s ease;
  }

  .cta span {
    position: relative;
    font-family: Montserrat;
    font-size: 24px;
    color: black;
    font-weight: 500;
    letter-spacing: 0.05em;
  }

  .cta svg {
    position: relative;
    top: -4px;
    margin-left: 10px;
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke: black;
    stroke-width: 2;
    transform: translateX(-5px);
    transition: all 0.5s ease;
  }

  .cta:hover:before {
    width: 100%;
    background: white;
  }

  .cta:hover svg {
    transform: translateX(0);
    transition: all 2s ease;
  }

  .cta:active {
    transform: scale(0.95);
    transition: all 2s ease;
  }
`;

export default ContactButton;
