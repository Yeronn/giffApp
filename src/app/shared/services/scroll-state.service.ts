import { Injectable, signal } from '@angular/core';

@Injectable({providedIn: 'root'})
export class ScrollStateService {

  trendingScrollState = signal(0);

  setTrendingScrollState( scrollTop: number ): void {
    this.trendingScrollState.set(scrollTop);
  }
}
