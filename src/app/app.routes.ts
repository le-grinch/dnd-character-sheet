import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { DndClass } from './pages/dnd-class/dnd-class';

export const routes: Routes = [
    {
        path: '', component: Home
    },
    {
        path: ':classIndex', component: DndClass
    }
];
