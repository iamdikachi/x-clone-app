import { supabase } from "../lib/SupabaseClient";

export const createTweet = async (
  userId: string,
  content: string | null,
  tweetsImage: File | null
) => {
  let imageURL: string | null = null;
  let imagePath: string | null = null;

  // handle image uploaded

  if (tweetsImage) {
    const timestamp = Date.now();
    const path = `${timestamp}_${tweetsImage.name}`;
    const { error: imgError } = await supabase.storage
      .from("tweets-images")
      .upload(path, tweetsImage);

    if (imgError) {
      console.log("TweetImageUploadError:", imgError.message);
      return;
    }
    const {
      data: { publicUrl },
    } = supabase.storage.from("tweets-images").getPublicUrl(path);
    imageURL = publicUrl;
    imagePath = path;
  }
  // save tweet without image
  const { error: insertError } = await supabase.from("tweets").insert({
    user_id: userId,
    content: content || null,
    image_url: imageURL,
    image_path: imagePath,
  });

  if (insertError) {
    console.log("TweetInsertError", insertError.message);

    return;
  }

  return true;
};

export const getTweets = async () => {
  console.log('Fetching tweets...')
  const { error, data } = await supabase
    .from("tweets")
    .select(`*, profiles(id, username, name, avatar_url)`)
    .order("created_at", { ascending: false });
  if (error) {
    console.log("gettweets responses", {data, error});
  }
  if (error) {
    console.log("fetchtweestserrormessage", error)
  }
  console.log("tweets data:", data)
  console.log('tweets count', data?.length)

  return data || [];
};
