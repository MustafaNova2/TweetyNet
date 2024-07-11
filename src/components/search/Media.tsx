import { DetailTweet } from "@/interfaces/tweet.interface"
import Tweets from "../cards/tweets/Tweets";
import PaginationButtons from "../sharing/PaginationButtons";

interface Props {
  tweets: DetailTweet[] | undefined;
  userId: string;
}

const Media = ({ tweets, userId, page, queryQ }: Props) => {
	const path = `/search?q=${queryQ}&f=media`;

	return tweets?.data.length ? (
		<>
			{tweets.data.map((tweet) => (
				<Tweets key={tweet.id} tweet={tweet} userId={userId} />
			))}

			<PaginationButtons
				currentPage={page}
				currentPath={path}
				hasNext={tweets.hasNext}
			/>
		</>
	) : null;
};

export default Media;
