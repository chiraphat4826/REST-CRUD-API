import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import { EquipmentStatus, EquipmentType } from './equipments.data.js';
import { EquipmentsService } from './equipments.service.js';

const MAX_LIMIT = 50;
const VALID_TYPES: EquipmentType[] = ['camera', 'laptop', 'sensor', 'projector'];
const VALID_STATUSES: EquipmentStatus[] = ['available', 'borrowed', 'repair'];

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  private validateEquipmentPayload(
    payload: {
      name?: unknown;
      type?: unknown;
      status?: unknown;
      pricePerDay?: unknown;
      year?: unknown;
    },
    isCreate: boolean,
  ) {
    if (isCreate || payload.name !== undefined) {
      if (
        typeof payload.name !== 'string' ||
        payload.name.trim().length < 1 ||
        payload.name.trim().length > 120
      ) {
        throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
      }
    }

    if (isCreate || payload.type !== undefined) {
      if (
        typeof payload.type !== 'string' ||
        !VALID_TYPES.includes(payload.type as EquipmentType)
      ) {
        throw new BadRequestException(
          'type ต้องเป็น camera, laptop, sensor หรือ projector เท่านั้น',
        );
      }
    }

    if (isCreate || payload.status !== undefined) {
      if (
        typeof payload.status !== 'string' ||
        !VALID_STATUSES.includes(payload.status as EquipmentStatus)
      ) {
        throw new BadRequestException(
          'status ต้องเป็น available, borrowed หรือ repair เท่านั้น',
        );
      }
    }

    if (isCreate || payload.pricePerDay !== undefined) {
      if (
        typeof payload.pricePerDay !== 'number' ||
        !Number.isInteger(payload.pricePerDay) ||
        payload.pricePerDay < 0 ||
        payload.pricePerDay > 5000
      ) {
        throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000');
      }
    }

    if (isCreate || payload.year !== undefined) {
      if (
        typeof payload.year !== 'number' ||
        !Number.isInteger(payload.year) ||
        payload.year < 2550 ||
        payload.year > 2569
      ) {
        throw new BadRequestException('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569');
      }
    }
  }

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (type !== undefined && !VALID_TYPES.includes(type as EquipmentType)) {
      throw new BadRequestException(
        'type ต้องเป็น camera, laptop, sensor หรือ projector เท่านั้น',
      );
    }

    if (status !== undefined && !VALID_STATUSES.includes(status as EquipmentStatus)) {
      throw new BadRequestException(
        'status ต้องเป็น available, borrowed หรือ repair เท่านั้น',
      );
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }

    if (
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > MAX_LIMIT
    ) {
      throw new BadRequestException(
        `limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`,
      );
    }

    return this.equipmentsService.findAll(
      type as EquipmentType | undefined,
      status as EquipmentStatus | undefined,
      pageNumber,
      limitNumber,
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.equipmentsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateEquipmentDto) {
    this.validateEquipmentPayload(dto, true);
    return this.equipmentsService.create({
      name: dto.name.trim(),
      type: dto.type,
      status: dto.status,
      pricePerDay: dto.pricePerDay,
      year: dto.year,
    });
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEquipmentDto,
  ) {
    this.validateEquipmentPayload(dto, false);
    const changes: Partial<UpdateEquipmentDto> = { ...dto };
    if (typeof changes.name === 'string') {
      changes.name = changes.name.trim();
    }
    return this.equipmentsService.update(id, changes);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}