import mongoose, { Document } from 'mongoose';
import { ObjectId } from 'mongodb';

export interface ANIUserDocument extends Document {
  _id: string | ObjectId;
  authId: string | ObjectId;
  username?: string;
  email?: string;
  password?: string;
  avatarColor?: string;
  uId?: string;
  postsCount: number;
  work: string;
  school: string;
  quote: string;
  location: string;
  blocked: mongoose.Types.ObjectId[];
  blockedBy: mongoose.Types.ObjectId[];
  followersCount: number;
  followingCount: number;
  notifications: ANINotificationSettings;
  social: ANISocialLinks;
  bgImageVersion: string;
  bgImageId: string;
  profilePicture: string;
  createdAt?: Date;
}

export interface ANIResetPasswordParams {
  username: string;
  email: string;
  ipaddress: string;
  date: string;
}

export interface ANINotificationSettings {
  messages: boolean;
  reactions: boolean;
  comments: boolean;
  follows: boolean;
}

export interface ANIBasicInfo {
  quote: string;
  work: string;
  school: string;
  location: string;
}

export interface ANISocialLinks {
  facebook: string;
  instagram: string;
  twitter: string;
  youtube: string;
}

export interface ANISearchUser {
  _id: string;
  profilePicture: string;
  username: string;
  email: string;
  avatarColor: string;
}

export interface ANISocketData {
  blockedUser: string;
  blockedBy: string;
}

export interface ANILogin {
  userId: string;
}

export interface ANIUserJobInfo {
  key?: string;
  value?: string | ANISocialLinks;
}

export interface ANIUserJob {
  keyOne?: string;
  keyTwo?: string;
  key?: string;
  value?: string | ANINotificationSettings | ANIUserDocument;
}

export interface ANIEmailJob {
  receiverEmail: string;
  template: string;
  subject: string;
}

export interface ANIAllUsers {
  users: ANIUserDocument[];
  totalUsers: number;
}
