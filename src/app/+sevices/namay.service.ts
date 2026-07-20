import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NamayService {
  faaliat: number = 0;
  dor: number = 0;
  gha: number = 0;
  ea: number = 0;
  inputText: string = '';
  karsList: string[] = [];
  typ: string = '';
  me: string = '';
}
