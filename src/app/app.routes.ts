import { Routes } from '@angular/router';
import { Home } from './home/home';
import { ReactiveForm } from './reactive-form/reactive-form';

export const routes: Routes = [
    {path:'home',component:Home},
    {path:'form',component:ReactiveForm},
    {path:'',redirectTo:'home',pathMatch:'full'}
];
