import Logger from "bunyan";
import { BaseCache } from "./base.cache";
import { config } from "@root/config";
import { ANISavePostToCache } from "@post/interfaces/post.interface";
import { ServerError } from "@global/helpers/error-handler";



const log:Logger = config.createLogger('postCach');

export class PostCache extends BaseCache {
  constructor(){
    super('postCach');
  }

  public async savePostToCache(data: ANISavePostToCache): Promise<void>{
    const {key, currentUserId, uId, createdPost}  = data;

    const {
      _id,
      userId,
      username,
      email,
      avatarColor,
      profilePicture,
      post,
      bgColor,
      feelings,
      privacy,
      gifUrl,
      commentsCount,
      imgVersion,
      imgId,
      reactions,
      createdAt
    } = createdPost;

    const firstList: string[] = [
      '_id',
      `${_id}`,
      'userId',
      `${userId}`,
      'username',
      `${username}`,
      'email',
      `${email}`,
      'avatarColor',
      `${avatarColor}`,
      'profilePicture',
      `${profilePicture}`,
      'post',
      `${post}`,
      'bgColor',
      `${bgColor}`,
      'feelings',
      `${feelings}`,
      'privacy',
      `${privacy}`,
      'gifUrl',
      `${gifUrl}`
    ];


     const secondList: string[] = [
      'commentsCount',
      JSON.stringify(commentsCount),
      'reactions',
      JSON.stringify(reactions),
      'profilePicture',
      `${profilePicture}`,
      'imgVersion',
      `${imgVersion}`,
      'imgId',
      `${imgId}`,
      'createdAt',
      JSON.stringify(createdAt)
    ];

    const dataToSave: string[] = [...firstList, ...secondList];


    try {
      if(!this.client.isOpen){
        await this.client.connect();
      }

      const postCount: string[] = await this.client.HMGET(`users:${currentUserId}`, 'postsCount');
      const multi = this.client.multi();
      multi.ZADD('post', {score: parseInt(uId, 10), value: `${key}`});
      multi.HSET(`posts:${key}`, dataToSave);
      const count: number = parseInt(postCount[0], 10) + 1;
      multi.HSET(`users:${currentUserId}`, ['postsCount', count])
      multi.exec();
    } catch (error) {
      log.error(error);
      throw new ServerError('Server error, try again')
    }
  }
}
