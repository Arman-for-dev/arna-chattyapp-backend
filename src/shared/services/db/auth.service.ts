import { ANIAuthDocument } from '@auth/interfaces/auth.interface';
import { AuthModel } from '@auth/models/auth.schema';
import { Helpers } from '@global/helpers/helpers';

class AuthService {
  public async createAuthUser(data: ANIAuthDocument): Promise<void> {
    await AuthModel.create(data);
  }

  public async getUserByUsernameOrEmail(
    username: string,
    email: string
  ): Promise<ANIAuthDocument> {
    const query = {
      $or: [
        { username: Helpers.firstLetterUppercase(username) },
        { email: Helpers.lowerCase(email) }
      ]
    };
    const user: ANIAuthDocument = (await AuthModel.findOne(
      query
    ).exec()) as ANIAuthDocument;

    return user;
  }

  public async getUserByUsername(username: string): Promise<ANIAuthDocument> {
    const user: ANIAuthDocument = (await AuthModel.findOne({
      username: Helpers.firstLetterUppercase(username)
    }).exec()) as ANIAuthDocument;

    return user;
  }
}

export const authService: AuthService = new AuthService();
