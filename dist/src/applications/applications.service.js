"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const enums_1 = require("../common/enums");
let ApplicationsService = class ApplicationsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async apply(userId, jobId) {
        const job = await this.prisma.job.findUnique({ where: { id: jobId } });
        if (!job) {
            throw new common_1.NotFoundException(`Job with ID ${jobId} not found`);
        }
        const existingApplication = await this.prisma.application.findFirst({
            where: { userId, jobId },
        });
        if (existingApplication) {
            throw new common_1.BadRequestException('You have already applied for this job');
        }
        return this.prisma.application.create({
            data: {
                userId,
                jobId,
                status: enums_1.ApplicationStatus.pending,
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
    async updateStatus(id, updateApplicationStatusDto) {
        const application = await this.prisma.application.findUnique({ where: { id } });
        if (!application) {
            throw new common_1.NotFoundException(`Application with ID ${id} not found`);
        }
        if (updateApplicationStatusDto.status === enums_1.ApplicationStatus.pending) {
            throw new common_1.BadRequestException('Status cannot be set to pending through update');
        }
        return this.prisma.application.update({
            where: { id },
            data: {
                status: updateApplicationStatusDto.status,
            },
        });
    }
};
exports.ApplicationsService = ApplicationsService;
exports.ApplicationsService = ApplicationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ApplicationsService);
//# sourceMappingURL=applications.service.js.map