import {
  exploreMetadata,
  explorePage,
  type ExploreProps,
} from "@/components/ExplorePage";

export const dynamicParams = false;
export const generateMetadata = (props: ExploreProps) =>
  exploreMetadata("merchants", props);
export default function Page(props: ExploreProps) {
  return explorePage("merchants", props);
}
