import { authMiddleware } from "@global/helpers/auth-middleware";
import express, { Router } from "express";
import { Add } from "../controllers/followerUser";

class FollowerRoutes {
  private router: Router;


  constructor(){
    this.router = express.Router();
  }

  public routes(): Router {
    this.router.put('/user/follow/:followerId', authMiddleware.checkAuthentication, Add.prototype.follower);

    return this.router;
  }
}

export const followerRoutes: FollowerRoutes = new FollowerRoutes;
