import Logger from "bunyan";
import { BaseCache } from "./base.cache";
import { config } from "@root/config";
import { ANISavePostToCache } from "@post/interfaces/post.interface";
import { ServerError } from "@global/helpers/error-handler";



const log:Logger = config.createLogger('followerCache');

export class FollowerCache extends BaseCache {
  constructor(){
    super('followersCache');
  }
  public async saveFollowerToCache(key: string, value: string): Promise<void>{
    try {
      if(!this.client.isOpen){
        await this.client.connect();
      }
      await this.client.LPUSH(key, value)
    } catch (error) {
      log.error(error);
      throw new ServerError('Server Error, Try again!')
    }
  }
  public async removeFollowerToCache(key: string, value: string): Promise<void>{
    try {
      if(!this.client.isOpen){
        await this.client.connect();
      }
      await this.client.LREM(key, 1, value)
    } catch (error) {
      log.error(error);
      throw new ServerError('Server Error, Try again!')
    }
  }
  public async updateFollowersCountInCache(key: string, props: string, value: number): Promise<void>{
    try {
      if(!this.client.isOpen){
        await this.client.connect();
      }
      await this.client.HINCRBY(`users: ${key}`, props, value)
    } catch (error) {
      log.error(error);
      throw new ServerError('Server Error, Try again!')
    }
  }
}
