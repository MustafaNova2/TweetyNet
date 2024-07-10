import { getTweetsAction } from '@/actions/tweet.action';
import { getUserAction } from '@/actions/user.action';
import ShowTweetsData from '@/components/home/ShowTweetsData';
import { currentUser } from '@clerk/nextjs';
import { redirect } from 'next/navigation';

interface Props {
	params: {
		tweetId: string;
		username: string;
	};
	searchParams: {
		page: string;
	};
}

const Page = async ({ params, searchParams }: Props) => {
	const { tweetId, username } = params;
	const { page: qPage } = searchParams;
	const page = isValidPage(qPage);

	const [clerkUser, user] = await Promise.all([
		clerkCurrentUser(),
		getUserByUsernameAction(username),
	]);
	if (!clerkUser) return null;

	const currentUser = await getUserAction(clerkUser.id);
	if (!currentUser) redirect("/");

  const initialDataTweets = await getTweetsAction({
    userId: user.id,
    parentId: tweetId,
    isFollowing: false
  })

  return (
    <>
      {
        initialDataTweets
          ? (
            <ShowTweetsData
              initialDataTweets={initialDataTweets}
              isFollowing={false}
              parentId={tweetId}
              userId={user.id}
            />
          )
          : null
      }
    </>
  )
}

					<PaginationButtons
						currentPage={page}
						currentPath={`/${user?.username}/status/${tweetId}`}
						hasNext={tweets.hasNext}
					/>
				</>
			) : null}
		</>
	);
};

export default Page;
