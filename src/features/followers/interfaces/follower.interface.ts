import { ANIUserDocument } from "@user/interfaces/user.interface";
import mongoose, {Document} from "mongoose";
import {ObjectId} from "mongodb";

export interface ANIFollowers {
  userId: string;
}

export interface ANIFollowerDocument extends Document{
  _id: mongoose.Types.ObjectId | string;
  followerId: mongoose.Types.ObjectId;
  followeeId: mongoose.Types.ObjectId;
  createdAt?: Date
}

export interface ANIFollowersData {
  avatarColor: string;
  followersCount: number;
  followingCount: number;
  profilePicture: string;
  postCount: number;
  username: string;
  uId: string;
  _id?: mongoose.Types.ObjectId;
  userProfile?: ANIUserDocument;
}

export interface ANIFollowerJobData {
  keyOne?: string;
  keyTwo?: string;
  username?: string;
  followerDocumentId?: ObjectId;
}

export interface ANIBlockedUserJobData {
  keyOne?: string;
  keyTwo?: string;
  type?: string;
}
