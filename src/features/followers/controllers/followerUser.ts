import {Request, Response} from "express";
import {ObjectId} from "mongodb";
import HTTP_STATUS from "http-status-codes";
import { FollowerCache } from "@service/redis/followe.cache";
import { UserCache } from "@service/redis/user.cache";
import { ANIUserDocument } from "@user/interfaces/user.interface";
import { ANIFollowersData } from "../interfaces/follower.interface";
import mongoose from "mongoose";
import {socketIOFollowerObject} from "@socket/follower";


const followerCache: FollowerCache = new FollowerCache();
const userCache: UserCache = new UserCache();


export class Add {
  public  async follower(req: Request, res: Response): Promise<void>{
    const { followerId } = req.params;

    const followersCount: Promise<void> = followerCache.updateFollowersCountInCache(`${followerId}`, 'followersCount', 1);
    const followeeCount: Promise<void> = followerCache.updateFollowersCountInCache(`${req.currentUser!.userId}`, 'followingCount', 1);

    await Promise.all([followersCount, followeeCount]);

    const cachedFollower: Promise<ANIUserDocument> = userCache.getUserFromCache(followerId) as Promise<ANIUserDocument>;
    const cachedFollowee: Promise<ANIUserDocument> = userCache.getUserFromCache(`${req.currentUser!.userId}`) as Promise<ANIUserDocument>;

    const response: [ANIUserDocument, ANIUserDocument] = await Promise.all([cachedFollower, cachedFollowee]);

    const followerObject: ObjectId = new ObjectId();
    const addFollowerData: ANIFollowersData = Add.prototype.userData(response[0]);

    socketIOFollowerObject.emit("add follower", addFollowerData);

    const addFollowerToCache: Promise<void> = followerCache.saveFollowerToCache(`followers:${req.currentUser!.userId}`,`${followerId}`);
    const addFolloweeToCache: Promise<void> = followerCache.saveFollowerToCache(`following:${followerId}`, `${req.currentUser!.userId}`);

    await Promise.all([addFollowerToCache, addFolloweeToCache])

    res.status(HTTP_STATUS.OK).json({message: 'Following user now'})
  }

  private userData(user: ANIUserDocument): ANIFollowersData {
      return {
        _id: new mongoose.Types.ObjectId(user._id),
        username: user.username!,
        avatarColor: user.avatarColor!,
        postCount: user.postsCount,
        followersCount: user.followersCount,
        followingCount: user.followingCount,
        profilePicture: user.profilePicture,
        uId: user.id!,
        userProfile: user
      };
  }


}
