import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject, Observable } from 'rxjs';
import { BeginingBalance } from '../models/beginingBalance-model';

@Injectable({
  providedIn: 'root'
})
export class BalanceCommunicationService {

  balanceData: Subject<BeginingBalance> = new Subject<BeginingBalance>();
  activeData: Subject<BeginingBalance> = new Subject<BeginingBalance>();
  currentID: Subject<number> = new Subject<number>();
  deletedID: Subject<number> = new Subject<number>();
  isInfoPageActive: Subject<boolean> = new Subject<boolean>();

  constructor() { }

  sendBalanceData(data: BeginingBalance) {
    this.balanceData.next(data);
  }

  getBalanceData(): Observable<BeginingBalance> {
    return this.balanceData.asObservable();
  }

  sendActivatedData(data: BeginingBalance) {
    this.activeData.next(data);
  }

  getActivatedIdDData(): Observable<BeginingBalance> {
    return this.activeData.asObservable();
  }

  sendCurrrentID(id: number) {
    this.currentID.next(id);
  }

  getCurrrentID(): Observable<number> {
    return this.currentID.asObservable()
  }

  sendDeleteID(id: number) {
    this.deletedID.next(id);
  }

  getDeleteID(): Observable<number> {
    return this.deletedID.asObservable()
  }

  sendIsInfoPageActive(id: boolean) {
    this.isInfoPageActive.next(id);
  }

  getIsInfoPageActive(): Observable<boolean> {
    return this.isInfoPageActive.asObservable()
  }
}
