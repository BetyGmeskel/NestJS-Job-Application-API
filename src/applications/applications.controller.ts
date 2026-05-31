import { Controller, Get, Post, Param, Patch, Body, UseGuards, Request } from '@nestjs/common';
import { ApplicationsService } from './applications.service';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Roles(Role.USER)
  @Post('jobs/:id/apply')
  apply(@Param('id') jobId: string, @Request() req: any) {
    return this.applicationsService.apply(req.user.id, jobId);
  }

  @Roles(Role.ADMIN)
  @Get('applications')
  findAll() {
    return this.applicationsService.findAll();
  }

  @Roles(Role.ADMIN)
  @Patch('applications/:id')
  updateStatus(
    @Param('id') id: string,
    @Body() updateApplicationStatusDto: UpdateApplicationStatusDto,
  ) {
    return this.applicationsService.updateStatus(id, updateApplicationStatusDto);
  }
}
