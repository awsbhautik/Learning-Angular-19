import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class HttpsService {
    http: HttpClient;
    constructor(http: HttpClient) {
        this.http = http;
    }
    get(vale:any){
        return this.http.get<any>(vale);
    }
    post(value:any, body:any){
        return this.http.post<any>(value, body);
    }
    delete(value:any){
        return this.http.delete<any>(value);
    }
}
