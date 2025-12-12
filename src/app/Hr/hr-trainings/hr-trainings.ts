import { Component, inject } from '@angular/core';
import { Mockdata } from '../../mockdata';
import { CommonModule } from '@angular/common';
import { HrManagetrainings } from '../hr-managetrainings/hr-managetrainings';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Diagnostic } from 'typescript';
import { Dialog, DialogRef } from '@angular/cdk/dialog';
import { V } from '@angular/cdk/keycodes';

@Component({
  selector: 'app-hr-trainings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './hr-trainings.html',
  styleUrl: './hr-trainings.scss',
})
export class HrTrainings {
  daysArray = Array.from({ length: 31 }, (_, i) => i + 1);
  listData: any;
  showEdit: boolean = false;
  trainingsByDate: { [day: number]: any[] } = {};
  trainings !: any ;
  constructor(private service: Mockdata, private dialog: Dialog) { }
  trainingForm = new FormGroup({
    title: new FormControl('', Validators.required),
    mode: new FormControl('', Validators.required),
    trainer: new FormControl('', Validators.required),
    description: new FormControl('', [Validators.required, Validators.min(7)]),
    date: new FormControl('', Validators.required),
    time: new FormControl('', Validators.required),
    audience: new FormControl('', Validators.required),
    maxParticipants : new FormControl('', Validators.required),
    id: new FormControl('')
  });
  ngOnInit() {
    this.getTrainingsList();
  }
  getTrainingsList() {
    this.service.getTrainings().subscribe(result => {
      console.log(result);
      this.listData = result;
      this.trainings = result;
      this.trainingsByDate = {};
    this.trainings.forEach((t: any) => {// this is to show calendar date online or offline
      const day = new Date(t.date).getDate();
      if (!this.trainingsByDate[day]) {
        this.trainingsByDate[day] = [];
        console.log(day)
      }
      this.trainingsByDate[day].push(t);
    });

    console.log(this.trainingsByDate);
    });
  }
  editTraining(data: any) {
    this.showEdit = true;

    console.log(this.trainingForm);
    console.log(data, 'pppp');
    this.addValuestoForm(data);
  }
  deleteTrainig(dat: any) {
    this.service.deleteTraining(dat.id).subscribe(tes =>{
      if(tes){
        alert("Deleted SuccessFully");
        this.getTrainingsList();
      }
    });
   }
  cancel() {
    this.showEdit = false;
  }
  addValuestoForm(value: any) {

    this.trainingForm.controls.audience.setValue(value.audience);
    this.trainingForm.controls.date.setValue(value.date);
    this.trainingForm.controls.mode.setValue(value.mode);
    this.trainingForm.controls.trainer.setValue(value.trainer);
    this.trainingForm.controls.time.patchValue(value.time);
    this.trainingForm.controls.title.setValue(value.title);
    this.trainingForm.controls.description.setValue(value.description);
    this.trainingForm.controls.maxParticipants.setValue(value.maxParticipants);
    this.trainingForm.controls.id.setValue(value.id);
  }

  update(triningdata:any){
    console.log(triningdata)
    this.service.updateTraining(triningdata).subscribe(re =>{
      if(re){
        alert("Updated SuccessFully");
        this.getTrainingsList();
        this.showEdit = false;
      }
    });
  }

  


}