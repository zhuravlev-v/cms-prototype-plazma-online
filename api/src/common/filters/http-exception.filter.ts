import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus
} from '@nestjs/common';
import type { Request, Response } from 'express';

interface RequestWithId extends Request {
  requestId?: string;
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    const request = host.switchToHttp().getRequest<RequestWithId>();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    const exceptionResponse =
      exception instanceof HttpException ? exception.getResponse() : undefined;

    response.status(status).json({
      statusCode: status,
      error: this.getError(exceptionResponse, status),
      message: this.getMessage(exceptionResponse, status),
      path: request.url,
      requestId: request.requestId,
      timestamp: new Date().toISOString()
    });
  }

  private getMessage(
    exceptionResponse: string | object | undefined,
    status: number
  ): string | string[] {
    if (
      typeof exceptionResponse === 'object' &&
      exceptionResponse !== null &&
      'message' in exceptionResponse
    ) {
      return (exceptionResponse as { message: string | string[] }).message;
    }
    return typeof exceptionResponse === 'string'
      ? exceptionResponse
      : (HttpStatus[status] ?? 'Internal server error');
  }

  private getError(
    exceptionResponse: string | object | undefined,
    status: number
  ): string {
    if (
      typeof exceptionResponse === 'object' &&
      exceptionResponse !== null &&
      'error' in exceptionResponse
    ) {
      return String((exceptionResponse as { error: string }).error);
    }
    return HttpStatus[status] ?? 'Internal Server Error';
  }
}
