import { Injectable } from '@nestjs/common';
import { Produto } from './produto.interface';
import { ProdutoFactory } from './produto.factory';

@Injectable()
export class ProdutoService {
    private produtos: Produto[] = [];

    findAll():Produto[]{
        return this.produtos;
    }
    findId(id:number):produt | undefined{
        return this.produtos.find((p)=> p.id===id);
    }
    create(data: Partial<Produto>):Produto{
        const Produto =  ProdutoFactory.create(data);
        this.produtos.push(produto);
        return produto;
    }
    update(id:number,data:Partial<Produto>):Produto{
        const index = this.produtos.findIndex((p)=> p.id === id)
        if(index === -1) throw new Error('Produto não Econtrado')
        this.produtos[index] ={
    
            ... this.produtos[index],
            ... this.produtos[index],
            ...data,
            id: this.produtos[index].id,
        };
        return this.produtos[index];
    }
    patch(id:number,data: Partial<Produto>):Produto{
        const produto = this.findId(id);
        if(!produto) throw new Error ('Produto não encontrado');
        Object.assign(produto,data);
        return produto;
    }
    delete(id:number){
        const produto = this.findId(id);
        if(!produto) throw new Error ('Produto não encontrado');
        this.produtos = this.produtos.filter((p)=> p.id !== id);
        return {
            messsage:'Produto Removido'
        };
    }
}
