import { Module } from '@nestjs/common';
import { WorklogsController } from './worklogs.controller';
@Module({ controllers: [WorklogsController] }) export class WorklogsModule {}
