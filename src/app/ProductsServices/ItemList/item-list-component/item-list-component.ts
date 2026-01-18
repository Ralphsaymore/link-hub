import { Component, ChangeDetectionStrategy } from '@angular/core';
//Material libraries
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from "@angular/router";
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatTabsModule } from '@angular/material/tabs';  

@Component({
  selector: 'app-item-list-component',
  imports: [
    MatButtonModule,
    MatSidenavModule,
    MatToolbarModule,
    MatCardModule,
    MatSelectModule,
    MatFormFieldModule,
    RouterModule,
    MatIconModule,
    MatDividerModule,
    MatTabsModule
  ],
  templateUrl: './item-list-component.html',
  styleUrl: './item-list-component.css',
   changeDetection: ChangeDetectionStrategy.OnPush
})
export class ItemListComponent {

}
