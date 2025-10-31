import { Component, OnInit } from '@angular/core';
import { RestApiService } from '../shared/rest-api.service';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-employee-list',
  imports: [RouterLink,CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit {
  Employee:any = [];
constructor(public restApi:RestApiService){}

ngOnInit(): void {
  this.loadEmployess();
}

loadEmployess(){
  return this.restApi.getEmployees().subscribe((data:{}) =>{
    this.Employee = data;
  })
}
deleteEmployee(id:any){
  if(window.confirm('Are you sure you want to delete')){
    this.restApi.deleteEmployee(id).subscribe(data =>{
      this.loadEmployess();
    })
  }
}
}
