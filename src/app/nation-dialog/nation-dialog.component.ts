import { Component, Inject} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogClose, MatDialogContent } from '@angular/material/dialog';
import { HttpClient } from '@angular/common/http';
import { MatHeaderCell, MatHeaderRow, MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';




@Component({
  selector: 'app-nation-dialog',
  standalone: true,
  imports: [MatDialogActions, MatDialogContent, MatDialogClose, MatTableModule, MatHeaderRow, FormsModule],
  templateUrl: './nation-dialog.component.html',
  styleUrl: './nation-dialog.component.css'
})
export class NationDialogComponent {
  nation: any;
  cities: any[] = [];
  displayedColumns: string[] = ['name', 'population', 'district'];

  constructor(@Inject(MAT_DIALOG_DATA) data: any, http: HttpClient) {
    this.nation = data; // receive the nation object
  }

  //  return the image to app component
  getMapImage(code: string): string {
    return `https://ejd.songho.ca/maps/${code.toLowerCase()}.gif`;
  }
}// final

//failed attempt lol
// export interface City {
//   ID: Number;
//   Name: String;
//   CountryCode: String;
//   District: String;
//   Population: Number;
// }
