import { ComponentRef, Directive, EmbeddedViewRef, TemplateRef, ViewContainerRef, effect, inject, input } from '@angular/core';
import { Loader } from '../components/loader/loader';

@Directive({
  selector: '[loading]',
})
export class LoadingDirective {
  private readonly templateRef = inject(TemplateRef);
  private readonly vcRef = inject(ViewContainerRef);

  public readonly loading = input(false);

  private readonly templateView: EmbeddedViewRef<unknown> = this.vcRef.createEmbeddedView(this.templateRef);

  private readonly loaderRef: ComponentRef<Loader> = this.vcRef.createComponent(Loader, {
    injector: this.vcRef.injector,
    projectableNodes: [this.templateView.rootNodes],
  });

  constructor() {
    effect(() => this.loaderRef.setInput('loading', this.loading()));
  }
}
