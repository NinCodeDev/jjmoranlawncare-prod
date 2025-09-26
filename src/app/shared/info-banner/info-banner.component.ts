import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-info-banner',
  imports: [],
  templateUrl: './info-banner.component.html',
  styleUrl: './info-banner.component.scss',
})
export class InfoBannerComponent {
  @Input() phoneNumber: string = '+17579779666';
  @Input() displayText: string =
    'Call (757) 977-9666 for free estimates or custom services!';
}
