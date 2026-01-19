import mongoose, { model, Model, mongo, Schema } from "mongoose";
import { ANIFollowerDocument } from "../interfaces/follower.interface";


const followerSchema: Schema = new Schema({
  followerId: {
    type: mongoose.Types.ObjectId, ref: "User", index: true
  },
  followeeId: {
    type: mongoose.Types.ObjectId, ref: "User", index: true
  },
  createdAt: {type: Date, default: Date.now()}
});

const FollowerModel: Model<ANIFollowerDocument> = model<ANIFollowerDocument>('Follower', followerSchema, 'Follower');
export {FollowerModel};
