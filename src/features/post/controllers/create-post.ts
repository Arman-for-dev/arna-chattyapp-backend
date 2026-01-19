import { JoiValidationError } from '@global/decorators/joi-validation.decorator';
import { ANIPostDocument } from '@post/interfaces/post.interface';
import { postSchema } from '@post/schemas/post.schemes';
import {Request, Response} from 'express';
import { ObjectId } from 'mongoose';
import HTTP_STATUS from 'http-status-codes';


export class Create {
  @JoiValidationError(postSchema)
  public async post(req: Request, res: Response): Promise<void> {
    const {post, bgColor, privacy, gifUrl, profilePicture, feelings} = req.body;

    const postObjectId: ObjectId = new ObjectId();

    const createPost: ANIPostDocument = {
      _id: postObjectId,
      userId: req.currentUser!.userId,
      username: req.currentUser!.username,
      email: req.currentUser!.email,
      avatarColor: req.currentUser!.avatarColor,
      profilePicture,
      post,
      bgColor,
      feelings,
      privacy,
      commentsCount: 0,
      imgVersion: '',
      imgId:'',
      reactions: {
        like:0,
        love:0,
        happy:0,
        wow:0,
        sad:0,
        angry:0,
      },
      createdAt: new Date()
    } as ANIPostDocument;

    res.status(HTTP_STATUS.CREATED).json({message: 'Post created successfully!'})

  }
}
