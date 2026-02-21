import { Component, OnInit } from '@angular/core';
import { TestService } from './test.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  address: string = '25 S Delsea Drive Clayton, NJ';
  title: string = 'twinkiss';
  backgroundPic: string = '../assets/images/twinkissmenu1.JPG';
  backgroundPicMobile: string = '../assets/images/background2.JPG';
  public innerWidth: any;

  constructor(private testService: TestService ) {

  }

  ngOnInit(): void {
    this.innerWidth = window.innerWidth;
    }
    testCorsRouting() {
      this.testService.testCorsRouting();
    }
  }

