import { Component } from '@angular/core';
import { Corosel } from "../../ui/corosel/corosel";
import { Accordian } from "../../ui/accordian/accordian";

@Component({
  selector: 'app-home',
  imports: [Corosel, Accordian],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
