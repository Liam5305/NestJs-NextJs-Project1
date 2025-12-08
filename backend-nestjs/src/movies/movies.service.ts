import { Injectable } from '@nestjs/common';
import { Movie, MovieStatus, MovieGenre } from './movie.interface';

@Injectable()
export class MoviesService {
  private movies: Movie[] = [];

  getAllMovies(): Movie[] {
    return this.movies;
  }

  getMovieById(id: string): Movie | undefined {
    return this.movies.find((movie) => movie.id === id);
  }

  getMoviesByStatus(status: MovieStatus): Movie[] {
    return this.movies.filter((movie) => movie.status === status);
  }

  getMoviesByGenre(genre: MovieGenre): Movie[] {
    return this.movies.filter((movie) => movie.genre === genre);
  }

  createMovie(movieData: Omit<Movie, 'id' | 'dateAdded'>): Movie {
    const movie: Movie = {
      ...movieData,
      id: Date.now().toString(),
      dateAdded: new Date().toISOString(),
    };
    this.movies.push(movie);
    return movie;
  }

  updateMovie(id: string, updates: Partial<Movie>): Movie | undefined {
    const movie = this.getMovieById(id);
    if (movie) {
      Object.assign(movie, updates);

      // Auto-set completion date if status changed to completed
      if (updates.status === MovieStatus.COMPLETED && !movie.dateCompleted) {
        movie.dateCompleted = new Date().toISOString();
      }
    }
    return movie;
  }

  deleteMovie(id: string): boolean {
    const initialLength = this.movies.length;
    this.movies = this.movies.filter((movie) => movie.id !== id);
    return this.movies.length < initialLength;
  }

  getStats() {
    return {
      total: this.movies.length,
      completed: this.movies.filter((g) => g.status === MovieStatus.COMPLETED)
        .length,
      currentlyPlaying: this.movies.filter(
        (g) => g.status === MovieStatus.CURRENTLY_WATCHING,
      ).length,
      wantToPlay: this.movies.filter(
        (g) => g.status === MovieStatus.WANT_TO_WATCH,
      ).length,
      totalHoursPlayed: this.movies.reduce(
        (sum, g) => sum + (g.durationMinutes || 0),
        0,
      ),
    };
  }
}
