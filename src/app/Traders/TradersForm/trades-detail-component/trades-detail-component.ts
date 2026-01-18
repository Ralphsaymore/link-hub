import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Firestore, doc, getDoc, deleteDoc } from '@angular/fire/firestore';

import { docData } from '@angular/fire/firestore';
import { Observable } from 'rxjs'

import { Trade } from '../../../Models/trade.model';
import { MatCardModule } from '@angular/material/card';
import { MatNativeDateModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';


@Component({
  selector: 'app-trades-detail-component',
  imports: [
        ReactiveFormsModule,
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './trades-detail-component.html',
  styleUrl: './trades-detail-component.css',
})
export class TradesDetailComponent implements OnInit {
  private firestore = inject(Firestore);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  trade: Trade | null = null;
  trade$!: Observable<Trade>;


ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id')!;
  const tradeDoc = doc(this.firestore, `trades/${id}`);
  this.trade$ = docData(tradeDoc, { idField: 'id' }) as Observable<Trade>;
}


  editTrade(id: string) {
    this.router.navigate(['/trader-form', id]); // navigate to edit form
  }

  async deleteTrade(id: string) {
    const tradeDoc = doc(this.firestore, `trades/${id}`);
    await deleteDoc(tradeDoc);
    this.router.navigate(['/trades']); // back to list after delete
  }

  goBack() {
    this.router.navigate(['/trades']);
  }
}
