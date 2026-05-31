import { ApplicationsService } from './applications.service';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto';
export declare class ApplicationsController {
    private readonly applicationsService;
    constructor(applicationsService: ApplicationsService);
    apply(jobId: string, req: any): Promise<{
        id: string;
        status: string;
        jobId: string;
        userId: string;
    }>;
    findAll(): Promise<({
        user: {
            id: string;
            email: string;
            name: string;
            password: string;
            role: string;
        };
        job: {
            id: string;
            title: string;
            description: string;
            company: string;
            createdAt: Date;
        };
    } & {
        id: string;
        status: string;
        jobId: string;
        userId: string;
    })[]>;
    updateStatus(id: string, updateApplicationStatusDto: UpdateApplicationStatusDto): Promise<{
        id: string;
        status: string;
        jobId: string;
        userId: string;
    }>;
}
