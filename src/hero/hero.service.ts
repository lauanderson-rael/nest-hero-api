import { Injectable, NotFoundException } from '@nestjs/common';
import { HeroDto } from './dto/hero.dto';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class HeroService {
   constructor( private prisma: PrismaService) {}

   async create(data: HeroDto) {
      const hero = await this.prisma.hero.create({
         data
      })
      return hero
   }

   async update(id: number, data: HeroDto){
      const heroExists =  await this.prisma.hero.findUnique({where: {id: Number(id)}})

      if (!heroExists) {
         throw new NotFoundException('Hero not found')
      }

      return {
         message: 'Hero updated successfully',
         data: await this.prisma.hero.update({
            where: { id: Number(id) },
            data: data
         })
      }
   }

   async findAll(){
      return await this.prisma.hero.findMany();
   }

   async findById(id: number){
      const hero = await this.prisma.hero.findUnique({
         where: { id: Number(id) }
      })

      if (!hero) {
         throw new NotFoundException('Hero not found')
      }

      return hero
   }

   async deleteById(id: number){
      const heroExists =  await this.prisma.hero.findUnique({where: {id: Number(id)}})

      if (!heroExists) {
         throw new NotFoundException('Hero not found')
      }

      return {
         message: 'Hero deleted successfully',
         data: await this.prisma.hero.delete({
            where: { id: Number(id) }
         })
      }
   }
}
