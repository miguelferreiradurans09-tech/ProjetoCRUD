import { Controller, Get, Post, Delete, Body } from '@nestjs/common';
import { CarrinhoService } from './carrinho.service';
import * as produtoInterface from '../produto/produto.interface';

@Controller('carrinho')
export class CarrinhoController {
  constructor(private readonly service: CarrinhoService) {}

  @Get()
  getCart() {
    return this.service.getCarrinho();
  }

  @Post()
  add(@Body() produto: produtoInterface.Produto) {
    return this.service.add(produto);
  }

  @Delete()
  limpar() {
    return this.service.limpar();
  }
}
