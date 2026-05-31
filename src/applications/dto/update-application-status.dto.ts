import { IsEnum, IsNotEmpty } from 'class-validator';
import { ApplicationStatus } from '../../common/enums';

export class UpdateApplicationStatusDto {
  @IsNotEmpty()
  @IsEnum(ApplicationStatus)
  status: ApplicationStatus;
}
