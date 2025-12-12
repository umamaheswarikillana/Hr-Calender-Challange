import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { Mockdata } from '../mockdata';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatButtonModule
  ]
})
export class Login {
  constructor(private service:Mockdata, private route:Router){}

  loginType = new FormControl('hr');

  loginForm = new FormGroup({
    userName: new FormControl(''),
    password: new FormControl(''),
    empId: new FormControl('')
  });

  clik(){
    this.loginForm.reset();
  }

  clickLogin(){
    if(this.loginType.value == 'hr'){// this is if HR or admin login
      var username = this.loginForm.value.userName;
      var passwrd = this.loginForm.value.password;
      this.service.login(username,passwrd).subscribe(res =>{
        if(res){
          alert("Login SuccessFully");
          this.route.navigate(['hr/dashboard']);
        }
    });
    }else{// this is fo remployees login
      var username = this.loginForm.value.empId;
      var passwrd = this.loginForm.value.password;
      this.service.getEmployeeLogin(username,passwrd).subscribe((res:any) =>{
        if(res){
          localStorage.setItem('empId', res[0].empId);
          alert("Login SuccessFully");
          this.route.navigate(['/employee']);

        }else{
           alert("Please Enter Correct Inputs");
        }
    });
    }
    
  }


}
