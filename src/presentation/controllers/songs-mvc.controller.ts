import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Render,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import {
  SongFormInput,
  SongManagementService,
} from '../../business-logic/services/song-management.service';

@Controller('songs')
export class SongsMvcController {
  constructor(private readonly songManagementService: SongManagementService) {}

  @Get()
  @Render('songs/index')
  async index() {
    const songs = await this.songManagementService.listSongs();
    return { songs };
  }

  @Get('new')
  @Render('songs/new')
  newForm() {
    return {};
  }

  @Post()
  async create(
    @Body() body: Record<string, string>,
    @Res() res: Response,
  ): Promise<void> {
    const input = this.mapFormBody(body);
    await this.songManagementService.createSong(input);
    res.redirect('/songs');
  }

  @Get(':id/edit')
  @Render('songs/edit')
  async editForm(@Param('id', ParseIntPipe) id: number) {
    const song = await this.songManagementService.getSongById(id);
    return { song };
  }

  @Post(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: Record<string, string>,
    @Res() res: Response,
  ): Promise<void> {
    const input = this.mapFormBody(body);
    await this.songManagementService.updateSong(id, input);
    res.redirect('/songs');
  }

  @Post(':id/delete')
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Res() res: Response,
  ): Promise<void> {
    await this.songManagementService.deleteSong(id);
    res.redirect('/songs');
  }

  private mapFormBody(body: Record<string, string>): SongFormInput {
    return {
      title: body.title ?? '',
      artistName: body.artistName ?? '',
      genre: body.genre ?? '',
      duration: Number.parseInt(body.duration ?? '0', 10),
    };
  }
}
