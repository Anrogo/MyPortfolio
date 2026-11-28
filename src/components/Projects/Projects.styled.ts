import { styled } from 'styled-components';
import { Description, MainSection } from '@/styles/GlobalStyle';
import { theme } from '@/styles/theme';

export const ProjectsSection = styled(MainSection)`
  width: 100%;
  gap: 32px;
`;

export const ProjectsDetails = styled.div``;

export const ProjectsList = styled.div`
  width: 100%;
  max-width: 1200px;
  margin-inline: auto;
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(min(100%, max(200px, calc((100% - 48px) / 4))), 1fr)
  );
  gap: 16px;
  align-items: start;
`;

export const ProjectsFeaturesList = styled.ul<{ $indented?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 8px;
  list-style-type: none;
  margin: 12px 0 0;
  padding: 0 0 0 ${({ $indented }) => ($indented ? '16px' : '0')};
`;

export const ProjectCardButton = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  text-align: center;
`;

export const ProjectModalMetadata = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 16px 0;
`;

export const ProjectDetailRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  line-height: ${theme.lineHeight.xxl};
`;

export const ProjectMetadataRow = styled(ProjectDetailRow)`
  align-items: flex-start;
  min-height: 32px;
`;

export const ProjectDetailIcon = styled.span`
  display: inline-flex;
  flex: 0 0 20px;
  align-items: center;
  justify-content: center;
  height: 20px;
  color: ${({ theme }) => theme.colors.blue2};
  font-size: ${theme.fontSize.md};
`;

export const ProjectMetadataLabel = styled.strong`
  color: ${({ theme }) => theme.colors.blue4};
`;

export const ProjectTechnologyList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
`;

export const ProjectTechnologyBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border: 1px solid ${({ theme }) => theme.project.detailBorder};
  border-radius: 999px;
  color: ${({ theme }) => theme.colors.blue4};
  font-size: ${theme.fontSize.xs};
  line-height: 1.2;
`;

export const ProjectTechnologyIcon = styled.span`
  flex: 0 0 auto;
  width: 14px;
  height: 14px;
  color: ${({ theme }) => theme.colors.blue2};

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`;

export const ProjectsTitle = styled(Description)`
  width: 100%;
  font-size: ${theme.fontSize.lg};
  font-weight: ${theme.fontWeight.bold};
  text-align: center;
  color: ${({ theme }) => theme.project.cardText};
`;

export const IframeContainer = styled.div`
  width: 100%;
  height: 240px;
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: center;

  iframe {
    display: block;
    width: auto;
    height: 100%;
    max-width: 100%;
    aspect-ratio: 375 / 812;
    border-radius: ${theme.spacing.xl};
  }
`;

export const ImgContainer = styled.div`
  width: 100%;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 8px;

  img {
    display: block;
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    border-radius: ${theme.spacing.xxl};
    clip-path: inset(0 round ${theme.spacing.xxl});
  }

  img.argamingImg {
    display: block;
    width: 100%;
    max-width: 600px;
    height: auto;
  }

  @media (max-width: 768px) {
    img {
      max-width: 90%;
    }
    img.argamingImg {
      width: 90vw;
      max-width: 100%;
    }
  }
`;

export const ProjectContainer = styled.div`
  box-sizing: border-box;
  width: 100%;
  height: 360px;
  min-width: 0;
  border-radius: 32px;
  padding: 16px;
  background-color: ${({ theme }) => theme.project.cardBackground};
  box-shadow: ${({ theme }) => theme.shadows.panel};
`;
