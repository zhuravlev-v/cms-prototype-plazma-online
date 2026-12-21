import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Request, Response } from 'express';
import { Observable, tap } from 'rxjs';

interface RequestWithId extends Request {
  requestId?: string;
}

@Injectable()
export class RequestCorrelationInterceptor implements NestInterceptor {
  private readonly logger = new Logger(RequestCorrelationInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<RequestWithId>();
    const response = context.switchToHttp().getResponse<Response>();
    const requestId = request.header('x-request-id') || randomUUID();
    const startedAt = Date.now();

    request.requestId = requestId;
    response.setHeader('x-request-id', requestId);

    return next.handle().pipe(
      tap({
        next: () => this.logRequest(request, response, requestId, startedAt),
        error: () => this.logRequest(request, response, requestId, startedAt)
      })
    );
  }

  private logRequest(
    request: RequestWithId,
    response: Response,
    requestId: string,
    startedAt: number
  ): void {
    this.logger.log(
      JSON.stringify({
        event: 'http.request',
        requestId,
        method: request.method,
        path: request.originalUrl,
        statusCode: response.statusCode,
        durationMs: Date.now() - startedAt
      })
    );
  }
}
