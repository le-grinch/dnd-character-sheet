import { HttpInterceptorFn } from '@angular/common/http';
import { Language } from './services/language';
import { inject } from '@angular/core';

export const languageInterceptor: HttpInterceptorFn = (req, next) => {
  const apiLanguage = inject(Language).apiLanguageParam();
  const newReq = req.clone({
    params: req.params.set('lang', apiLanguage)
  });

  return next(newReq);
};
