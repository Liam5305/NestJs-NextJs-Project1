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
import { GamesService } from './games.service';
import * as gameInterface from './game.interface';

@Controller('games')
export class GamesController {
  constructor(private gamesService: GamesService) {}

  @Get()
  getAllGames(
    @Query('status') status?: gameInterface.GameStatus,
    @Query('genre') genre?: gameInterface.GameGenre,
  ): gameInterface.Game[] {
    if (status) {
      return this.gamesService.getGamesByStatus(status);
    }
    if (genre) {
      return this.gamesService.getGameByGenre(genre);
    }
    return this.gamesService.getAllGames();
  }

  @Get('stats')
  getStats() {
    return this.gamesService.getStats();
  }

  @Get(':id')
  getGameById(@Param('id') id: string): gameInterface.Game | undefined {
    return this.gamesService.getGameById(id);
  }

  @Post()
  createGame(
    @Body() gameData: Omit<gameInterface.Game, 'id' | 'dateAdded'>,
  ): gameInterface.Game {
    return this.gamesService.createGame(gameData);
  }

  @Put(':id')
  updateGame(
    @Param('id') id: string,
    @Body() updates: Partial<gameInterface.Game>,
  ): gameInterface.Game | undefined {
    return this.gamesService.updateGame(id, updates);
  }

  @Delete(':id')
  deleteGame(@Param('id') id: string): { success: boolean } {
    const success = this.gamesService.deleteGame(id);
    return { success };
  }
}
