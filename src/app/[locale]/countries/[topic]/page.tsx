import {
  exploreMetadata,
  explorePage,
  topicParams,
  type ExploreProps,
} from "@/components/ExplorePage";

export const dynamicParams = false;
export const generateMetadata = (props: ExploreProps) =>
  exploreMetadata("countries", props);
export default function Page(props: ExploreProps) {
  return explorePage("countries", props);
}
export const generateStaticParams = () => topicParams("countries");
