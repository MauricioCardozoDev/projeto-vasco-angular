import { Component } from '@angular/core';

@Component({
  selector: 'app-socios',
  templateUrl: './socios.component.html',
  styleUrls: ['./socios.component.css'] ,
  standalone: false
})
export class SociosComponent {
  // VARIÁVEL STRING (requisito)
  tituloFormulario: string = 'Inscreva-se como Sócio';
  
  // VARIÁVEL BOOLEAN (requisito)
  mostrarMensagem: boolean = false;
  
  // ARRAY para armazenar os sócios cadastrados (requisito - *ngFor)
  sociosCadastrados: Array<{nome: string, telefone: string, endereco: string}> = [];
  
  // Objeto para o novo sócio (two-way binding)
  novoSocio = {
    nome: '',
    telefone: '',
    endereco: ''
  };

  // Mensagem de sucesso
  mensagemSucesso: string = '';

  // Método para cadastrar sócio
  cadastrarSocio() {
    if (this.novoSocio.nome && this.novoSocio.telefone && this.novoSocio.endereco) {
      // Adiciona ao array
      this.sociosCadastrados.push({ ...this.novoSocio });
      
      // Exibe mensagem de sucesso (usando *ngIf)
      this.mostrarMensagem = true;
      this.mensagemSucesso = `✅ Sócio ${this.novoSocio.nome} cadastrado com sucesso!`;
      
      // Limpa o formulário
      this.novoSocio = { nome: '', telefone: '', endereco: '' };
      
      // Esconde a mensagem após 3 segundos
      setTimeout(() => {
        this.mostrarMensagem = false;
      }, 3000);
    } else {
      alert('Por favor, preencha todos os campos!');
    }
  }
}