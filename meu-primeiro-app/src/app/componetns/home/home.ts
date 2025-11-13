import { Component, inject, Input, Output, EventEmitter} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EnviaFormulario } from '../../service/envia-formulario';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

    private enviaFormularioService = inject(EnviaFormulario);
    meuBoleano = false;

    atualizaBooleano(valor: boolean){
        this.meuBoleano = valor;
    }

    name = "luan"
    listItems = ["marcos", "jorge", "joao"]
    deveMostrarTipo = false
    idButton = "teste luan"
    @Input() minhaPropsDeFora!: string;

    @Output() emitindoValorName = new EventEmitter<string>();

    submit(){
      this.emitindoValorName.emit(this.name)
      this.enviaFormularioService.enviaInformacaoParaBackEnd("enviando informacao")
    }

    logar(event: string){
        console.log(event)
    }
}
