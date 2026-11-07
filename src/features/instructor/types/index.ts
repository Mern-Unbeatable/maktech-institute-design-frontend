export interface InstructorBenefitDto {
  id: string;
  title: string;
  description: string;
  iconName: "Globe" | "Award" | "Zap" | "Users" | string;
}

export interface InstructorHeroDataDto {
  title: string;
  description: string;
  benefits: InstructorBenefitDto[];
  imageSrc: string;
  imageAlt: string;
}

export interface InstructorSpecialityOptionDto {
  label: string;
  value: string;
}

export interface InstructorFormDataDto {
  title: string;
  description: string;
  disclaimer: string;
  submitButtonText: string;
  specialityOptions: InstructorSpecialityOptionDto[];
}

export interface InstructorPageDataDto {
  hero: InstructorHeroDataDto;
  form: InstructorFormDataDto;
}

export interface InstructorApplicationSubmissionDto {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  areaOfSpeciality: string;
  otherSpeciality?: string;
  address: string;
}

export interface InstructorSubmissionResponseDto {
  success: boolean;
  message: string;
}

