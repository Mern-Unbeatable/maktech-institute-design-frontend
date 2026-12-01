import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import {
  SingleVideoPlayer,
  type SingleVideoPlayerProps,
} from "@/components/common/SingleVideoPlayer";
import { cn } from "@/lib/utils/cn";

export interface SingleVideoSectionProps extends SingleVideoPlayerProps {
  id?: string;
  paddingTop?: "none" | "sm" | "md" | "lg" | string;
  paddingBottom?: "none" | "sm" | "md" | "lg" | string;
  sectionClassName?: string;
}

/**
 * Universal Single Video Showcase Section matching Figma specification.
 *
 * LAYOUT:
 * - Surface: #FAF8F5 background with responsive container
 * - Video Card: centered player — full-width on mobile/tablet, viewport-capped on lg+
 */
export function SingleVideoSection({
  id = "video-showcase-section",
  videoSrc = "/institute-showcase.mp4",
  posterSrc,
  autoPlay = false,
  loop = false,
  muted = false,
  aspectRatio = "2/1",
  paddingTop = "lg",
  paddingBottom = "lg",
  sectionClassName,
  className,
}: SingleVideoSectionProps) {
  const ptClass =
    paddingTop === "none"
      ? "pt-0"
      : paddingTop === "sm"
        ? "pt-6 sm:pt-8"
        : paddingTop === "md"
          ? "pt-10 sm:pt-12"
          : paddingTop === "lg"
            ? "pt-14 sm:pt-16 lg:pt-20"
            : paddingTop;

  const pbClass =
    paddingBottom === "none"
      ? "pb-0"
      : paddingBottom === "sm"
        ? "pb-6 sm:pb-8"
        : paddingBottom === "md"
          ? "pb-10 sm:pb-12"
          : paddingBottom === "lg"
            ? "pb-14 sm:pb-16 lg:pb-20"
            : paddingBottom;

  return (
    <Section
      id={id}
      as="section"
      className={cn("bg-[#FAF8F5]", ptClass, pbClass, sectionClassName)}
    >
      <Container className="flex justify-center">
        <SingleVideoPlayer
          videoSrc={videoSrc}
          posterSrc={posterSrc}
          autoPlay={autoPlay}
          loop={loop}
          muted={muted}
          aspectRatio={aspectRatio}
          className={className}
        />
      </Container>
    </Section>
  );
}
