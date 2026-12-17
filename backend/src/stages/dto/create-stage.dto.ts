import { IsString, MaxLength, MinLength } from 'class-validator';
export class CreateStageDto {
  @IsString() @MinLength(1) @MaxLength(150) titre: string;
  @IsString() @MinLength(1) @MaxLength(100) entreprise: string;
  @IsString() @MinLength(1) @MaxLength(100) ville: string;
  @IsString() @MinLength(1) @MaxLength(100) domaine: string;
  @IsString() @MinLength(1) @MaxLength(50) duree: string;
  @IsString() @MinLength(1) description: string;
}