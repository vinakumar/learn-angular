import { Component } from '@angular/core';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  // constructor(private router:Router){}
  // goToProfile(){
  //   this.router.navigate(['profile'],{queryParams: { name:'Vinay'}});
  // }

  users = [
    {
      id: 1,
      name: 'Alice',
      age: 28,
      email: 'alice@gmail.com',
    },
    {
      id: 2,
      name: 'Peter',
      age: 23,
      email: 'peter@gmail.com',
    },
    {
      id: 3,
      name: 'Jason',
      age: 20,
      email: 'json@gmail.com',
    },
    {
      id: 4,
      name: 'Dzmitry',
      age: 35,
      email: 'dzmitry@gmail.com',
    }
  ]
}
