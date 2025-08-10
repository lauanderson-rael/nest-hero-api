import { Type } from "class-transformer";
import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class HeroDto {
   @IsOptional()
   @IsNumber()
   @Type(() => Number)
   id?: number;

   @IsNotEmpty()
   civilName: string;
   heroName: string;
   
   @IsString()
   description: string;

   @IsNumber()
   @Type(() => Number)
   age: number;

   @IsOptional()
   team?: string;

   @IsString()
   imageUrl: string
}
