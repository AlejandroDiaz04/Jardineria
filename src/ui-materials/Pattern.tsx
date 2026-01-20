import React from "react";
import styled from "styled-components";

const Pattern = () => {
  return (
    <StyledWrapper>
      <div className="container" />
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .container {
    position: fixed;
    top: 0;
    left: 0;
    --bg: radial-gradient(#000 5%, #0000 6%);
    --size: 3rem;
    width: 100vw;
    height: 100vh;
    /* Add your background pattern here */
    /* background-color: lightblue; */
    background-image: radial-gradient(#000 5%, #0000 6%),
      radial-gradient(#000 5%, #0000 6%);
    background-position: 0 0, calc(var(--size) / 2) calc(var(--size) / 2);
    background-size: var(--size) var(--size);
    z-index: -1;
  }
`;

export default Pattern;
