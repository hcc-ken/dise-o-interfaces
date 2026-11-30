import { Component, input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-searchbar',
  styleUrl: './searchbar.css',
  templateUrl: './searchbar.html',
})
export class Searchbar {
  placeholder = input("Searchbar text...");
  searchText: string = "";

  @Output()
  searchChange = new EventEmitter<string>();

  onInput(): void{
    this.searchChange.emit(this.searchText);
  }

  clearSearch(): void {
    this.searchText = "";
    this.searchChange.emit("");
  }


}