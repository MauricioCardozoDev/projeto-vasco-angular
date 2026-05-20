import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: false
})
export class HomeComponent {
  tituloPagina: string = 'Vasco da Gama - Gigante da Colina';
  mostrarDetalhes: boolean = true;
  
  titulos = [
    { nome: 'Campeonato Brasileiro', anos: '1974, 1989, 1997 e 2000', imagem: 'https://i.imgur.com/y9rVj4M.png' },
    { nome: 'Libertadores da América', anos: '1998', imagem: 'https://i.imgur.com/4ftYs5Z.png' },
    { nome: 'Campeonato Carioca', anos: '14 títulos', imagem: 'https://i.imgur.com/MTt8pMJ.png' },
    { nome: 'Copa do Brasil', anos: '2011', imagem: 'https://i.imgur.com/YYMFiRP.png' },
    { nome: 'Sulamericano de Clubes', anos: '1948', imagem: 'https://i.imgur.com/yk97gxY.png' },
    { nome: 'Copa Rio-São Paulo', anos: '1958, 1966 e 1999', imagem: 'https://i.imgur.com/zwndKls.png' },
    { nome: 'Copa Mercosul', anos: '2000', imagem: 'https://i.imgur.com/04rwluf.jpeg' }
  ];

  alternarDetalhes() {
    this.mostrarDetalhes = !this.mostrarDetalhes;
  }
}