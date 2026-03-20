import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const HeaderWrapper = styled.header`
  background-color: #fff8f2;
  padding: 24px 0;
  text-align: center;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Logo = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: 2px solid #e66767;
  padding: 6px 12px;
  font-size: 18px;
  font-weight: 700;
  color: #e66767;
  letter-spacing: 1px;
  text-decoration: none;

  span.fork {
    font-size: 20px;
  }
`;

export const LogoComponent = () => (
  <Logo>
    efood <span className="fork">🍴</span>
  </Logo>
);

const Header = () => {
  return (
    <HeaderWrapper>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <LogoComponent />
      </Link>
    </HeaderWrapper>
  );
};

export default Header;
