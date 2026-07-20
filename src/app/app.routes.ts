import { Routes } from '@angular/router';
import { AboutComponent } from './+components/homes/about/ui/about.component';
import { LoginComponent } from './+components/homes/login/ui/login.component';
import { AmorComponent } from './+components/kars/amor/ui/amor.component';
import { NatigeComponent } from './+components/kars/natige/ui/natige.component';
import { TarikhComponent } from './+components/kars/tarikh/ui/tarikh.component';

export const routes: Routes = [
    { path: 'about', component: AboutComponent },
    { path: 'login', component: LoginComponent },
    { path: '', redirectTo: 'about', pathMatch: 'full' },
    {
        path: 'amor', component: AmorComponent, children: [
            { path: '', redirectTo: 'amor', pathMatch: 'prefix' }
        ]
    },
    { path: 'tarikh', component: TarikhComponent },
    { path: 'natige', component: NatigeComponent },

];
