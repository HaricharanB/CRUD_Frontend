import { Component, OnInit } from '@angular/core';
import { RestApiService } from '../shared/rest-api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-update',
  imports: [FormsModule],
  templateUrl: './employee-update.html',
  styleUrl: './employee-update.css',
})
export class EmployeeUpdate implements OnInit {
   id!: number;
  employeeData: any  = {};
  
  constructor(public restApi:RestApiService,
    public actRoute : ActivatedRoute,
    public route : Router
  ){}

  ngOnInit(): void {
      this.id = this.actRoute.snapshot.params['id'];
      this.restApi.getEmployee(this.id).subscribe((data:{}) => {
        this.employeeData = data;
      })
  }
  updateEmployee(){
    if(window.confirm('Are you sure, you want to update')){
      this.restApi.updateEmployee(this.id,this.employeeData).subscribe(data =>{
        this.route.navigate(['/employee-list'])
      })
    }
  }
 
}
