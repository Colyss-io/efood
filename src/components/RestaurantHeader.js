import React, { useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { LogoComponent } from './Header';

const Wrapper = styled.header`
  background-color: #fff8f2;
  padding: 18px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1024px;
  margin: 0 auto;
  padding: 18px 16px;
`;

const NavLink = styled(Link)`
  font-size: 18px;
  font-weight: 700;
  color: #e66767;
  text-decoration: none;
  &:hover { text-decoration: underline; }
`;

const CartText = styled.span`
  font-size: 15px;
  font-weight: 700;
  color: #e66767;
`;

const RestaurantHeader = ({ cartCount = 0 }) => {
  return (
    <div style={{ backgroundColor: '#fff8f2' }}>
      <Wrapper>
        <NavLink to="/">Restaurantes</NavLink>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <LogoComponent />
        </Link>
        <CartText>{cartCount} produto(s) no carrinho</CartText>
      </Wrapper>
    </div>
  );
};

export default RestaurantHeader;
