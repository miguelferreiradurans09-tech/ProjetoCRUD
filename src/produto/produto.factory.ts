import { Produto } from "./produto.interface";

export class ProdutoFactory{
    static create(data: Partial<Produto>):Produto{
        return{
            id:Math.floor(Math.random()*10000),
            nome: data.nome || 'Produto',
            preco:Number(data.preco) || 0,
            descricao: data.descricao || '',
            imagem: data.imagem || ''
        };
    }
}