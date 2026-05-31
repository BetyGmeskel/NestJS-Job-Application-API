import { Module } from '@nestjs/common';
import { JobsService } from './jobs.service';
import { JobsController } from './jobs.controller';

@Module({
  providers: [JobsService],
  controllers: [JobsController],
  exports: [JobsService], // Exported because ApplicationsModule might need to verify job existence
})
export class JobsModule {}
