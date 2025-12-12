import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HrManagetrainings } from '../hr-managetrainings/hr-managetrainings';
import { Dialog } from '@angular/cdk/dialog';
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  PieController,
  ArcElement
} from 'chart.js';
import { Mockdata } from '../../mockdata';
import { FormsModule } from '@angular/forms';
Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  PieController,
  ArcElement
);

@Component({
  selector: 'app-hr-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './hr-dashboard.html',
  styleUrl: './hr-dashboard.scss',
})



export class HrDashboard {
  todyaData: any;
  
  ngAfterViewInit() {
    this.loadTrainingsPerMonth();
    this.loadModeChart();
    this.getTodaysData();
  }

  loadTrainingsPerMonth() {
    new Chart("trainingsChart", {
      type: 'bar',
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
          label: "Trainings",
          data: [4, 2, 3, 5, 1, 4]
        }]
      }
    });
  }

  loadModeChart() {
  const canvas: any = document.getElementById("modeChart");
  canvas.height = 200;
  canvas.width = 200;

  new Chart(canvas, {
    type: 'pie',
    data: {
      labels: ["Online", "Offline"],
      datasets: [{
        data: [6, 2]
      }]
    }
  });
}

constructor( private route:Router, private dialog:Dialog, private service:Mockdata){}

trainings(){
  this.route.navigate(['hr/trainings']);
}

manageTrainings(){
  this.route.navigate(['hr/managetr']);
}
openAddTraining() {
  const ref = this.dialog.open(HrManagetrainings);

  ref.closed.subscribe((data) => {
    if (data) {
      console.log("Training Added:", data);
    }
  });
}

getTodaysData(){
  this.service.getTodays().subscribe(result =>{
    if(result){
      this.todyaData = result;
    }
  });
}

}
