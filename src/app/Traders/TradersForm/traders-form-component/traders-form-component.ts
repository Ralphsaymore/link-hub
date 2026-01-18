import { Component, OnInit, Injectable, inject } from '@angular/core';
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
import { MatBottomSheet,MatBottomSheetModule,MatBottomSheetRef} from '@angular/material/bottom-sheet';
import { TradesBottomSheet } from '../trades-bottom-sheet/trades-bottom-sheet';
import {MatPaginatorModule, PageEvent} from '@angular/material/paginator';

import { Firestore, collection, collectionData, deleteDoc, doc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Trade } from '../../../Models/trade.model';

import { Router, ActivatedRoute } from '@angular/router';




@Injectable({ providedIn: 'root' })


@Component({
  selector: 'app-traders-form-component',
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
    MatBottomSheetModule,
    MatPaginatorModule
],
  templateUrl: './traders-form-component.html',
  styleUrl: './traders-form-component.css',
})

export class TraderFormComponent  implements OnInit {
  private firestore = inject(Firestore);

trades$!: Observable<Trade[]>;

//pagination
  length = 500;
  pageSize = 10;
  pageIndex = 0;
  pageSizeOptions = [5, 10, 25];
  showFirstLastButtons = true;

constructor(private router: Router, private route: ActivatedRoute ) {}


  ngOnInit(): void {
 const tradesRef = collection(this.firestore, 'trades');
  this.trades$ = collectionData(tradesRef, { idField: 'id' }) as Observable<Trade[]>;

  const id = this.route.snapshot.paramMap.get('id'); // string | null
    if (id) {
      console.log('Trade ID from route:', id);
      // fetch trade by id here
    }

}

  handlePageEvent(event: PageEvent) {
    this.length = event.length;
    this.pageSize = event.pageSize;
    this.pageIndex = event.pageIndex;
  }


  private _bottomSheet = inject(MatBottomSheet);
  




   addTrade(): void {
    this._bottomSheet.open(TradesBottomSheet);
  }
  viewTrade(){

  }
  editTrade(){

  }
  async deleteTrade(tradeId: string) {
    const tradeDoc = doc(this.firestore, `trades/${tradeId}`);
    await deleteDoc(tradeDoc);
    console.log('Deleted trade with ID:', tradeId);
  }


  manageCategories(){

  }

  viewReports(){

  }

  goToDetail(tradeId: string) {
  this.router.navigate(['/home/admin/trades/', tradeId]);
}

}
