import { HttpInterceptorFn } from '@angular/common/http';
export const apiInterceptor: HttpInterceptorFn = (req, next) => next(req.clone({ setHeaders: { 'X-Portal': 'StudentCoursePortal' } }));
