import { Component, input, output } from '@angular/core';
import { NgSelectOption } from '@angular/forms';

export interface SelectOption {
  value: string | number;
  label: string;
}

@Component({
  imports: [],
  selector: 'app-select-input',
  styleUrl: './select-input.css',
  templateUrl: './select-input.html',
})

export class SelectInput {
  options = input<SelectOption[]>([]);
  selectedOption = input<string>('');
  classType = input<
    'select_default'
    | 'select_focus'
  >('select_default');

  disabled = input(false);
  valueChange = output<string>(); //Evento que emite el valor seleccionado del desplegable


  onChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.valueChange.emit(target.value);
    console.log('Valor seleccionado:', target.value);
  }


} 