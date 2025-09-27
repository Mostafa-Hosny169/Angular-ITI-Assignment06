import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-clock-componenet',
  imports: [ DatePipe],
  templateUrl: './clock-componenet.html',
  styleUrl: './clock-componenet.css'
})
export class ClockComponenet {
    currentTime: Date = new Date();
  private intervalId: any;

  ngOnInit(): void {
    console.log('Clock started');
    this.intervalId = setInterval(() => {
      this.currentTime = new Date();
    }, 1000);
  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy called');
    // Clear interval and log message
    if(this.intervalId){
          clearInterval(this.intervalId);
          console.log("interval cleared")
        }
        console.log('Clock stopped');

    
  }
}
