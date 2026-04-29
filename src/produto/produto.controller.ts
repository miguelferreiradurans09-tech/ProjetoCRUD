import { Body, Controller, Delete, Get, Param, Patch, Post, Put, UploadedFile, UseInterceptors } from '@nestjs/common';
import { ProdutoService } from './produto.service';
import { FileInterceptor } from '@nestjs/platform-express/multer/interceptors/file.interceptor';
import { Produto } from './produto.interface';

@Controller('produto')
export class ProdutoController {
    constructor (private readonly service: ProdutoService){}
    @Get()
    findAll(){
        return this.service.findAll();
    }
    @Get('id')
    findId(@Param('id') id:string){
        return this.service.findId(Number(id));
    }
    @Post()
    @UseInterceptors(FileInterceptor('imagem', { dest: 'uploads' }))
    create(@UploadedFile() file, @Body() body) {
     
      const produto = {
        ...body,
      
        imagem: file?.filename,
      };
      return this.service.create(produto);
    }
  
    @Put(':id')
    @UseInterceptors(FileInterceptor('imagem', { dest: 'uploads' }))
    update(
      @Param('id') id: string,
      @UploadedFile() file,
      @Body() body: Partial<Produto>,
    ) {
      const data: Partial<Produto> = { ...body };
  
     
      if (file) data.imagem = file.filename;
  
      return this.service.update(Number(id), data);
    }
  
    @Patch(':id')
    patch(@Param('id') id: string, @Body() body) {
      return this.service.patch(Number(id), body);
    }
  
    @Delete(':id')
    delete(@Param('id') id: string) {
      return this.service.delete(Number(id));
    }
  
}
