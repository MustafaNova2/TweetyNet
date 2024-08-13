import { getTweetsBySearchAction } from "@/actions/tweet.action";
import { getUserAction, getUsersAction } from "@/actions/user.action";
import Latest from "@/components/search/Latest";
import Media from "@/components/search/Media";
import People from "@/components/search/People";
import Tabs from "@/components/search/Tabs";
import Top from "@/components/search/Top";
import NotFound from "@/components/sharing/NotFound";
import { isValidPage } from "@/lib/utils";
import { currentUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

interface Props {
	searchParams: {
		q: string;
		f: string;
		page: string;
	};
}

export const generateMetadata = async ({ searchParams }: Props) => {
  const { q: queryQ } = searchParams;

  return {
    title: `${queryQ} - Search`,
    openGraph: {
      title: `${queryQ} - Search`,
      siteName: "X (formerly Twitter)"
    }
  }
}

const Page = async ({ searchParams }: Props) => {
	const { q: queryQ, f: queryF, page: qPage } = searchParams;
	const page = isValidPage(qPage);
	if (!queryQ) redirect("/explore");

	const clerkUser = await currentUser();
	if (!clerkUser) return null;

	const user = await getUserAction(clerkUser.id);
	if (!user || "message" in user) redirect("/");

	const users = await getUsersAction({
		userId: user.id,
		isOnSearch: true,
		searchQuery: queryQ,
		page: queryF === "people" ? page : 0,
		size: 30,
	});

	const tweets = await getTweetsBySearchAction({
		searchQuery: queryQ,
		page,
	});

  /**
   * @DisplayContent - Tabs
   * Top
   * Latest
   * People
   * Media
   */
  const DisplayContent = () => {
    const Comp = {
      "top": <Top currentUser={user} queryQ={queryQ} people={people?.data} tweets={tweets} />,
      "latest": <Latest userId={user.id} tweets={tweets} />,
      "people": <People queryQ={queryQ} people={people?.data} currentUser={user} />,
      "media": <Media tweets={tweets} userId={user.id} />,
      "notfound": <NotFound title={`No results for "${queryQ}"`} description="Try searching for something else" />
    } as any

    if (!people?.data.length && !tweets?.length) return Comp["notfound"];
    if (typeof queryF == "undefined") return Comp["top"];

    return Comp[queryF.toLowerCase()];
  }

		return Comp[queryF.toLowerCase()];
	};

export default Page;