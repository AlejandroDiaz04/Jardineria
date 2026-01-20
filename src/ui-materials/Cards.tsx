import React from "react";
import styled from "styled-components";
import maceta from "/img/maseta-png.png";

const Card = () => {
  return (
    <StyledWrapper>
      <div className="YoutubeVideo">
        <div className="Image" />
        <div className="Icon" />
        <div className="Title">
          Expertos en el area de paisajismo y jardineria
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .YoutubeVideo {
    width: 250px;
    height: 220px;
    background: transparent;
  }

  .Image {
    width: 250px;
    height: 154px;
    border-radius: 10px;
    background-image: url("/img/imagen3.jpg");
    background-size: cover;
    background-position: center;
  }

  .Icon {
    width: 40px;
    height: 40px;
    border-radius: 100px;
    float: right;
    transform: translate(0px, 10px);
    background-image: url(${maceta});
    background-size: cover;
    background-position: center;
  }

  .Title {
    font-family: "MonumentExtended", sans-serif;
    font-weight: 400;
    line-height: 18px;
    margin-top: 10px;
    width: 180px;
    height: 15px;
    border-radius: 2px;
    float: right;
    color: white;
    transform: translate(-15px, 10px);
  }

  .Name {
    width: 100px;
    height: 15px;
    border-radius: 2px;
    float: right;
    color: white;
    transform: translate(-15px, 20px);
  }
`;

export default Card;
