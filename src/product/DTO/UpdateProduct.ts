import { IsNotEmpty, IsNumber, IsString, Length, Min } from 'class-validator';

export class UpdateproductDto {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNotEmpty()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @Length(3, 10)
  title?: string;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNotEmpty()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  @Length(10, 50)
  dis?: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  price?: number;
}
