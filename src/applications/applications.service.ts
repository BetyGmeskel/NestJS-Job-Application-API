import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ApplicationStatus } from '../common/enums';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto';

@Injectable()
export class ApplicationsService {
  constructor(private prisma: PrismaService) {}

  async apply(userId: string, jobId: string) {
    const job = await this.prisma.job.findUnique({ where: { id: jobId } });
    if (!job) {
      throw new NotFoundException(`Job with ID ${jobId} not found`);
    }

    const existingApplication = await this.prisma.application.findFirst({
      where: { userId, jobId },
    });
    if (existingApplication) {
      throw new BadRequestException('You have already applied for this job');
    }

    return this.prisma.application.create({
      data: {
        userId,
        jobId,
        status: ApplicationStatus.pending,
      },
    });
  }

  async findAll() {
    return this.prisma.application.findMany({
      include: {
        user: true,
        job: true,
      },
    });
  }

  async updateStatus(id: string, updateApplicationStatusDto: UpdateApplicationStatusDto) {
    const application = await this.prisma.application.findUnique({ where: { id } });
    if (!application) {
      throw new NotFoundException(`Application with ID ${id} not found`);
    }

    if (updateApplicationStatusDto.status === ApplicationStatus.pending) {
      throw new BadRequestException('Status cannot be set to pending through update');
    }

    return this.prisma.application.update({
      where: { id },
      data: {
        status: updateApplicationStatusDto.status,
      },
    });
  }
}
