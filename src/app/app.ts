import { Component, computed, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
protected readonly contador = signal<number>(0);
  protected readonly doble = computed<number>(() => this.contador() * 2);
protected incrementar(): void {
    this.contador.update(valor => valor + 1);
  }

  protected decrementar(): void {
    this.contador.set(this.contador() - 1);
  }
  constructor() {
    effect(() => {
      console.log('[effect] contador cambió a:', this.contador());
    });
  }
}
