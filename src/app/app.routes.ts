import { Routes } from '@angular/router';
import { About } from './about/about';
import { ContactUs } from './contact-us/contact-us';
import { Login } from './login/login';
import { Home } from './home/home';
import { PageNotFound } from './page-not-found/page-not-found';
import { Profile } from './profile/profile';
import { User } from './user/user';

export const routes: Routes = [
    {path: 'about', component: About},
    {path: 'contactUs', component: ContactUs},
    {path: 'login', component: Login},
    {path: '', component: Home},
    {path: 'profile', component: Profile, data: {name:'Vinod'}},
    {path: 'user/:id', component: User},
    {path:'**', component:PageNotFound}
];
