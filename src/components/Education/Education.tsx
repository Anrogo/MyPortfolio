import {
  EducationDescription,
  EducationList,
  EducationListDetail,
  EducationSection,
  EducationTitle,
} from './Education.styled';
import type { EducationText } from '@/interfaces/Text';
import { Description, SectionSubtitle, Text } from '@/styles/GlobalStyle';
import { theme } from '@/styles/theme';

const Education = ({ texts }: { texts: EducationText }) => {
  return (
    <EducationSection id="education">
      <SectionSubtitle fontWeight={theme.fontWeight.light}>{texts.title}</SectionSubtitle>
      <EducationList>
        {texts.education.map((education) => (
          <EducationListDetail key={education.title}>
            <EducationTitle>{education.title}</EducationTitle>
            <Text> ({education.dates})</Text>
            <br />
            <EducationDescription>{education.location}.</EducationDescription>
          </EducationListDetail>
        ))}
      </EducationList>
    </EducationSection>
  );
};

export default Education;
