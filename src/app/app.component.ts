import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbar, MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { NationDialogComponent } from './nation-dialog/nation-dialog.component';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MyDialogComponent } from './my-dialog/my-dialog.component';
import { MatRadioModule } from '@angular/material/radio';
import { MatTable, MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, 
    FormsModule,
    MatToolbar, 
    MatToolbarModule, 
    MatButtonModule, 
    MatIconModule,
    MatCardModule,
    CommonModule,
    MatRadioModule,
    MatTableModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})


export class AppComponent {
  title = 'Assignment4-Camila';
  countries: any;
  radio = true;
  selectedContinent: string = 'all'; // Initialize to 'all'
  filteredCountries: any[] = [];

  constructor(http: HttpClient, dialog: MatDialog) {
    const URL = "https://ejd.songho.ca/syst24444/world/";
    
    http.get(URL).subscribe({
      next: (json: any) => {
        this.countries = json.Countries;
        this.filterCountries(); // Initialize the filtered list
      },
      complete: () => {
        console.log("completed");
      },
      error: e => {
        console.log(e.message);
      }
    });
  }

  filterCountries() {
    if (this.selectedContinent === 'all') {
      this.filteredCountries = this.countries;
    } else {
      this.filteredCountries = this.countries.filter((country: any) => country.Continent === this.selectedContinent);
    }
  }
// 

  //get image function
  getFlagImage(code: string): string {
    return `https://ejd.songho.ca/flags/${code.toLowerCase()}.jpg`;
  }
  //
//
    readonly dialog = inject(MatDialog);
    openDialog(nation: any): void {
      let config = new MatDialogConfig();
      config.data = nation; // attach the nation object
      this.dialog.open(NationDialogComponent, config);
    }

  // Dialog stuff

  openInfo() {
    this.dialog.open(MyDialogComponent);
  }



}//final

export interface Country {
  Code: String;
  Name: String;
  Continent: String;
  Region: String;
  SurfaceArea: Number;
  Population: Number;
  Capital: Number;
  Code2: String;
}


