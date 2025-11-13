import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EnviaFormulario {


  enviaInformacaoParaBackEnd(info : string){
    console.log("enviando para backend")
  }
  
}
