import {
  exploreMetadata,
  explorePage,
  topicParams,
  type ExploreProps,
} from "@/components/ExplorePage";

export const dynamicParams = false;
export const generateMetadata = (props: ExploreProps) =>
  exploreMetadata("rankings", props);
export default function Page(props: ExploreProps) {
  return explorePage("rankings", props);
}
export const generateStaticParams = () => topicParams("rankings");
