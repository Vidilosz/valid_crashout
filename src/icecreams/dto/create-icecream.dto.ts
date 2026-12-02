import { IsDecimal, IsInt, IsNumber, IsString, Min, MinLength } from "class-validator";

export class CreateIcecreamDto {
    @IsString()
    @MinLength(2)
    name:string;

    @IsNumber()
    price:number;

    @IsString()
    flavor:string;


    @IsInt()
    @Min(2000,{message:"raaaaaaaaaaaaaaaaaaaaah"})
    releaseYear:number;
}
