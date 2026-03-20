import React from 'react';
import styled from 'styled-components';
import Header from '../components/Header';
import Footer from '../components/Footer';
import RestaurantCard from '../components/RestaurantCard';
import { restaurants } from '../data';

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #fff8f2;
`;

const HeroSection = styled.section`
  background-color: #fff8f2;
  background-image: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 22px,
    rgba(230, 103, 103, 0.08) 22px,
    rgba(230, 103, 103, 0.08) 23px
  ),
  repeating-linear-gradient(
    90deg,
    transparent,
    transparent 22px,
    rgba(230, 103, 103, 0.08) 22px,
    rgba(230, 103, 103, 0.08) 23px
  );
  padding: 40px 16px 56px;
  text-align: center;
`;

const HeroTitle = styled.h1`
  font-size: 36px;
  font-weight: 900;
  color: #e66767;
  line-height: 1.3;
  max-width: 520px;
  margin: 0 auto;
`;

const RestaurantsSection = styled.section`
  max-width: 1024px;
  margin: 0 auto;
  padding: 40px 16px;
  width: 100%;
  flex: 1;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px 48px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Home = () => {
  return (
    <PageWrapper>
      <Header />
      <HeroSection>
        <HeroTitle>
          Viva experiências gastronômicas{'\n'}no conforto da sua casa
        </HeroTitle>
      </HeroSection>
      <RestaurantsSection>
        <Grid>
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </Grid>
      </RestaurantsSection>
      <Footer />
    </PageWrapper>
  );
};

export default Home;
