import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Mockdata } from '../../mockdata';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-empl-trainings',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './empl-trainings.html',
  styleUrl: './empl-trainings.scss',
})
export class EmplTrainings {
selected: string = 'list';
searchText: string = "";
filteredTrainings : any = [];
showModal = false;
trainings: any = []; 
selectedTraining: any = null;
empId = 777;   // logged-in employee id took statically
empName = "Uma Mahi";
  interestedList: any =[];
  registeredList: any =[];
constructor(private service:Mockdata){}
ngOnInit(){
  this.getlistData();
}
getlistData(){
  this.service.getemplTrainings().subscribe((res:any) =>{
    this.trainings = res;
    
    var id = localStorage.getItem('empId');
    res.forEach((t:any) => {
      if (t.interestedEmployees) {
      //   if(t.interestedEmployees[0].empId == id){
      //    t.interestedEmployees[0].viewDetails = true;
      // }else{
      //   t.interestedEmployees[0].viewDetails = false;
      // }
        this.interestedList.push(...t.interestedEmployees);
      }

      if (t.registeredEmployees) {
      //   if(t.registeredEmployees[0].empId == id){
      //    t.registeredEmployees[0].viewDetails = true;
      // }else{
      //    t.registeredEmployees[0].viewDetails = false;
      // }
        this.registeredList.push(...t.registeredEmployees);
      }
    });
    this.filteredTrainings = res;
    console.log(res)
  });
}

filterTrainings() {
  const text = this.searchText.toLowerCase();

  this.filteredTrainings = this.trainings.filter((t:any) =>
    t.title.toLowerCase().includes(text) ||
    t.trainer.toLowerCase().includes(text) ||
    t.mode.toLowerCase().includes(text) ||
    t.audience.toLowerCase().includes(text)
  );
}

  openDetails(t: any) {
    this.selectedTraining = t;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  markInterest(training: any) {
    training.interestedEmployees.push({
      empId: this.empId,// or we can take it from localstorage
      name: this.empName,
      status: "interested"
    });

    this.updateTraining(training);
  }

  markRegister(training: any) {
    training.registeredEmployees.push({
      empId: this.empId,
      name: this.empName,
      status: "registered"
    });

    this.updateTraining(training);
  }

  updateTraining(training: any) {
    this.service.updateemplTraining(training).subscribe((x) => {
      if (x) {
        alert("Updated successfully!");
        this.closeModal();
      }

    });
  }
}
