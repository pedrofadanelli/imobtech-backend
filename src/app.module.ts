import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
  import { DashboardModule } from './imobiliaria/dashboard.module';


@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [DashboardModule],
})
export class AppModule {}
