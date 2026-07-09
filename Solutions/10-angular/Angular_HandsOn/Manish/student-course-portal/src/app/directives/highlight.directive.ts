import { Directive, ElementRef, HostListener, Input } from '@angular/core';
@Directive({ selector: '[appHighlight]', standalone: true })
export class HighlightDirective {
  @Input() appHighlight = 'yellow';
  constructor(private el: ElementRef<HTMLElement>) {}
  @HostListener('mouseenter') onEnter() { this.el.nativeElement.style.background = this.appHighlight; }
  @HostListener('mouseleave') onLeave() { this.el.nativeElement.style.background = ''; }
}
