import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { MoviesService } from './movies.service';
import * as movieInterface from './movie.interface';

@Controller('movies')
export class MoviesController {
  constructor(private moviesService: MoviesService) {}

  @Get()
  getAllMovies(
    @Query('status') status?: movieInterface.MovieStatus,
    @Query('genre') genre?: movieInterface.MovieGenre,
  ): movieInterface.Movie[] {
    if (status) {
      return this.moviesService.getMoviesByStatus(status);
    }
    if (genre) {
      return this.moviesService.getMoviesByGenre(genre);
    }
    return this.moviesService.getAllMovies();
  }

  @Get('stats')
  getStats() {
    return this.moviesService.getStats();
  }

  @Get(':id')
  getMovieById(@Param('id') id: string): movieInterface.Movie | undefined {
    return this.moviesService.getMovieById(id);
  }

  @Post()
  createMovie(
    @Body() movieData: Omit<movieInterface.Movie, 'id' | 'dateAdded'>,
  ): movieInterface.Movie {
    return this.moviesService.createMovie(movieData);
  }

  @Put(':id')
  updateMovie(
    @Param('id') id: string,
    @Body() updates: Partial<movieInterface.Movie>,
  ): movieInterface.Movie | undefined {
    return this.moviesService.updateMovie(id, updates);
  }

  @Delete(':id')
  deleteMovie(@Param('id') id: string): { success: boolean } {
    const success = this.moviesService.deleteMovie(id);
    return { success };
  }
}
