import { Injectable } from '@angular/core';
import { Subject, Subscription } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { map } from 'rxjs/operators';
import { environment } from './../environments/environment';

const backendURL = environment.apiURL + "/test/" ;

@Injectable({
    providedIn: 'root'
  })
  export class TestService { 
    constructor(private http: HttpClient, private router: Router) {
    
    }

    testCorsRouting() {
        const data = 'testing';
        this.http.put<{message: string}>(backendURL, data).subscribe(res => {
            console.log('testing message', res.message);
        })
    }

  }