import React from 'react';
import styled from 'styled-components';

const Card = styled.div`
  background: #fff;
  border: 1px solid #e66767;
  display: flex;
  flex-direction: column;
`;

const CardImage = styled.img`
  width: 100%;
  height: 167px;
  object-fit: cover;
  display: block;
`;

const CardBody = styled.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const ProductName = styled.h3`
  font-size: 16px;
  font-weight: 700;
  color: #e66767;
  margin-bottom: 10px;
`;

const ProductDescription = styled.p`
  font-size: 12px;
  color: #4b4b4b;
  line-height: 18px;
  flex: 1;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const AddToCartBtn = styled.button`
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

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <Card>
      <CardImage src={product.image} alt={product.name} />
      <CardBody>
        <ProductName>{product.name}</ProductName>
        <ProductDescription>{product.description}</ProductDescription>
        <AddToCartBtn onClick={() => onAddToCart && onAddToCart(product)}>
          Adicionar ao carrinho
        </AddToCartBtn>
      </CardBody>
    </Card>
  );
};

export default ProductCard;
