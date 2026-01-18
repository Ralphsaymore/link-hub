import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { Firestore, collection, collectionData } from '@angular/fire/firestore';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from "@angular/router";
import { MatIconModule } from '@angular/material/icon';
import { NavBarComponent } from '../../../Com.Shared/Navbar/nav-bar-component/nav-bar-component';




@Component({
  selector: 'app-home-component',
  imports: [
    NavBarComponent,
    MatButtonModule,
    MatSidenavModule,
    MatToolbarModule,
    MatCardModule,
    MatSelectModule,
    MatFormFieldModule,
    RouterModule,
    MatIconModule,
   // AsyncPipe
  ],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {

  firestore: Firestore = inject(Firestore);
 // items$: Observable<any[]>;

  constructor() {
    //const aCollection = collection(this.firestore, 'items')
    //this.items$ = collectionData(aCollection);
  }

}
