import { ObjectSchema } from 'joi';
import { JoiRequestValidationError } from '@global/helpers/error-handler';
import { Request } from 'express';

type ANJoiDecorator = (
  target: any,
  key: string,
  description: PropertyDescriptor
) => void;

export function JoiValidationError(schema: ObjectSchema): ANJoiDecorator {
  return (_target: any, _key: string, descriptor: PropertyDescriptor) => {
    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: any[]) {
      const req: Request = args[0];
      const { error } = await Promise.resolve(schema.validate(req.body));
      console.log(error);
      if (error?.details) {
        throw new JoiRequestValidationError(error.details[0].message);
      }

      return originalMethod.apply(this, args);
    };

    return descriptor;
  };
}
