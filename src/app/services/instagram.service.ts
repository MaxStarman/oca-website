import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable, of, throwError} from "rxjs";
import {catchError, map, shareReplay, tap} from "rxjs/operators";

@Injectable({
    providedIn: 'root'
})
export class InstagramService {


    private sessionKey = 'instagramPosts';
    private posts$?: Observable<any[]>;


    constructor(private http: HttpClient) {
    }

    // Emits the post list once (from sessionStorage or the API) or errors; callers show their own error state.
    getUserMedia(): Observable<any[]> {
        if (!this.posts$) {
            this.posts$ = this.loadUserMedia().pipe(
                map((response: any) => response?.data || []),
                catchError(error => {
                    console.error('Error fetching Instagram posts:', error);
                    // Drop the failed request so the next visit retries
                    this.posts$ = undefined;
                    return throwError(() => error);
                }),
                shareReplay(1)
            );
        }
        return this.posts$;
    }

    private loadUserMedia(): Observable<any> {
        const cachedData = sessionStorage.getItem(this.sessionKey);
        if (cachedData) {
            // Serve from sessionStorage
            return of(JSON.parse(cachedData));
        }
        return this.http.get('/api/instagram').pipe(
            tap(response => sessionStorage.setItem(this.sessionKey, JSON.stringify(response)))
        );
    }

}
