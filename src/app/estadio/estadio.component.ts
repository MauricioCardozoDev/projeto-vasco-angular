import { Component } from '@angular/core';

@Component({
  selector: 'app-estadio',
  templateUrl: './estadio.component.html',  // ← MUDAR para ./estadio.component.html
  styleUrls: ['./estadio.component.css'] ,   // ← MUDAR para ./estadio.component.css
  standalone: false
})
export class EstadioComponent {
  nomeEstadio: string = 'Estádio de São Januário';
  exibirTabela: boolean = true;
  
  infoEstadio = [
    { campo: 'Estádio', valor: 'São Januário' },
    { campo: 'Localidade', valor: 'São Cristóvão - Rio de Janeiro' },
    { campo: 'Capacidade', valor: '21.880' },
    { campo: 'Inauguração', valor: '4 de abril de 1927' }
  ];

  alternarTabela() {
    this.exibirTabela = !this.exibirTabela;
  }
}