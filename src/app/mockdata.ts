import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Mockdata {
  constructor(private http:HttpClient){}
 private apiUrl = 'http://localhost:3000/trainings';


 getUsers() {
  return this.http.get('http://localhost:3000/hrAdmins');
}

login(username: any, password: any) {
  return this.http.get(`http://localhost:3000/hrAdmins?username=${username}&password=${password}`);
}


getTrainings() {
  return this.http.get(this.apiUrl);
}

addTraining(training: any) {
  return this.http.post(this.apiUrl, training);
}

updateTraining(training: any) {
  console.log(training)
  return this.http.put(`${this.apiUrl}/${training.id}`, training);
}

deleteTraining(id: number) {
  return this.http.delete(`${this.apiUrl}/${id}`);
}

getTodays(){
  return this.http.get('http://localhost:3000/todaysTrainings');
}

updateemplTraining(t: any) {
  return this.http.put(`http://localhost:3000/emplTrainings/${t.id}`, t);
}

getemplTrainings() {
  return this.http.get('http://localhost:3000/emplTrainings');
}

getEmployeeLogin(empId:any, password:any){
  return this.http.get(`http://localhost:3000/employees?empId=${empId}&password=${password}`);
}


}
