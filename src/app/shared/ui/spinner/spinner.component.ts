import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-spinner',
  template: `<span
    role="status"
    aria-live="polite"
    class="inline-block animate-spin rounded-full border-2 border-current border-r-transparent"
    [class]="sizeClass()"
    ><span class="sr-only">Loading</span></span
  >`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SpinnerComponent {
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  protected readonly sizeClass = computed(
    () => ({ sm: 'h-4 w-4', md: 'h-6 w-6', lg: 'h-10 w-10' })[this.size()]
  );
}
