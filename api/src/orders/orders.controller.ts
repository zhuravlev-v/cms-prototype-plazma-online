import { Controller, Get, Param, Req, Res, UseGuards } from '@nestjs/common';
import {
  ApiCookieAuth,
  ApiConflictResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiProduces,
  ApiTags,
  ApiUnauthorizedResponse
} from '@nestjs/swagger';
import type { Response } from 'express';
import { SessionGuard } from '../auth/presentation/guards/session.guard.js';
import type { AuthenticatedRequest } from '../auth/presentation/http.types.js';
import { OrdersService } from './application/orders.service.js';
import {
  OrderIdParamsDto,
  OrderResponseDto,
  OrdersListResponseDto
} from './presentation/dto/orders.dto.js';

@ApiTags('orders')
@ApiCookieAuth('session')
@ApiUnauthorizedResponse({ description: 'Authentication is required' })
@UseGuards(SessionGuard)
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  @ApiOperation({ summary: 'Get orders for the current user' })
  @ApiOkResponse({ type: OrdersListResponseDto })
  findAll(
    @Req() request: AuthenticatedRequest
  ): Promise<OrdersListResponseDto> {
    return this.ordersService.findForUser(request.user.id);
  }

  @Get(':id/invoice')
  @ApiOperation({ summary: 'Download an order invoice' })
  @ApiParam({ name: 'id', type: Number, example: 853933 })
  @ApiProduces('application/pdf')
  @ApiOkResponse({
    description: 'PDF invoice',
    content: {
      'application/pdf': { schema: { type: 'string', format: 'binary' } }
    }
  })
  @ApiNotFoundResponse({ description: 'Order not found' })
  @ApiConflictResponse({ description: 'Invoice is not available' })
  async getInvoice(
    @Param() params: OrderIdParamsDto,
    @Req() request: AuthenticatedRequest,
    @Res({ passthrough: true }) response: Response
  ): Promise<Buffer> {
    const invoice = await this.ordersService.getInvoiceForUser(
      request.user.id,
      params.id
    );
    response.setHeader('Content-Type', 'application/pdf');
    response.setHeader(
      'Content-Disposition',
      `attachment; filename="${invoice.filename}"`
    );
    response.setHeader('Content-Length', invoice.content.length);
    return invoice.content;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an order by id' })
  @ApiParam({ name: 'id', type: Number, example: 853933 })
  @ApiOkResponse({ type: OrderResponseDto })
  @ApiNotFoundResponse({ description: 'Order not found' })
  findOne(
    @Param() params: OrderIdParamsDto,
    @Req() request: AuthenticatedRequest
  ): Promise<OrderResponseDto> {
    return this.ordersService.findOneForUser(request.user.id, params.id);
  }
}
