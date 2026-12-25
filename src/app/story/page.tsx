import type { Metadata } from "next";
import { BRAND } from "@/data/anniversary";
import { StoryExperience } from "@/components/story/StoryExperience";
import "./story.css";

export const metadata: Metadata = {
  title: {
    absolute: BRAND.title,
  },
  description: BRAND.description,
};

export default function StoryPage() {
  return <StoryExperience />;
}
