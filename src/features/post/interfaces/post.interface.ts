// import { IReactions } from '@root/features/reactions/interfaces/reaction.interface';
import { ObjectId } from 'mongodb';
import mongoose, { Document } from 'mongoose';

interface ANIReactions {
  like: number;
  love: number;
  happy: number;
  wow: number;
  sad: number;
  angry: number;
}
export interface ANIPostDocument extends Document {
  id?: string | mongoose.Types.ObjectId;
  userId: string;
  username: string;
  email: string;
  avatarColor: string;
  profilePicture: string;
  post: string;
  bgColor: string;
  commentsCount: number;
  imgVersion?: string;
  imgId?: string;
  feelings?: string;
  gifUrl?: string;
  privacy?: string;
  reactions?: ANIReactions;
  createdAt?: Date;
}

export interface ANIGetPostsQuery {
  _id?: ObjectId | string;
  username?: string;
  imgId?: string;
  gifUrl?: string;
}

export interface ANISavePostToCache {
  key: ObjectId | string;
  currentUserId: string;
  uId: string;
  createdPost: ANIPostDocument;
}

export interface ANIPostJobData {
  key?: string;
  value?: ANIPostDocument;
  keyOne?: string;
  keyTwo?: string;
}

export interface ANIQueryComplete {
  ok?: number;
  n?: number;
}

export interface ANIQueryDeleted {
  deletedCount?: number;
}
