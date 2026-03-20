import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const Card = styled.div`
  background: #fff;
  border: 1px solid #e66767;
  display: flex;
  flex-direction: column;
  cursor: pointer;
`;

const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 217px;
  overflow: hidden;
`;

const CardImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

const Tag = styled.span`
  position: absolute;
  top: 16px;
  right: 16px;
  background: #e66767;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  padding: 6px 10px;
`;

const CardBody = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const CardTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const CardName = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: #e66767;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 18px;
  font-weight: 700;
  color: #e66767;
`;

const StarIcon = styled.span`
  font-size: 20px;
`;

const Description = styled.p`
  font-size: 14px;
  color: #4b4b4b;
  line-height: 22px;
  flex: 1;
  margin-bottom: 20px;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const KnowMoreBtn = styled.button`
  background: #e66767;
  color: #fff;
  border: none;
  font-size: 14px;
  font-weight: 700;
  padding: 10px 0;
  cursor: pointer;
  width: 100%;
  font-family: 'Roboto', sans-serif;
  transition: background 0.2s;

  &:hover {
    background: #c05151;
  }
`;

const RestaurantCard = ({ restaurant }) => {
  const navigate = useNavigate();

  return (
    <Card>
      <ImageWrapper>
        <CardImage src={restaurant.image} alt={restaurant.name} />
        <Tag>{restaurant.tag}</Tag>
      </ImageWrapper>
      <CardBody>
        <CardTop>
          <CardName>{restaurant.name}</CardName>
          <Rating>
            {restaurant.rating} <StarIcon>⭐</StarIcon>
          </Rating>
        </CardTop>
        <Description>{restaurant.description}</Description>
        <KnowMoreBtn onClick={() => navigate(`/restaurante/${restaurant.id}`)}>
          Saiba mais
        </KnowMoreBtn>
      </CardBody>
    </Card>
  );
};

export default RestaurantCard;
