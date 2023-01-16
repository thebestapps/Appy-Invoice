import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-person-user-entry',
  templateUrl: './person-user-entry.component.html',
  styleUrls: ['./person-user-entry.component.scss'],
})
export class PersonUserEntryComponent implements OnInit {
  title: string = 'Person User Entry';

  constructor() {}

  ngOnInit() {}
}
