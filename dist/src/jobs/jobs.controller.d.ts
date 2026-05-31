import { JobsService } from './jobs.service';
import { CreateJobDto } from './dto/create-job.dto';
export declare class JobsController {
    private readonly jobsService;
    constructor(jobsService: JobsService);
    create(createJobDto: CreateJobDto): Promise<{
        id: string;
        title: string;
        description: string;
        company: string;
        createdAt: Date;
    }>;
    findAll(): Promise<{
        id: string;
        title: string;
        description: string;
        company: string;
        createdAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        title: string;
        description: string;
        company: string;
        createdAt: Date;
    }>;
    update(id: string, updateData: Partial<CreateJobDto>): Promise<{
        id: string;
        title: string;
        description: string;
        company: string;
        createdAt: Date;
    }>;
    remove(id: string): Promise<{
        id: string;
        title: string;
        description: string;
        company: string;
        createdAt: Date;
    }>;
}
