import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
  inject,
} from '@angular/core';

@Component({
  selector: 'app-status',
  imports: [],
  templateUrl: './status.html',
  styleUrls: ['./status.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Status implements OnInit, OnDestroy {
  currentTime = '';
  private timer?: number;
  userAgent = '';
  languages = '';
  cookieEnabled = false;
  logicalProcessors = 0;
  maxTouchPoints = 0;

  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.updateTime();
    const nav: Navigator | undefined = typeof navigator !== 'undefined' ? navigator : undefined;
    this.userAgent = nav?.userAgent ?? '';
    this.languages = Array.isArray(nav?.languages)
      ? nav!.languages.join(',')
      : (nav?.language ?? '');
    this.cookieEnabled = !!nav?.cookieEnabled;
    this.logicalProcessors = nav?.hardwareConcurrency ?? 0;
    this.maxTouchPoints = nav?.maxTouchPoints ?? 0;
    this.cdr.markForCheck();
    this.timer = window.setInterval(() => this.updateTime(), 1000);
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  private updateTime(): void {
    this.currentTime = new Date().toString();
    this.cdr.markForCheck();
  }

  // returns the current time string for template binding
  display(): string {
    return this.currentTime;
  }
}
