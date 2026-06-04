import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-convert',
  imports: [FormsModule],
  templateUrl: './convert.html',
  styleUrl: './convert.scss',
})
export class Convert {
  //Variabler
  meter: number | null = null;
  feet: number | null = null;


  convertLength(unit: string): void {
    if (unit === "m") {
      if (this.meter !== null && this.meter >= 0) {
        this.feet = Number((this.meter * 3.2808).toFixed(2));//Två decimaler
      } else {
        this.feet = null;
      }
    } else if (unit === "f") {
      if (this.feet !== null && this.feet >= 0) {
        this.meter = Number((this.feet * 0.3048).toFixed(2));
      } else {
        this.meter = null;
      }

    }
  }
}
