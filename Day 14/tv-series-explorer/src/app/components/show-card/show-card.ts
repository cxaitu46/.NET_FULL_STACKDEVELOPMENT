import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';
import { Show } from '../../models/show';

@Component({
  imports: [
    CommonModule,
    GenreFormatPipe,
    RatingStatusPipe,
    RouterLink,
    RuntimeFormatPipe,
    ShowStatusPipe,
    ShortDescriptionPipe,
  ],
  selector: 'app-show-card',
  styleUrl: './show-card.css',
  templateUrl: './show-card.html',
})
export class ShowCard {
  @Input({ required: true }) show!: Show;
  readonly fallbackImage = 'https://placehold.co/600x400?text=No+Image';
}
