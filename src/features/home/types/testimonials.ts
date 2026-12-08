export interface TestimonialDto {
  id: string;
  quote: string;
  name: string;
  role: string;
  /** Optional org / focus tag shown after the role. */
  company?: string;
  /** Optional short takeaway line shown under the story. */
  message?: string;
  avatar: string;
}
