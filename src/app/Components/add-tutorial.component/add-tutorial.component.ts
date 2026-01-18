import { Component } from '@angular/core';
import { Tutorial } from '../../Models/tutorial.model';
import { TutorialService } from '../../app-services/Tutorial.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-tutorial',
  imports: [FormsModule],
  templateUrl: './add-tutorial.component.html',
  styleUrls: ['./add-tutorial.component.css']
})
export class AddTutorialComponent {
  tutorial: Tutorial = new Tutorial();
  submitted = false;

  constructor(private tutorialService: TutorialService) { }
    saveTutorial(): void {
    this.tutorialService.create(this.tutorial).then(() => {
      console.log('Created new item successfully!');
      this.submitted = true;
    });
  }

  newTutorial(): void {
    this.submitted = false;
    this.tutorial = new Tutorial();
  }
}