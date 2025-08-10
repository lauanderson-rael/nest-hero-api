import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { HeroDto } from './dto/hero.dto';
import { HeroService } from './hero.service';

@Controller('hero')
export class HeroController {
   constructor(private readonly heroService: HeroService) {}

   @Post()
   async create(@Body() data: HeroDto){
      return this.heroService.create(data)
   }

   @Put(':id')
   async update (@Param('id') id: number, @Body() data: HeroDto){
      return this.heroService.update(id, data)
   }

   @Get()
   async findAll(){
      return this.heroService.findAll()
   }

   @Get(':id')
   async findById(@Param('id') id: number){
      return this.heroService.findById(id)
   }

   @Delete(':id')
   async deleteById(@Param('id') id: number){
      return this.heroService.deleteById(id)
   }


}



/*
Lista de decorators comuns no NestJS para parâmetros em controllers
@Param()
Diz para o Nest: “pegue um parâmetro da URL e entregue aqui”.
Exemplo: em GET /users/:id, @Param('id') pega o valor id da URL.

@Body()
Diz para o Nest: “pegue o corpo da requisição HTTP (JSON, etc) e entregue aqui”.
Usado em POST, PUT, PATCH para receber dados enviados pelo cliente.

@Query()
Diz para o Nest: “pegue um parâmetro da query string da URL e entregue aqui”.
Exemplo: em /users?name=ana, @Query('name') pega o valor ana.

@Headers()
Diz para o Nest: “pegue um header HTTP da requisição e entregue aqui”.
Exemplo: para pegar um token no header Authorization.

@Req()
Dá acesso ao objeto completo da requisição HTTP (request).
Diz para o Nest: “me entregue a requisição inteira”.
Útil para casos especiais, quando precisa acessar mais do que só parâmetros.

@Res()
Dá acesso ao objeto resposta HTTP (response).
Diz para o Nest: “me entregue a resposta para eu controlar manualmente”.
Útil para enviar respostas customizadas, streams, arquivos, etc.

@Session()
Diz para o Nest: “pegue a sessão do usuário (se estiver usando sessões)”.
Para sistemas que usam sessão para guardar dados entre requisições.

@Cookies()
Diz para o Nest: “pegue os cookies enviados na requisição”.
*/
