import { Component } from '@angular/core';
import { IFordon } from '../Fordon';

@Component({
  selector: 'app-vehicle',
  imports: [],
  templateUrl: './vehicle.html',
  styleUrl: './vehicle.scss'
})
export class Vehicle {
  public searchResultRows: IFordon[] = [
        {
            id: "Fordon19401972_8390935",
            fordonstyp: "Buss",
            batchNr: "90018749",
            lan: "Stockholms stad",
            regNr: "A 115",
            tillverkare: "Ford",
            tillverkningsar: "",
            bildId: "90018749_00117",
            filnamn: "50890041.pdf",
            isExpanded: false,
            pdfClicked: false
        },
        {
            id: "Fordon19401972_8390938",
            fordonstyp: "Buss",
            batchNr: "90018749",
            lan: "Stockholms stad",
            regNr: "A 115",
            tillverkare: "Hanomag",
            tillverkningsar: "1968",
            bildId: "90018749_00123",
            filnamn: "50890044.pdf",
            isExpanded: false,
            pdfClicked: false
        },
        {
            id: "Fordon19401972_8390933",
            fordonstyp: "Buss",
            batchNr: "90018749",
            lan: "Stockholms stad",
            regNr: "A 115",
            tillverkare: "Setra",
            tillverkningsar: "1969",
            bildId: "90018749_00113",
            filnamn: "50890039.pdf",
            isExpanded: false,
            pdfClicked: false        },
        {
            id: "Fordon19401972_8390934",
            fordonstyp: "Buss",
            batchNr: "90018749",
            lan: "Stockholms stad",
            regNr: "A 115",
            tillverkare: "Volkswagen",
            tillverkningsar: "1969",
            bildId: "90018749_00113",
            filnamn: "50890039.pdf",
            isExpanded: false,
            pdfClicked: false        },
    ];


  public expandRow(index: number): void {
    const oldIsExpanded = this.searchResultRows[index].isExpanded;
    if (oldIsExpanded) {
      this.searchResultRows[index].isExpanded = !oldIsExpanded;
      return;
    }

    this.searchResultRows.forEach(row => row.isExpanded = false);
    this.searchResultRows[index].isExpanded = !oldIsExpanded;
  }
}
