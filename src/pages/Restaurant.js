import React, { useState } from 'react';
import styled from 'styled-components';
import RestaurantHeader from '../components/RestaurantHeader';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { restaurantDetail } from '../data';

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #fff8f2;
`;

const HeroBanner = styled.div`
  position: relative;
  width: 100%;
  height: 280px;
  overflow: hidden;
`;

const HeroImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: brightness(0.65);
`;

const HeroContent = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  max-width: 1024px;
  margin: 0 auto;
  padding: 16px;
  width: 100%;
`;

const CategoryTag = styled.span`
  display: block;
  font-size: 13px;
  color: #fff;
  font-weight: 400;
  margin-bottom: 8px;
`;

const RestaurantName = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: #fff;
`;

const MenuSection = styled.section`
  max-width: 1024px;
  margin: 0 auto;
  padding: 40px 16px;
  width: 100%;
  flex: 1;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px 48px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Restaurant = () => {
  const [cartCount, setCartCount] = useState(0);
  const restaurant = restaurantDetail;

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <PageWrapper>
      <RestaurantHeader cartCount={cartCount} />
      <HeroBanner>
        <HeroImage src={restaurant.heroImage} alt={restaurant.name} />
        <HeroContent>
          <CategoryTag>{restaurant.category}</CategoryTag>
          <RestaurantName>{restaurant.name}</RestaurantName>
        </HeroContent>
      </HeroBanner>
      <MenuSection>
        <ProductsGrid>
          {restaurant.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </ProductsGrid>
      </MenuSection>
      <Footer />
    </PageWrapper>
  );
};

export default Restaurant;
