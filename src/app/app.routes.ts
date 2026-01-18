import { Routes } from '@angular/router';
import { WelcomeComponent } from './Home/Welcome/welcome-component/welcome-component';
import { TradersListComponent } from './Traders/TradersList/traders-list-component/traders-list-component';
import { ItemListComponent } from './ProductsServices/ItemList/item-list-component/item-list-component';
import { HomeComponent } from './Home/Home/home-component/home-component';
import { DashboardComponent } from './Dashboard/Home/dashboard-component/dashboard-component';
import { ManageComponent } from './Home/Admin/manage-component/manage-component';
import { TraderFormComponent } from './Traders/TradersForm/traders-form-component/traders-form-component';
import { LandingComponent } from './Home/Admin/landing-component/landing-component';
import { ItemFormComponent } from './ProductsServices/ItemForm/item-form-component/item-form-component';
import { TodoListComponent } from './Components/todo-list/todo-list.component';
import { AddTutorialComponent } from './Components/add-tutorial.component/add-tutorial.component';
import { TradesDetailComponent } from './Traders/TradersForm/trades-detail-component/trades-detail-component';

//import { OrderListComponent } from './Orders/OrderList/order-list-component/order-list-component';
//import { BookingListComponent } from './Bookings/BookingList/booking-list-component/booking-list-component';

export const routes: Routes = [
  {path: 'to-do', component: TodoListComponent},
  {path: 'add-tutorial', component: AddTutorialComponent},
  { path: '', component: WelcomeComponent },
  { path: 'welcome', component: WelcomeComponent },
  {
    path: 'home', component: HomeComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'traders-list', component: TradersListComponent },
      { path: 'service-product-list', component: ItemListComponent },
      {
        path: 'admin', component: ManageComponent,
        children: [
          { path: '', component: LandingComponent },
          { path: 'traders-form', component: TraderFormComponent },
          { path: 'trades/:id', component: TradesDetailComponent }, 
          { path: 'manage-items', component: ItemFormComponent },

        ]
      },
      //{ path: '', redirectTo: '/home', pathMatch: 'full' }
    ]
  },



]
