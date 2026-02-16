import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TutorialService, TutorialStep } from '../../services/tutorial.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-tutorial',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tutorial.html',
  styleUrl: './tutorial.scss'
})
export class Tutorial implements OnInit, OnDestroy {
  showTutorial = false;
  currentStep: TutorialStep | null = null;
  currentStepNumber = 0;
  totalSteps = 0;
  private subscriptions: Subscription[] = [];

  constructor(private tutorialService: TutorialService) {}

  ngOnInit(): void {
    this.totalSteps = this.tutorialService.getTotalSteps();

    this.subscriptions.push(
      this.tutorialService.showTutorial$.subscribe(show => {
        this.showTutorial = show;
      })
    );

    this.subscriptions.push(
      this.tutorialService.currentStep$.subscribe(stepNumber => {
        this.currentStepNumber = stepNumber;
        this.currentStep = this.tutorialService.getCurrentStep();
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  next(): void {
    this.tutorialService.nextStep();
  }

  previous(): void {
    this.tutorialService.previousStep();
  }

  skip(): void {
    this.tutorialService.skipTutorial();
  }

  isFirstStep(): boolean {
    return this.currentStepNumber === 0;
  }

  isLastStep(): boolean {
    return this.currentStepNumber === this.totalSteps - 1;
  }
}
