import { Component, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { Profile } from './profile/profile';
import { FormsModule } from '@angular/forms';
import { Header } from './header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // task="";
  // taskList:{id:number, task:string}[] = [];

  // addTask(){
  //   this.taskList.push({id:this.taskList.length+1, task:this.task});
  //   this.task="";
  //   console.log(this.taskList);
  // }
  // deleteTask(id:number){
  //   this.taskList = this.taskList.filter(t=>t.id!= id);
  // }
}
