import { PrismaService } from '../prisma/prisma.service';
import { CreateJobDto } from './dto/create-job.dto';
import { Prisma } from '@prisma/client';
export declare class JobsService {
    private prisma;
    constructor(prisma: PrismaService);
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
    update(id: string, updateData: Prisma.JobUpdateInput): Promise<{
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
