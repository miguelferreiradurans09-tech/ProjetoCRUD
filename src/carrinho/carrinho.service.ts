import { Injectable } from '@nestjs/common';
import { Produto } from '../produto/produto.interface';

@Injectable()
export class CarrinhoService {
  private carrinho: Produto[] = [];

  getCarrinho(): Produto[] {
    return this.carrinho;
  }

  add(produto: Produto): Produto[] {
    this.carrinho.push(produto);
    return this.carrinho;
  }

  limpar() {
    this.carrinho = [];
    return { message: 'Carrinho limpo' };
  }
}