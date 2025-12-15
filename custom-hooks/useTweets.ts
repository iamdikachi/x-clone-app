import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {createTweet, getTweets} from "../services/tweet";

export const usePostTweet = () => {
    const   queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      user_id,
      content,
      tweetsImage,
    }: {
      user_id: string;
      content: string | null;
      tweetsImage: File | null;
    }) => createTweet(user_id, content, tweetsImage),
    onSuccess: () => {
                queryClient.invalidateQueries({queryKey: ['tweets']})
    }
  });
};


export const useGetTweets = () => {
  return useQuery({
    queryKey: ['tweets'],
    queryFn: getTweets
  })
}