import mongoose from 'mongoose';
import Logger from 'bunyan';
import { config } from '@root/config';
import { redisConnection } from '@service/redis/redis.connection';

const log: Logger = config.createLogger('database');

export default () => {
  const connect = () => {
    mongoose
      .connect(`${config.MONGODB_URI}`)
      .then(() => {
        log.error('Successfully connected to database');
        redisConnection.connect();
      })
      .catch((err) => {
        log.error(`Error connecting to database`, err);
        return process.exit(1);
      });
  };

  connect();

  mongoose.connection.on('disconnected', connect);
};
