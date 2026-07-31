import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common'; 
import { AuthService } from './auth.service'; 
import { RegisterDto } from './dto/register.dto'; 
import { AuthGuard } from '@nestjs/passport'; 

@Controller('auth') 
export class AuthController { 
constructor(private authService: AuthService) {} 
@Post('register') 
async register(@Body() registerDto: RegisterDto) { 
return this.authService.register(registerDto); 
} 
@Post('login') 
async login(@Body() loginDto: any) { 
    return this.authService.login(loginDto); 
  } 
  
  @UseGuards(AuthGuard('jwt')) 
  @Get('profile') 
  async getProfile(@Request() req) { 
    // req.user berasal dari JwtStrategy.validate() 
    return this.authService.getProfile(req.user.id); 
  } 
}