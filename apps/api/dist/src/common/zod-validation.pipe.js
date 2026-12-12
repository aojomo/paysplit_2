import { BadRequestException } from '@nestjs/common';
export class ZodValidationPipe {
    schema;
    constructor(schema) {
        this.schema = schema;
    }
    transform(value, _metadata) {
        const result = this.schema.safeParse(value);
        if (!result.success)
            throw new BadRequestException({
                message: 'Request validation failed',
                issues: result.error.issues.map(({ path, message }) => ({
                    path: path.join('.'),
                    message,
                })),
            });
        return result.data;
    }
}
//# sourceMappingURL=zod-validation.pipe.js.map