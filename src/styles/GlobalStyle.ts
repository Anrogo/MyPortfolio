import { createGlobalStyle, styled } from 'styled-components';
import { theme } from './theme';

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    font-family: 'Inter', sans-serif;
    background-color: ${({ theme }) => theme.colors.blue1};
    background-image: ${({ theme }) =>
      `linear-gradient(${theme.backgroundOverlay}, ${theme.backgroundOverlay}), url('/images/olivar.webp')`};
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
    color: ${({ theme }) => theme.colors.blue4};
  }
`;

interface TextsProps {
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  lineHeight?: number;
  textAlign?: string;
}

export const Title = styled.span<TextsProps>`
  font-size: ${(props) => (props.fontSize ? props.fontSize : theme.fontSize.jumbo25)};
  font-weight: ${(props) => (props.fontWeight ? props.fontWeight : theme.fontWeight.bold)};
  color: ${(props) => props.color ?? props.theme.colors.blue4};
  line-height: ${(props) => (props.lineHeight ? props.lineHeight : theme.lineHeight.jumbo25)};

  @media (max-width: 768px) {
    font-size: ${theme.fontSize.jumbo};
  }

  @media (max-width: 500px) {
    font-size: ${theme.fontSize.xxl};
  }
`;

export const Subtitle = styled.span<TextsProps>`
  font-size: ${(props) => (props.fontSize ? props.fontSize : theme.fontSize.jumbo)};
  font-weight: ${(props) => (props.fontWeight ? props.fontWeight : theme.fontWeight.bold)};
  color: ${(props) => props.color ?? props.theme.colors.blue4};
  line-height: ${(props) => (props.lineHeight ? props.lineHeight : theme.lineHeight.jumbo)};

  @media (max-width: 500px) {
    font-size: ${theme.fontSize.xl};
  }
`;

export const Description = styled.span<TextsProps>`
  font-size: ${(props) => (props.fontSize ? props.fontSize : theme.fontSize.lg)};
  font-weight: ${(props) => (props.fontWeight ? props.fontWeight : theme.fontWeight.medium)};
  color: ${(props) => props.color ?? props.theme.colors.blue4};
  line-height: ${(props) => (props.lineHeight ? props.lineHeight : theme.lineHeight.xxl)};
  text-align: ${(props) => (props.textAlign ? props.textAlign : 'justify')};

  @media (max-width: 500px) {
    font-size: ${theme.fontSize.sm};
  }
`;

export const Text = styled.span<TextsProps>`
  font-size: ${(props) => (props.fontSize ? props.fontSize : theme.fontSize.md)};
  font-weight: ${(props) => (props.fontWeight ? props.fontWeight : theme.fontWeight.light)};
  color: ${(props) => props.color ?? props.theme.colors.blue4};
  line-height: ${(props) => (props.lineHeight ? props.lineHeight : theme.lineHeight.xl)};
  text-align: ${(props) => (props.textAlign ? props.textAlign : 'justify')};

  @media (max-width: 500px) {
    font-size: ${theme.fontSize.xs};
  }
`;

export const Paragraph = styled(Text)`
  display: block;
  margin-top: 4px;
  margin-left: 8px;
`;

export const MainContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 65%;
  padding: 40px;
  margin: 32px auto;
  background-color: ${({ theme }) => theme.colors.blue0};
  border-radius: 16px;
  box-shadow: ${({ theme }) => theme.shadows.panel};

  @media (max-width: 768px) {
    width: 75%;
    padding: 16px;
  }

  @media (max-width: 500px) {
    width: 85%;
    padding: 8px;
  }
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: ${theme.spacing.xxl};
  align-items: center;

  @media (max-width: 768px) {
    gap: ${theme.spacing.xl};
  }
`;

export const MainSection = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: ${theme.spacing.xxl};
  gap: ${theme.spacing.sm};

  @media (max-width: 768px) {
    margin: ${theme.spacing.md};
  }
`;

export const SectionSubtitle = styled(Subtitle)`
  width: 100%;
  display: flex;
  justify-content: center;
`;

export const Li = styled.li`
  @media (max-width: 500px) {
    font-size: ${theme.fontSize.xs};
  }
`;

export const Details = styled.details``;

export const Summary = styled.summary`
  cursor: pointer;
  color: ${({ theme }) => theme.colors.blue2};
  font-size: ${theme.fontSize.sm};
  padding: 4px 0px 4px 12px;

  @media (max-width: 500px) {
    font-size: ${theme.fontSize.xs};
  }
`;

export const Link = styled.a`
  color: ${({ theme }) => theme.colors.blue2};
  font-weight: ${theme.fontWeight.bold};
  text-decoration: none;
`;
