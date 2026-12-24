export interface AboutHeroDataDto {
  titlePart1: string;
  highlight1: string;
  titlePart2: string;
  highlight2: string;
  titlePart3: string;
  imageSrc: string;
  imageAlt: string;
  metric1Value: string;
  metric1Label: string;
  metric2Value: string;
  metric2Label: string;
  metricDescription: string;
  ctaText: string;
  ctaHref: string;
}

export interface AboutCollageImageDto {
  id: string;
  src: string;
  alt: string;
  className?: string;
}

export interface AboutMissionDataDto {
  missionText: string;
  collageImages: AboutCollageImageDto[];
}

export interface AboutTeamMemberDto {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  imageSrc: string;
  imageAlt: string;
  thumbnailSrc: string;
}

export interface AboutTeamDataDto {
  badge: string;
  title: string;
  subtitle: string;
  members: AboutTeamMemberDto[];
}

export interface AboutPedagogyFeatureDto {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface AboutPedagogyDataDto {
  badge: string;
  title: string;
  subtitle: string;
  features: AboutPedagogyFeatureDto[];
}

export interface AboutStoryDataDto {
  badge: string;
  title: string;
  description: string;
  quote: string;
  author: string;
  imageSrc: string;
  imageAlt: string;
  floatingCardTitle: string;
  floatingCardDesc: string;
}

export interface AboutPageDataDto {
  hero: AboutHeroDataDto;
  mission: AboutMissionDataDto;
  team: AboutTeamDataDto;
  pedagogy: AboutPedagogyDataDto;
  story: AboutStoryDataDto;
}

