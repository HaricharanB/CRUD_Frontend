import { Routes } from '@angular/router';
import { CustomerCrud } from './customer-crud/customer-crud';
import { EmployeeCreate } from './employee-create/employee-create';
import { EmployeeList } from './employee-list/employee-list';
import { EmployeeUpdate } from './employee-update/employee-update';

export const routes: Routes = [
    
    
          { path: '', pathMatch: 'full', redirectTo: 'create-employee' },
  { path: 'create-employee', component: EmployeeCreate },
  { path: 'employee-list', component: EmployeeList },
  { path: 'employee-edit/:id', component: EmployeeUpdate },
    
];
