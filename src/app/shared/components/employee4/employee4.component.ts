import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-employee4',
  templateUrl: './employee4.component.html',
  styleUrls: ['./employee4.component.scss']
})
export class Employee4Component implements OnInit {

  @ViewChild('empform4') empform4 !: NgForm

  DateFrom : string =''
  DateTo : string =''


  constructor(private snackbar : MatSnackBar) { }

  ngOnInit(): void {
  }

  OnSubmit(){
    if(this.empform4.valid){
      this.empform4.reset()

      this.SnackbarOpen(`Employee applied successfully...`)
    }
  }

  DateFromTo(){
    return this.DateFrom && this.DateTo ? new Date(this.DateFrom) > new Date(this.DateTo) : false
  }


  SnackbarOpen(msg:string){
    this.snackbar.open(msg,'close',{
      duration:3000,
      verticalPosition:'top',
      horizontalPosition:'right'
    })
  }

}
