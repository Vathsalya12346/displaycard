import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile-card.component.html',
  styleUrls: ['./profile-card.component.css']
})
export class ProfileCardComponent {
  name: string = 'Vathsalya';
  title: string = '"Software Developer"';
  imageUrl: string = 'https://i.pinimg.com/originals/2f/18/dc/2f18dcf181db59eeb017661c6db1ecd1.jpg';
}