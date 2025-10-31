import { ApplicationModule,Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { NgbModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import data from '../../data/customer.json';
 
interface Customer {
  id: number;
  name: string;
  email: string;
  gender: string;
}
 
@Component({
  selector: 'app-customer-crud',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModule, ApplicationModule],
  templateUrl: './customer-crud.html',
  styleUrls: ['./customer-crud.css']
})
export class CustomerCrud {
 
  customers: Customer[] = [];
  name: string = '';
  email: string = '';
  gender: string = '';
  selectedCust: Customer | null = null;
 
  constructor(private modalService: NgbModal) {}
 
  ngOnInit(): void {
    this.customers = data;
  }
 
  deleteCust(selectedCustId: number): void {
    const index = this.customers.findIndex(x => x.id === selectedCustId);
    if (index > -1) {
      this.customers.splice(index, 1);
  
    }
  }
 
  open(content: any): void {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result;
  }
 
  close(closeModal: any): void {
    this.setAllValue();
    closeModal.dismiss('Cross Click');
  }
 
  setAllValue(): void {
    this.email = '';
    this.name = '';
    this.gender = '';
    this.selectedCust = null;
  }
  addCustomer(values:any){
    const size = this.customers?.length-1
    values.id = this.customers[size]?.id + 1
    this.customers.push(values)
    this.setAllValue();
  }
  editCust(selectedCust:any,content:any){
    this.selectedCust = selectedCust
    this.modalService.open(content,{ariaLabelledBy:'modal-basic-title'})
    this.email = selectedCust?.email
    this.name = selectedCust?.name
         this.gender = selectedCust?.gender
    
  }
  updatedCustomerInTable(values:any){
    this.customers.forEach(x => {
      if(x.id == this.selectedCust?.id){
        x.name = values.name
        x.email = values.email
        x.gender = values.gender
      }
    });
    this.setAllValue();
  }
  onSubmit(f:NgForm){
    const formvalues  = f?.value;
    if(this.selectedCust){
      this.updatedCustomerInTable(formvalues)
    }
    else{
      this.modalService.dismissAll();
    }
  }
}