import { styled } from 'styled-components';
import { Description } from '@/styles/GlobalStyle';
import { theme } from '@/styles/theme';

export const EducationSection = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: start;
  width: 100%;
`;

export const EducationTitle = styled(Description)`
  font-weight: ${theme.fontWeight.bold};
`;

export const EducationDescription = styled(Description)`
  padding-left: 8px;
`;

export const EducationList = styled.ul`
  list-style: none;
`;

export const EducationListDetail = styled.li`
  padding: 8px;
`;
