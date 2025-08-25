import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  show:boolean = true;
  type:string = 'success';
  message:string = '';

  close(){
    this.show = false;
  }

}
