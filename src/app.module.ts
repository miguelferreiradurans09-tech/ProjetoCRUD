import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProdutoModule } from './produto/produto.module';
import { CarrinhoService } from './carrinho/carrinho.service';
import { CarrinhoController } from './carrinho/carrinho.controller';
import { CarrinhoModule } from './carrinho/carrinho.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { publicDecrypt } from 'crypto';
import {join} from 'path';

@Module({
  imports: [ProdutoModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname,'..','public')
    }) CarrinhoModule],
  controllers: [AppController, CarrinhoController],
  providers: [AppService, CarrinhoService],
})
export class AppModule {}
