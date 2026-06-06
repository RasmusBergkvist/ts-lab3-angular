import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-convert',
  imports: [FormsModule],
  templateUrl: './convert.html',
  styleUrl: './convert.scss',
})
export class Convert {

  //Val mellan längd och temperatur.
  choice: string = "";

  //Felmeddelande
  errorMessage: string | null = null;

  //Variabler
  meter: number | null = null;
  feet: number | null = null;
  celsius: number | null = null;
  fahrenheit: number | null = null;


  convertLength(unit: string): void {
    //Rensar tidigare felmeddelande
    this.errorMessage = null;

    if (unit === "m") {
      //Kontrollera om fätet är ifylld.
      if (this.meter == null) {
        return;
      }

      //Kontrollera att inga negativa tal fylls i
      if (this.meter < 0) {
        this.meter = 0;
        this.feet = null;
        this.errorMessage = "Talet måste vara större än 0";
        return;
      }

      this.feet = Number((this.meter * 3.2808).toFixed(2));//Två decimaler

    } else if (unit === "f") {
      if (this.feet == null) {
        return;
      }
      if (this.feet < 0) {
        this.feet = 0;
        this.meter = null;
        this.errorMessage = "Talet måste vara större än 0";
        return;
      }

      this.meter = Number((this.feet * 0.3048).toFixed(2));
    }
  }

  convertTemp(unit: string) {
 //Rensar tidigare felmeddelande
    this.errorMessage = null;

    if (unit === "c") {
      if (this.celsius == null) {
        return;
      }

      if (this.celsius < -273.15) {
        this.celsius = -273.15;
        this.fahrenheit = null;
        this.errorMessage = "Kan inte vara lägre än den absoluta nollpunkten (-273,15 °C)";
        return;
      }
      this.fahrenheit = Number(((this.celsius * 9 / 5) + 32).toFixed(2));//Två decimaler
    }
    else if (unit === "fahr") {
      if (this.fahrenheit == null) {
        return;
      }

      if(this.fahrenheit < -459.67) {
        this.fahrenheit = -459.67;
        this.celsius = null;
        this.errorMessage = "Kan inte vara lägre än den absoluta nollpunkten (-459,67 °F)";
        return;
      }

      this.celsius = Number(((this.fahrenheit - 32) * 5 / 9).toFixed(2));
    }
  }

  //Rensar tidigare värden vid byte av enhet via radio-knappar.
  resetInput(): void {
    //Rensar tidigare värden
    this.meter = null;
    this.feet = null;
    this.celsius = null;
    this.fahrenheit = null;

    //Rensar tidigare felmeddelanden
    this.errorMessage = null;
  }

}
