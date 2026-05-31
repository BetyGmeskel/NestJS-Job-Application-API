import { PrismaService } from '../prisma/prisma.service';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto';
export declare class ApplicationsService {
    private prisma;
    constructor(prisma: PrismaService);
    apply(userId: string, jobId: string): Promise<{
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
