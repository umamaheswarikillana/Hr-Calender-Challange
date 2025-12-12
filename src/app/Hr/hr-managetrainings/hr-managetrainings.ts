import { DialogRef } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Mockdata } from '../../mockdata';
import { Router } from '@angular/router';
@Component({
  selector: 'app-hr-managetrainings',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './hr-managetrainings.html',
  styleUrl: './hr-managetrainings.scss',
})
export class HrManagetrainings {
  
  constructor(private service:Mockdata, private route:Router){}

  dialogRef = inject(DialogRef);

 trainingForm = new FormGroup({
    title: new FormControl('', Validators.required),
    mode: new FormControl('Online', Validators.required),
    trainer: new FormControl('John Doe', Validators.required),
    description: new FormControl('', [Validators.required, Validators.min(7)]),
    date: new FormControl('', Validators.required),
    time: new FormControl('', Validators.required),
    audience: new FormControl('', Validators.required),
    maxParticipants : new FormControl('10', Validators.required),
    id: new FormControl('')
  });

  save() {
    if (this.trainingForm.valid) {
      this.dialogRef.close(this.trainingForm.value);
      this.service.addTraining(this.trainingForm.value).subscribe(res =>{
        if(res){
          alert("Saved  SuccessFully");
          this.route.navigate(['hr/trainings']);
        }
      });
    }
  }

  close() {
    this.dialogRef.close();
  }
}
