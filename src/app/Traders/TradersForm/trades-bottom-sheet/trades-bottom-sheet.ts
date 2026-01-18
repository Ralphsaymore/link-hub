import { Component, OnInit, Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc } from '@angular/fire/firestore';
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
import { Trade } from '../../../Models/trade.model';
import { MatListModule } from '@angular/material/list';
import { MatSnackBar } from '@angular/material/snack-bar';


//import { Storage, ref, uploadBytes, getDownloadURL } from '@angular/fire/storage';
import { MatBottomSheet, MatBottomSheetModule, MatBottomSheetRef } from '@angular/material/bottom-sheet';

@Injectable({ providedIn: 'root' })

@Component({
  selector: 'app-trades-bottom-sheet',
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
    MatListModule
  ],
  templateUrl: './trades-bottom-sheet.html',
  styleUrl: './trades-bottom-sheet.css',
})
export class TradesBottomSheet implements OnInit {

  private _bottomSheet = inject(MatBottomSheet);
  successMessage = '';


  TraderForm!: FormGroup;
  trade: Trade = {
    id: '',
    title: '',
    description: '',
    mainCategory: '',
    subCategory: '',
    imageUrl: ''
  };


  constructor() { }
  private firestore = inject(Firestore);
  private _snackBar = inject(MatSnackBar);
  //private storage = inject(Storage);

  selectedFile: File | null = null;



  ngOnInit(): void {

  }
  tradeId = '';
  tradeTitle = '';
  mainCategory = '';
  subCategory = '';
  tradeDescription = '';
  otherMainCategory = '';
  imageUrl = '';

  categoryData: Record<string, string[]> = {

    products: [
      'Food & Beverage',
      'Retail Merchandise',
      'Office Supplies',
      'Electronics & Appliances',
      'Clothing & Apparel',
      'Health & Beauty',
      'Furniture & Home Goods',
      'Automotive Parts',
      'Agricultural Products',
      'Other'
    ],

    services: [
      'Professional Services',
      'Cleaning & Janitorial',
      'Healthcare & Wellness',
      'Education & Training',
      'Financial & Legal',
      'Logistics & Delivery',
      'Repair & Maintenance',
      'Hospitality & Tourism',
      'Other'
    ],

    events: [
      'Event Planning',
      'Catering',
      'Venue Rental',
      'Entertainment & Performers',
      'Decor & Design',
      'Photography & Videography',
      'Audio/Visual Services',
      'Other'
    ],

    technology: [
      'Software Providers',
      'Hardware Vendors',
      'IT Consulting',
      'Cloud Services',
      'Networking & Security',
      'Telecommunications',
      'Data Analytics & AI',
      'Other'
    ],

    construction: [
      'General Contractors',
      'Electrical',
      'Hardware',
      'Accessories',
      'Plumbing',
      'Carpentry & Joinery',
      'Roofing',
      'Painting & Finishing',
      'Masonry',
      'HVAC (Heating, Ventilation, Air Conditioning)',
      'Landscaping',
      'Other'
    ]

  };


  get subCategories(): string[] {
    return this.categoryData[this.mainCategory] ?? [];
  }

  onMainCategoryChange() {
    this.subCategory = '';
    this.otherMainCategory = '';
  }

  get isOtherSelected(): boolean {
    return this.mainCategory === 'other';
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  //Not yet used
  initForm() {
    this.TraderForm = new FormGroup({
      title: new FormControl('', Validators.required),
      dueDate: new FormControl(new Date(), Validators.required),
      priority: new FormControl('High', Validators.required),
    });
  }

  async onSubmit(form: any) {
    try {
       // 🔑 Generate a unique string ID
    const uniqueId = crypto.randomUUID();
  
      // Update trade object from form values
       this.trade.id = uniqueId;
      this.trade.title = form.value.tradeTitle;
      this.trade.description = form.value.tradeDescription;
      this.trade.mainCategory = form.value.mainCategory;
      this.trade.subCategory = form.value.subCategory;
      this.trade.imageUrl = form.value.imageUrl;

      console.log('Trade object before save:', this.trade);

      // Persist trade object to Firestore
      const tradesRef = collection(this.firestore, 'trades');
      const docRef = await addDoc(tradesRef, this.trade);

      // Attach Firestore document ID to trade object
      this.trade.id = docRef.id;

      // ✅ Show success feedback
      this.successMessage = `Trade "${this.trade.title}" saved successfully!`;
      this._snackBar.open(this.successMessage, 'Close', {
        duration: 3000,
        panelClass: ['success-snackbar']
      });

      console.log('Saved trade with ID:', docRef.id);
    } catch (error) {
      console.error('Error saving trade:', error);

      // Show error feedback
      this.successMessage = 'Error saving trade. Please try again.';
      this._snackBar.open(this.successMessage, 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
    }
  }

  openBottomSheet(): void {
    this._bottomSheet.open(TradesBottomSheet);
  }
}
