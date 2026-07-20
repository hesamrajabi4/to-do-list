import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NamayService } from '../../../../+sevices/namay.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  namayServic = inject(NamayService);
  router = inject(Router);
  go() {
    this.router.navigateByUrl('/amor');
  }

}
