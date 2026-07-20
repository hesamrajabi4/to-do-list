import { Component, inject, input } from '@angular/core';
import { ɵEmptyOutletComponent, RouterLink } from "@angular/router";
import { AmorComponent } from "../../amor/ui/amor.component";
import { NamayService } from '../../../../+sevices/namay.service';

@Component({
  selector: 'app-natige',
  imports: [RouterLink],
  templateUrl: './natige.component.html',
  styleUrl: './natige.component.scss'
})
export class NatigeComponent {
  namayServic = inject(NamayService);
}
