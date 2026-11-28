import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import type { IconType } from 'react-icons';
import {
  FaAlignLeft,
  FaArrowUpRightFromSquare,
  FaCalendarDays,
  FaCircleInfo,
  FaCode,
  FaGithub,
  FaJava,
  FaUsers,
  FaVideo,
} from 'react-icons/fa6';
import {
  SiAngular,
  SiCodeigniter,
  SiCss,
  SiFigma,
  SiHtml5,
  SiIonic,
  SiJavascript,
  SiNextdotjs,
  SiPhp,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTypescript,
  SiXml,
} from 'react-icons/si';
import { Modal } from '../Modal/Modal';
import {
  IframeContainer,
  ImgContainer,
  ProjectCardButton,
  ProjectContainer,
  ProjectDetailIcon,
  ProjectDetailRow,
  ProjectMetadataRow,
  ProjectMetadataLabel,
  ProjectModalMetadata,
  ProjectTechnologyList,
  ProjectTechnologyBadge,
  ProjectTechnologyIcon,
  ProjectsDetails,
  ProjectsFeaturesList,
  ProjectsList,
  ProjectsSection,
  ProjectsTitle,
} from './Projects.styled';
import { ProjectsTexts } from '@/constants/texts_EN';
import type {
  Project,
  ProjectMedia,
  ProjectTechnology,
  ProjectTextContent,
  LinkDescription,
  ProjectsText,
} from '@/interfaces/Text';
import { Details, Li, Link, Paragraph, SectionSubtitle, Summary } from '@/styles/GlobalStyle';
import { theme } from '@/styles/theme';

const technologyIcons: Record<ProjectTechnology, { label: string; Icon: IconType }> = {
  react: { label: 'React', Icon: SiReact },
  ionic: { label: 'Ionic', Icon: SiIonic },
  typescript: { label: 'TypeScript', Icon: SiTypescript },
  nextjs: { label: 'Next.js', Icon: SiNextdotjs },
  html: { label: 'HTML5', Icon: SiHtml5 },
  css: { label: 'CSS', Icon: SiCss },
  javascript: { label: 'JavaScript', Icon: SiJavascript },
  php: { label: 'PHP', Icon: SiPhp },
  codeigniter: { label: 'CodeIgniter', Icon: SiCodeigniter },
  java: { label: 'Java', Icon: FaJava },
  springBoot: { label: 'Spring Boot', Icon: SiSpringboot },
  angular: { label: 'Angular', Icon: SiAngular },
  python: { label: 'Python', Icon: SiPython },
  tkinter: { label: 'Tkinter', Icon: FaCode },
  figma: { label: 'Figma', Icon: SiFigma },
  xml: { label: 'XML', Icon: SiXml },
};

const getProjectDetailIcon = (detail: ProjectTextContent): IconType => {
  if (typeof detail === 'string') {
    return /author|autor/i.test(detail) ? FaUsers : FaCircleInfo;
  }

  if (detail.linkHref.includes('github.com')) {
    return FaGithub;
  }

  if (detail.linkHref.includes('youtu')) {
    return FaVideo;
  }

  if (detail.linkHref.includes('figma.com')) {
    return SiFigma;
  }

  return FaArrowUpRightFromSquare;
};

const renderProjectContent = (content: ProjectTextContent): ReactNode => {
  if (typeof content === 'string') {
    return content;
  }

  return (
    <>
      {content.before}
      <Link href={content.linkHref} target="_blank" rel="noopener noreferrer">
        {content.linkText}
      </Link>
      {content.after}
    </>
  );
};

const renderProjectMedia = (media: ProjectMedia) => {
  if (media.type === 'iframe') {
    return (
      <IframeContainer>
        <iframe src={media.src} title={media.title} allowFullScreen />
      </IframeContainer>
    );
  }

  return (
    <ImgContainer>
      <Image
        className={media.className}
        src={media.src}
        width={media.width}
        height={media.height}
        alt={media.alt}
        unoptimized
      />
    </ImgContainer>
  );
};

const renderProjectDetails = (
  details: ProjectTextContent[],
  projectTitle: string,
  indented = false
) => (
  <ProjectsFeaturesList $indented={indented}>
    {details.map((detail, index) => {
      const DetailIcon = getProjectDetailIcon(detail);

      return (
        <Li key={`${projectTitle}-${index}`}>
          <ProjectDetailRow>
            <ProjectDetailIcon>
              <DetailIcon aria-hidden="true" />
            </ProjectDetailIcon>
            <span>{renderProjectContent(detail)}</span>
          </ProjectDetailRow>
        </Li>
      );
    })}
  </ProjectsFeaturesList>
);

const Projects = ({ texts }: { texts: ProjectsText }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const githubLink = selectedProject?.details?.find(
    (detail): detail is LinkDescription =>
      typeof detail !== 'string' && detail.linkHref.includes('github.com')
  );
  const projectDetails = selectedProject?.details?.filter((detail) => detail !== githubLink);
  const hasCollapsibleDetails = (projectDetails?.length ?? 0) > 1;

  return (
    <ProjectsSection id="projects">
      <SectionSubtitle fontWeight={theme.fontWeight.light}>{texts.title}</SectionSubtitle>
      <Modal
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title ?? ProjectsTexts.detailsLabel}
      >
        {selectedProject && (
          <>
            <ProjectsDetails>
              <ProjectDetailRow>
                <ProjectDetailIcon>
                  <FaAlignLeft aria-hidden="true" />
                </ProjectDetailIcon>
                <div>
                  <ProjectMetadataLabel>{texts.descriptionLabel}:</ProjectMetadataLabel>{' '}
                  <Paragraph>{renderProjectContent(selectedProject.description)}</Paragraph>
                </div>
              </ProjectDetailRow>
              <ProjectModalMetadata>
                {Boolean(selectedProject.technologies?.length) && (
                  <ProjectMetadataRow>
                    <ProjectDetailIcon>
                      <FaCode aria-hidden="true" />
                    </ProjectDetailIcon>
                    <div>
                      <ProjectMetadataLabel>{texts.technologiesLabel}:</ProjectMetadataLabel>
                      <ProjectTechnologyList>
                        {selectedProject.technologies?.map((technology) => {
                          const { Icon, label } = technologyIcons[technology];

                          return (
                            <ProjectTechnologyBadge key={technology}>
                              <ProjectTechnologyIcon>
                                <Icon aria-hidden="true" />
                              </ProjectTechnologyIcon>
                              {label}
                            </ProjectTechnologyBadge>
                          );
                        })}
                      </ProjectTechnologyList>
                    </div>
                  </ProjectMetadataRow>
                )}
                {selectedProject.date && (
                  <ProjectMetadataRow>
                    <ProjectDetailIcon>
                      <FaCalendarDays aria-hidden="true" />
                    </ProjectDetailIcon>
                    <span>
                      <ProjectMetadataLabel>{texts.createdLabel}:</ProjectMetadataLabel>{' '}
                      {selectedProject.date}
                    </span>
                  </ProjectMetadataRow>
                )}
                {selectedProject.updatedDate && (
                  <ProjectMetadataRow>
                    <ProjectDetailIcon>
                      <FaCalendarDays aria-hidden="true" />
                    </ProjectDetailIcon>
                    <span>
                      <ProjectMetadataLabel>{texts.updatedLabel}:</ProjectMetadataLabel>{' '}
                      {selectedProject.updatedDate}
                    </span>
                  </ProjectMetadataRow>
                )}
                {githubLink && (
                  <ProjectMetadataRow>
                    <ProjectDetailIcon>
                      <FaGithub aria-hidden="true" />
                    </ProjectDetailIcon>
                    <span>{renderProjectContent(githubLink)}</span>
                  </ProjectMetadataRow>
                )}
              </ProjectModalMetadata>
              {hasCollapsibleDetails ? (
                <Details>
                  <Summary>{selectedProject.detailsTitle ?? texts.detailsLabel}</Summary>
                  {selectedProject.detailsDescription && (
                    <Paragraph>{selectedProject.detailsDescription}</Paragraph>
                  )}
                  {renderProjectDetails(projectDetails ?? [], selectedProject.title, true)}
                </Details>
              ) : (
                <>
                  {selectedProject.detailsDescription && (
                    <ProjectDetailRow>
                      <ProjectDetailIcon>
                        <FaCircleInfo aria-hidden="true" />
                      </ProjectDetailIcon>
                      <span>{selectedProject.detailsDescription}</span>
                    </ProjectDetailRow>
                  )}
                  {projectDetails?.length === 1 &&
                    renderProjectDetails(projectDetails, selectedProject.title)}
                </>
              )}
            </ProjectsDetails>
          </>
        )}
      </Modal>
      <ProjectsList>
        {texts.projects.map((project) => (
          <ProjectContainer key={project.title}>
            <ProjectCardButton type="button" onClick={() => setSelectedProject(project)}>
              <ProjectsTitle>{project.title}</ProjectsTitle>
              {project.media && renderProjectMedia(project.media)}
            </ProjectCardButton>
          </ProjectContainer>
        ))}
      </ProjectsList>
    </ProjectsSection>
  );
};

export default Projects;
